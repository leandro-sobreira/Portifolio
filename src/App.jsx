//Styles
import './globals.css';
import './index.css';

//Pages
import Home from './pages/Home';
import Sobre from './pages/Sobre';

//Libraries
import { useState, useContext } from 'react';
import { BrowserRouter as Router, Routes, Route} from 'react-router-dom';

function App(){

    const [Theme, setTheme] = useState(localStorage.getItem('theme'))


    return(
        <div className={localStorage.getItem('theme')}>
      
        <Router>
            <Routes>
            <Route path='/' element={<Home/>} />
            <Route path='/Sobre' element={<Sobre/>} />
            </Routes>
        </Router>
    </div>
)};

export default App;


