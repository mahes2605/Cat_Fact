import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import CatFact from './components/CatFact'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <CatFact/>
    </>
  )
}

export default App
