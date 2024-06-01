//Styles
import '../globals.css';
import styles from'./MyInfo.module.css';

//Icons
import { FaLinkedinIn } from "react-icons/fa";
import { FiInstagram } from "react-icons/fi";
import { FaDownload } from "react-icons/fa";
import { IoLogoGithub } from "react-icons/io5";

function MyInfo() {
    return (
    
        <div className={styles.MyInfo}>
            <div className={styles.MyTextInfo}>
            <h1>Leandro Peres Sobreira</h1>
            <div className={styles.MyPages}>
                <a id={styles.page} href="https://www.linkedin.com/in/leandro-peres-sobreira-941a78308" target="_blank"> <FaLinkedinIn /> </a>
                <a id={styles.page} href="https://teste.com" target="_blank"> <FiInstagram /> </a>
                <a id={styles.page} href="https://teste.com" target="_blank"> <IoLogoGithub /> </a>
            </div>
            <p className={styles.descryption}>Lorem ipsum dolor sit amet consectetur adipisicing elit. Qui quasi laudantium doloribus, culpa modi dolor
                minus sunt quaerat maxime aliquid asperiores eius fuga laboriosam cumque vitae ab illo dignissimos iste.</p>

            <a className={styles.CvButton}> <FaDownload /> Baixe meu Cv</a>
            </div>
        <img src='https://pbs.twimg.com/profile_images/755653517730349056/zk3ACGft_400x400.jpg' className={styles.MyPhoto} />
      </div>

    );
}

export default MyInfo;