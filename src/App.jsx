import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <div className="container">
    <h1>BMI Calculator</h1>

    <label htmlFor="height">Height (cm) </label>
    <input type="number" id='height' placeholder='Example 170'/>

    <label htmlFor="weight">Weight (kg) </label>
    <input type="text" id='weight' placeholder='Example 70'/>

    <button>Calculate</button>

    <div className="result"></div>
    </div>
    </>
  )
}

export default App

