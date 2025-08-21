import logo from './logo.svg';
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import Quations from './Quations';
import 'bootstrap/dist/css/bootstrap.min.css';
import Navbar1 from './Navbar1';
import { Route, Routes } from 'react-router-dom';
import Home from './Home';
import Diff from './Diff';
import Middiff from './Middiff';
import Hardest from './Hardest'

function App() {
  return (
    <div className="App">
      <Navbar1/>
      <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/quiz' element={<Quations/>} />
        <Route path='/select' element={<Diff/>}/>
        <Route path='/mid' element={<Middiff/>}/>
        <Route path='/hard' element={<Hardest/>}/>
      </Routes>
      

      
    </div>
  );
}

export default App;
