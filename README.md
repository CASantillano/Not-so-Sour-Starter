# React + Vite
# Not so Sour Starter
A full-stack web application featuring a React + Vite frontend and a FastAPI backend powered by Google GenAI and Retrieval-Augmented Generation (RAG).

## Tech Stack
Frontend: React, Vite, JavaScript, HTML5, CSS3
Backend : Python, FastAPI, NumPy, Google GenAI SDK (`google-genai`), `python-dotenv`

## Project Structure
```text
Not-so-Sour-Starter/
├── backend/          # FastAPI server, RAG pipeline, and GenAI integration
├── public/images/    # Static image assets
├── src/              # React frontend components and UI
├── index.html        # Entry HTML file
├── package.json      # Frontend dependencies and scripts
└── vite.config.js    # Vite configuration

### Prereqs to run:
* have python installed
* have pip installed 

python -m pip install --upgrade pip
python -m ensurepip --upgrade

have npm installed
npm install
```

* with venv activated, run: 
```
python -m pip install "fastapi[standard]" google-genai numpy python-dotenv
```

## To run frontend:
* make sure in main folder
```
npm install
npm run dev
```

## To run backend:
* open a seperate terminal from which the frontend is running
* cd to backend folder
create virtual environment
```
py -m venv venv
```
activate venv
```
.\venv\Scripts\activate
```
run backend
```
python -m fastapi dev main.py
```
* deactivate (deactivate venv when done)

