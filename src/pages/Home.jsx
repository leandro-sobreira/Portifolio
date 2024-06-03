//Styles
import '../globals.css'
import styles from './Home.module.css'

//Components
import NavBar from '../components/NavBar'
import MyInfo from '../components/MyInfo'
import Footer from '../components/Footer'

function Home() {
    return (

        <>
            <div className={styles.Page}>

                <MyInfo />

                <div className={styles.Conteudo}>
                    <NavBar selected='Home' />

                    <div className={styles.Home}>
                        <h1>Home</h1>
                        <p>Conteudo Home</p>
                    </div>
                </div>

            </div>

            <Footer />
        </>

    );
}

export default Home;