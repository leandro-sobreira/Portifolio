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
            <div className={styles.Home}>

                <MyInfo />

                <div className={styles.Conteudo}>
                    <NavBar />

                    <div className={styles.page}>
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