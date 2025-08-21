import React from 'react'
import logo from  "./images/logos.png"
import { useNavigate } from 'react-router-dom';

const Home = () => {
    const navigate=useNavigate()
  return (
    <div className='home'>
        <div className='items'>
             <h1>Brain quiz</h1>
        <img src={logo} alt="" />
        <h2 onClick={()=>navigate("/select")}>play</h2>
        </div>

       
    
    
    
    </div>
    
  )
}

export default Home