import React, { useState } from 'react'
import Quations from './Quations'

const Listt = () => {
    const [score, setscore] = useState(0)
  return (
    <div>
        {answers.map(el=><Quations score={score} setscore={setscore} el={el}/>)}
        <h1>score : {score}</h1>
        
    </div>
  )
}

export default Listt