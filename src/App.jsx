import { useState } from 'react'
import './App.css'
import AdviceCard from './components/AdviceCard'

const advice = [
  {
    image: '/images/hoochSS.jpg',
    title: 'Hooch',
    description: 'Brown or gray liquid on top means your starter is very hungry and needs to be fed. Can either stir in the liquid or pour it out.'
  },
  {
    image: '/images/healthySS.jpg',
    title: 'Healthy Bubbles',
    description: 'Webbed air pockets and doubling in size is good active starter.'
  },
  {
    image: '/images/acidicSS.jpg',
    title: 'Foamy Bubbles',
    description: 'Very liquidy consistency, foamy bubles, and alcohol smell is acidic starter. Discard a majority of the starter and use a high feeding ratio.'
  },
  {
    image: '/images/pinkSS.jpg',
    title: 'Fuzzy or Pink Color',
    description: 'Any fuzzy, pink, or orange spots mean it is unsafe. Discard and start over with a new starter.'
  }
]

function handleSendMessage() {
  
}

function App() {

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
          <div className='chat-messages'>
          </div>

          <div className="chatbot-input-container">
          <input type="text" placeholder="Type questions to get specifc guidance on your starter's symptoms" className="chat-input"/>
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
