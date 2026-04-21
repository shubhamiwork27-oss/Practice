import React from 'react'

const Card = ({ person }) => {
  return (
    <div className="card">
      <img src={person.url} alt={person.name} />
      <h1>{person.name}</h1>
      <p>{person.jno} - <span>{person.team}</span></p>
    </div>
  )
}

export default Card