import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import MainContnet from './ForxPage/MainContent'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    
      <div className='mx-auto w-full md:w-1/2'>

      <MainContnet/>
      </div>
      
    </>
  )
}

export default App
