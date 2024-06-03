//Styles
import '../globals.css'
import styles from './Snake.module.css'

//Components
import NavBar from '../components/NavBar'
import MyInfo from '../components/MyInfo'
import Footer from '../components/Footer'

function Snake() {
    return (

        <>
            <div className={styles.Page}>

                <MyInfo />

                <div className={styles.Conteudo}>
                    <NavBar selected='Snake' />

                    <div className={styles.Snake}>
                        <h1>Snake</h1>
                        <div className="Game">
                            
                        </div>
                    </div>
                </div>

            </div>

            <Footer />
        </>

    );
}

export default Snake;