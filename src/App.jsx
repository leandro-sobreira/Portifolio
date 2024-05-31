//Styles
import './globals.css';
import './index.css';

//Pages
import Home from './pages/Home';
import Sobre from './pages/Sobre';

//Libraries
import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route} from 'react-router-dom';

import NavBar from './components/NavBar'

function App(){

    const [varTestTheme, setvarTestTheme] = useState(localStorage.getItem('theme'))

    function TestTheme(){
        setvarTestTheme(localStorage.getItem('theme'))
    }

    

    return(
        <div className={varTestTheme}>

        <NavBar event={TestTheme} />

        <button onClick={TestTheme}>Test</button>
      
        <Router>
            <Routes>
            <Route path='/' element={<Home/>} />
            <Route path='/Sobre' element={<Sobre/>} />
            </Routes>
        </Router>
    </div>
)};

export default App;


