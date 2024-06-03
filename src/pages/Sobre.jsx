//Styles
import '../globals.css'
import styles from './Sobre.module.css'

//Components
import NavBar from '../components/NavBar'
import MyInfo from '../components/MyInfo'
import Footer from '../components/Footer'

//Libraries
import { useState } from 'react';

let tes = 0;

function Sobre() {

    const [Test, setTest] = useState()

    function Mostrar(){
        tes++
        setTest(tes)
    }

    function Limpar(){
        tes=0
        setTest('')
    }

    return (

        <>
            <div className={styles.Page}>

                <MyInfo />

                <div className={styles.Conteudo}>
                    <NavBar selected='Sobre' />

                    <div className={styles.Sobre}>
                        <h1>Sobre</h1>
                        <p>Conteudo Sobre</p>


                        <button onClick={Mostrar}>teste</button>
                        <button onClick={Limpar}>Limpar</button>

                        {Test ? (
                            <button onClick={Mostrar}>teste {Test}</button>
                        ) : (
                            <p> 👆 Clique no botão</p>
                        )}
                    </div>

                </div>

            </div>

            <Footer />
        </>

    );
}

export default Sobre;