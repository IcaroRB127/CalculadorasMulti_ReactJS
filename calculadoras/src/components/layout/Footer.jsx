import {FaInstagram, FaLinkedin, FaGithub} from 'react-icons/fa'
import styles from './Footer.module.css'

const Footer = () => {
  return (
    <footer className={styles.footer}>
        <ul className={styles.social_list}>
            <li>
              <a 
              href="https://www.instagram.com/icarorb14/#" 
              target="_blank" 
              rel="noopener noreferrer">
                <FaInstagram/>
              </a>
            </li>
            <li>
              <a 
              href="https://www.linkedin.com/in/%C3%ADcaro-ribeiro-23b6b5285/"
              target="_blank"
              rel="noopener noreferrer">
                <FaLinkedin/>
              </a>
            </li>
            <li>
              <a 
              href="https://github.com/IcaroRB127"
              target="_blank"
              rel="noopener noreferrer">
                <FaGithub/>
              </a>
            </li>
        </ul>
        <p className={styles.copy_right}>
            <span>Ícaro RB - Dev</span><i>&copy; 2025</i>
        </p>
    </footer>
  )
}

export default Footer