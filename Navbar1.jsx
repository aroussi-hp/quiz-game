import React from 'react'
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { useNavigate } from 'react-router-dom';


const Navbar1 = () => {
    const navigate=useNavigate()
  return (
    <div>
         <Navbar bg="dark" data-bs-theme="dark" id="nav">
            <Navbar fixed="top" />
        <Container>
          <Navbar.Brand  >Brain Games</Navbar.Brand>
          <Nav className="me-auto">
            <Nav.Link onClick={()=>navigate("/")}>Home</Nav.Link>
            <Nav.Link onClick={()=>navigate("/select")} >Select difficulty</Nav.Link>
            
          </Nav>
        </Container>
      </Navbar>
      
    </div>
  )
}

export default Navbar1