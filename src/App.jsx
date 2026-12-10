import { useState, useEffect, useRef } from 'react'
import './App.css'
import AdviceCard from './components/AdviceCard'

function App() {
  const [starterProfile, setStarterProfile] = useState({
    starter_age: null,
    flour: null,
    feeding_schedule: null,
    feeding_ratio: null,
    storage: null,
    room_temperature: null,
    water: null
  });

  const [profileOptions, setProfileOptions] = useState({});
  const [profileError, setProfileError] = useState('');
  const [input, setInput] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [messages, setMessages] = useState([{
    role: 'helper',
    content: 'Describe how your starter looks and smells, and I will give instructions to care for it. I will ask follow up questions if i need more details.'
  }]);

  // handle messages
  const messagesEndRef = useRef(null);

  useEffect(() => {
    async function getProfileOptions() {
      try {
        const response = await fetch('http://localhost:8000/api/profile-options');
        if (!response.ok) {
          throw new Error('couldnt load profile options')
        }
        const data = await response.json();
        setProfileOptions(data);
      } catch (error) {
        console.error(error);
        setProfileError('couldnt load starter profile questions');
      }
    }
    getProfileOptions();
  }, []);

  // scroll
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({behavior: 'smooth'});
  }, [messages, errorMessage]);

  function handleProfileChange(field, value) {
    setStarterProfile((prev) => ({...prev, [field]: value === '' ? null : value}));
  }

  async function handleSendMessage() {
    // if the message is empty or waiting for a reply, return early
    const chatMessage = input.trim();
    if (!chatMessage || isSending) return;
    setErrorMessage("");

    const conversationHistory = messages.map((msg) => ({role: msg.role, content: msg.content}));
    setMessages((prev) => [...prev, {role: 'user', content: chatMessage}]);
    setInput('');
    setIsSending(true);

    // send info to gemini
    try {
      const response = await fetch('http://localhost:8000/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json'},
        body: JSON.stringify({
          message: chatMessage,
          history: conversationHistory,
          starter_profile: starterProfile
        })
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error('something went wrong');
      }
      if (data.reply) {
        setMessages((prev) => [...prev, {role: 'helper', content: data.reply}]);
      }
    } catch (error) {
      setErrorMessage(error.message);
      setMessages((prev) => [...prev, {role: 'helper', content: 'Couldnt generate response'}]);
    } finally {
      setIsSending(false);
    }
  }

  return (
    <>
      <div>
        <h1 className='title'>Not So Sour Starter</h1>
        <hr className='line'></hr>
      </div>
      <div className='layout'>
        <div className='left'>
          <div className='left-row'>
           <AdviceCard image={'/images/hoochSS.jpg'} title={'Hooch'} description={'Brown or gray liquid on top means your starter is very hungry and needs to be fed. Can either stir in the liquid or pour it out.'}></AdviceCard>
           <AdviceCard image={'/images/healthySS.jpg'} title={'Healthy Bubbles'} description={'Webbed air pockets and doubling in size is good active starter.'}></AdviceCard>
          </div>
          <div className='left-row'>
            <AdviceCard image={'/images/acidic3SS.jpg'} title={'Foamy Bubbles'} description={'Very liquidy consistency, foamy bubles, and alcohol smell is acidic starter. Discard a majority of the starter and use a high feeding ratio.'}></AdviceCard>
           <AdviceCard image={'/images/pinkSS.jpg'} title={'Fuzzy or Pink Color'} description={'Any fuzzy, pink, or orange spots mean it is unsafe. Discard and start over with a new starter.'}></AdviceCard>
          </div>
        </div>

        <div className='chat-container'>
          <h2>Sourdough Helper</h2>
          <div className='profile-grid'>
            {Object.entries(profileOptions).map(([field, value]) => (
              <div className='profile-field' key={field}>
                <label htmlFor={field}>{value.label}</label>
                <select
                id={field} 
                value={starterProfile[field] ?? ''}
                onChange={(e) => handleProfileChange(field, e.target.value)}>
                <option value=''>Select</option>
                {value.options.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>
            ))}
          </div>

          <div className='chat-messages'>
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`chat-bubble ${msg.role === 'user' ? 'user-bubble' : 'ai-bubble'}`}
              >
                {msg.content}
              </div>
            ))}
            <div ref={messagesEndRef}></div>
          </div>

          <div className="chatbot-input-container">
          <input type="text" placeholder="Type questions to get specifc guidance on your starter's symptoms" className="chat-input" value={input}
            onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  handleSendMessage();
                }
              }}/>
          <button type="button" className="send-btn" aria-label="Send message" onClick={handleSendMessage}>
          <svg viewBox="0 0 24 24" width="22px" height="22px" fill="none" xmlns="http://www.w3.org/2000/svg" stroke="#ffffff">
            <g id="SVGRepo_bgCarrier" strokeWidth="0"></g>
            <g id="SVGRepo_tracerCarrier" strokeLinecap="round" strokeLinejoin="round" stroke="#CCCCCC" strokeWidth="0.048"></g>
            <g id="SVGRepo_iconCarrier">
            <path d="M12 5V19M12 5L6 11M12 5L18 11" stroke="#000000" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
            </path> </g></svg>
          </button>
          </div>
        </div>
      </div>
    </>
  )
}

export default App
