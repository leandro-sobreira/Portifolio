import React from 'react';
import ReactDOM from 'react-dom/client';
import './Default.css';
import './index.css';
import NavBar from './NavBar';
import Footer from './Footer';
import reportWebVitals from './reportWebVitals';
import Sobre from './Sobre';
import MyInfo from './MyInfo';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(

  <React.StrictMode>

    <div className='index'>

      <MyInfo />

      <div className='Conteudo'>
        <NavBar />
        <Sobre />
      </div>

    </div>
    <element />

    <Footer />
  </React.StrictMode>
);

reportWebVitals();
