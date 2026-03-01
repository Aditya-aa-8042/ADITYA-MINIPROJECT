import { useState } from 'react'

import './App.css'
import Card from './components/Card'

function App() {
  const [count, setCount] = useState(0)
// let myObj = {
//   username: "Aditya",
//   age: 24
// }
// let newArr =[1,2,3,4]
  return (
    <>
    
       <h1 className="bg-green-400 text-black p-4 rounded-xl mb-4">Tailwind Text</h1>
     {/* <Card username="chaiaurcode"  someObje={myObj} arrObje={newArr}/> */}
     <Card username="chaiaurcode" btnText= "click me"/>
     <Card username=" Monkey" btnText= "visit me"/>
     <Card username=" Hello" btnText= "meet me"/>
    
    </>
  );
}

export default App;