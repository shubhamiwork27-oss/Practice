import React from 'react'
import Card from './Card.jsx'

const App = () => 
  {

    const person = [
      {
        url : "https://i.pinimg.com/736x/be/07/84/be078419e0edacee9ff162b6fa6792c7.jpg",
        name : "Rohit Sharma",
        jno : "45",
        team : "MI"
      },
      {
        url : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQEggIOZs47gMTrdt9i4bod1Yp5PxiJli3aEA&s",
        name : "Virat Kolhi",
        jno : "18",
        team : "RCB"
      },
      { 
        url : "https://d13ir53smqqeyp.cloudfront.net/fc-player-images/1228.png",
        name : "Sanju Samson",
        jno : "11",
        team : "CSK"
    }
  ]


  return <div className='maindiv'>
    {/* {
  person.map((p, index) => (
    <Card key={index} person={p} />
  ))
} */

person.map((p,index) => (
  <Card key = {index} person = {p}/>
))
}
  </div>
}

export default App