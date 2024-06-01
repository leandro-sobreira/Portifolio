//Styles
import styles from './NavBar.module.css';
import '../globals.css';


//import { BrowserRouter as Link} from 'react-router-dom';

//Icons
import { FaHome } from "react-icons/fa";
import { MdOutlineQuestionMark } from "react-icons/md";
import { IoMoon } from "react-icons/io5";
import { IoMdSunny } from "react-icons/io";

//Libraries
import { useState, useContext } from 'react';

function NavBar() {

    const [SwitchTheme, setSwitchTheme] = useState(localStorage.getItem('theme'))

    function Theme() {

        if (localStorage.getItem('theme') == 'dark-theme'){
            localStorage.setItem('theme', 'light-theme')
            setSwitchTheme('light-theme')
            
        } else {
            localStorage.setItem('theme', 'dark-theme')
            setSwitchTheme('dark-theme')
        }

        window.location.reload()

        console.log(`Theme swap to ${localStorage.getItem('theme')}`)
    }

    return (
    
        <div className={styles.NavBar}>

            <ul className={styles.list}>
                <li className={styles.item}>
                    <a className={styles.icon} href="/"><FaHome /></a>
                </li>
                <li className={styles.item}>
                    <a className={styles.icon} href="/Sobre"><MdOutlineQuestionMark /></a>
                </li>
                <li className={styles.item}>
                    <a className={styles.icon} href="/Sobre"><MdOutlineQuestionMark /></a>
                </li>
                <li className={styles.item}>
                    <a className={styles.icon} href="/Sobre"><MdOutlineQuestionMark /></a>
                </li>
                <li className={styles.item}>
                    <a className={styles.icon} href="/Sobre"><MdOutlineQuestionMark /></a>
                </li>
                <li className={styles.item}>
                    <a className={styles.icon} href="/Sobre"><MdOutlineQuestionMark /></a>
                </li>
                <li className={styles.item}>
                    <a className={styles.icon} href="/Sobre"><MdOutlineQuestionMark /></a>
                </li>
            </ul>

            <label className={styles.ThemeSwitch}>
                { SwitchTheme == "light-theme" ? (
                    <input onClick={Theme} className={styles.CheckBoxDefaut} id="theme" type="checkbox" defaultChecked/>
                ) : (
                    <input onClick={Theme} className={styles.CheckBoxDefaut} id="theme" type="checkbox"/>
                )}
                
                <span className={styles.slider}>
                    <IoMoon className={styles.DarkThemeIcon} />
                    <IoMdSunny className={styles.LightThemeIcon} />
                </span>
            </label>
            

        </div>

    );
}

export default NavBar;