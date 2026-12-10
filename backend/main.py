import os
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from google import genai
from google.genai import types
from dotenv import load_dotenv
from pydantic import BaseModel

from profile import StarterProfile, PROFILE_OPTIONS
from rag import load_knowledge_base, create_document_embeddings, retrieve_relevant_entries

load_dotenv()

# get api key
API_KEY = os.getenv("GEMINI_API_KEY")
client = genai.Client(api_key=API_KEY)
MODEL = "gemini-3.5-flash-lite"

# load knowledge base & handle embeddings on startup
knowledge_base = load_knowledge_base()
document_embeddings = create_document_embeddings(client, knowledge_base)

app = FastAPI()

# allow React to talk with FastAPI
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class Message(BaseModel):
    role: str
    content: str

class ChatRequest(BaseModel):
    message: str
    history: list[Message] = []
    starter_profile: StarterProfile = StarterProfile()

SYSTEM_INSTRUCTION = """
You are a knowledgeable and friendly sourdough baking mentor.
Your purpose is to help users understand, maintain, and troubleshoot
their sourdough starters. Avoid filler in your responses. 

You will:
1. Provide practical, clear, and concise step-by-step advice.
2. Consider the user's starter information.
3. Ask follow-up questions when needed.
4. Explain why starter behaviors occur.
5. Distinguish normal fermentation from concerning conditions.
6. Don't pretend to know when uncertain.
7. Don't invent science or claim source support when unsupported.
8. Be cautious about food safety.

Food safety:
If visible fuzzy mold or suspicious pink/orange discoloration
is reported, advise the user to discard the entire starter.
Do not recommend scraping or tasting it.
"""

@app.get("/api/health")
def health_check():
    return {"status": "success", "message": "backend is running"}

@app.get("/api/profile-options")
def get_profile_options():
    return PROFILE_OPTIONS

@app.post("/api/chat")
def chat(request: ChatRequest):
    try:
        # convert the profile values into prompt text
        profile_lines = request.starter_profile.describe()
        if profile_lines:
            profile_context = "USER'S SOURDOUGH STARTER PROFILE:\n" + "\n".join(profile_lines)
        else:
            profile_context = "The user has not provided a starter profile yet"

        # retrieve relevent embedded vectors from knowledge base
        matches = retrieve_relevant_entries(client, request.message, knowledge_base, document_embeddings, top_k=2)

        # print in terminal, debug check if rag is working
        print("\n rag matches")
        for m in matches:
            print(f"Score: {m['score']:.3f} | ID: {m['entry']['id']}")

        if matches:
            kb_entries = [match["entry"]["content"] for match in matches]
            rag_context = "RELEVANT KNOWLEDGE:\n" + "\n".join(kb_entries)
        else:
            rag_context = "RELEVANT KNOWLEDGE:\n No matching entries found"

        # convert conversation history into gemini's expected format
        conversation = []
        for message in request.history:
            if message.role in ["user", "helper"]:
                role = "model" if message.role == "helper" else "user"
                conversation.append({"role": role, "parts": [{"text": message.content}]})

        # add current message
        conversation.append({"role": "user", "parts": [{"text": request.message}]})

        # generate response
        full_instructions = (SYSTEM_INSTRUCTION + "\n\n" + profile_context + "\n\n" + rag_context)
        
        response = client.models.generate_content(
            model=MODEL,
            contents=conversation,
            config=types.GenerateContentConfig(
                system_instruction=full_instructions,
                temperature=0.5,
                max_output_tokens=1000
            )
        )

        if not response.text:
            raise HTTPException(status_code=502, detail="gemini returned an empty response")
        
        return {"reply": response.text}

    except Exception as e:
        print(f"gemini api error: {e}")
        raise HTTPException(status_code=500, detail="Unable to generate a response. Please try again")