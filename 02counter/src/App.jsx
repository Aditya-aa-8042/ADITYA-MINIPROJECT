import { useState } from 'react'

import './App.css'


function App() {

 let [counter, setCounter] = useState(15)

// let counter = 15
const addValue = () =>{
  counter = counter + 1
  setCounter(counter)
  // console.log("clicked",Math.random());


}

const removeValue = () =>{
  setCounter(counter-1)
}
  return (
    <>
    <h1>chai aur react</h1>
    <h2>Counter value: {counter}</h2>
    <button onClick={addValue}> Add Value{counter}</button>
    <br />
    <button onClick={removeValue}>remove value{counter}</button>

    </>
  )
}

export default App
















