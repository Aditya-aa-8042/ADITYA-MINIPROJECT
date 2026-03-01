import React, { useEffect, useState } from 'react'
import { useLoaderData } from 'react-router-dom'


function GitHub() {

    // Method 1


// const[data, setData] = useState([])

//     useEffect(() => {
//         fetch('https://api.github.com/users/hiteshchoudhary')
//       .then(response => response.json())
//       .then(data =>{
//         console.log(data);
//         setData(data)
//       })
//     }, [])

// Method 2

const data = useLoaderData()


    
  return (
    <div className='text-center m-4 bg-gray-600 text-white p-4 text-3xl'>
      GitHub followers:{data.followers}
      <img src={data.avatar_url } alt="Git picture" width={300} />
    </div>
  )
}

export default GitHub


export const githubInfoLoader = async () =>{
   const response = await fetch('https://api.github.com/users/hiteshchoudhary')
   return response.json()
}
