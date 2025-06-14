import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Card from './components/Card'

function App() {
  const [count, setCount] = useState(0)

  let newArr = [1,2,3,4,5]

  return (
    <>
      <h1 className='text-3xl bg-green-500 p-3 rounded-2xl'>Vite with Tailwind</h1>
      <Card userName="Dhana" post = "SE" myArr = {newArr}/>
      <Card userName="Sanju" post="QA"/>
      <Card />
    </>
  )
}

export default App
