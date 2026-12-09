import { useState } from 'react'
import './App.css'
import AdviceCard from './components/AdviceCard'

const advice = [
  {
    image: '/images/hoochSS.jpg',
    title: 'Hooch',
    description: 'Brown or gray liquid on top means your starter is very hungry and needs to be fed.'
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
           <AdviceCard image={'/images/hoochSS.jpg'} title={'Hooch'} description={'Brown or gray liquid on top means your starter is very hungry and needs to be fed.'}></AdviceCard>
           <AdviceCard image={'/images/hoochSS.jpg'} title={'Hooch'} description={'Brown or gray liquid on top means your starter is very hungry and needs to be fed.'}></AdviceCard>
          </div>
          <div className='left-row'>
            <AdviceCard image={'/images/hoochSS.jpg'} title={'Hooch'} description={'Brown or gray liquid on top means your starter is very hungry and needs to be fed.'}></AdviceCard>
           <AdviceCard image={'/images/hoochSS.jpg'} title={'Hooch'} description={'Brown or gray liquid on top means your starter is very hungry and needs to be fed.'}></AdviceCard>
          </div>
        </div>
        <div className='chat-container'></div>
      </div>
    </>
  )
}

export default App
