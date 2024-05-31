import './Default.css';
import './MyInfo.css';
import { FaLinkedinIn } from "react-icons/fa";
import { FiInstagram } from "react-icons/fi";
import { FaDownload } from "react-icons/fa";
import { IoLogoGithub } from "react-icons/io5";

function MyInfo() {
    return (
    
        <div className='MyInfo'>
            <div className='MyTextInfo'>
            <h1>Leandro Peres Sobreira</h1>
            <div className='MyPages'>
                <a id='page' href="https://www.linkedin.com/in/leandro-peres-sobreira-941a78308" target="_blank"> <FaLinkedinIn /> </a>
                <a id='page' href="https://teste.com" target="_blank"> <FiInstagram /> </a>
                <a id='page' href="https://teste.com" target="_blank"> <IoLogoGithub /> </a>
            </div>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Qui quasi laudantium doloribus, culpa modi dolor
                minus sunt quaerat maxime aliquid asperiores eius fuga laboriosam cumque vitae ab illo dignissimos iste.</p>

            <a className='CvButton'> <FaDownload /> Baixe meu Cv</a>
            </div>
        <img src='https://via.placeholder.com/800' className='MyPhoto' />
      </div>

    );
}

export default MyInfo;