import React from 'react'
import { createRoot } from 'react-dom/client'

import App from './App.jsx'    

function MyApp() {
  return(
    <div>
      <h1>Custom App </h1>
    </div>
  )

}


const anotherUser = "chai aur react"


const reactElement = React.createElement(
  'a',
  { href: 'https://google.com', target: '_blank' },
  `Click me to visit google - ${anotherUser}`
)



createRoot(document.getElementById('root')).render(
  <>
  {reactElement}
   <React.StrictMode>
    <App />
    
  </React.StrictMode>
</>
);


// const reactElement = {
//   types: 'a',
//   props: {
//       href: 'http://google.com',
//       target: '_blank'
//   },
//   children : 'Click me to visit google'

// }
// const anotherElement = "chai aur react"