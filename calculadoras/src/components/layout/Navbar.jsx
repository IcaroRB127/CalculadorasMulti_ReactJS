import Footer from './Footer'
import styles from './Navbar.module.css'
import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(true)
  const [showButton, setShowButton] = useState(window.innerWidth <= 1010)

  function alternaMenu(){
    setMenuOpen(!menuOpen)
  }

  useEffect(() => {
    function handleResize() {
      setShowButton(window.innerWidth <= 1010)

      if(!showButton){
        setMenuOpen(true)
      }
    }

    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  return (
    <>
    {showButton && (
        <button className={styles.menu_button} onClick={alternaMenu}>
          MENU
        </button>
      )}
    {(!showButton || menuOpen) && (
      <nav className={styles.navbar}>
        <div className={styles.navbar_content}>
          <h1>Tipos de calculadoras</h1>
          <ul className={styles.menu}>
            <li><Link to='/' onClick={alternaMenu}>Porcentagem</Link></li>
            <li><Link to='/calculadora_metragem' onClick={alternaMenu}>Metragem</Link></li>
            <li><Link to='/calculadora_orçamento_e_planejamento' onClick={alternaMenu}>Orçamento e planejamento</Link></li>
            <li><Link to='/calculadora_saude_e_bem_estar' onClick={alternaMenu}>Saúde e bem estar</Link></li>
            <li><Link to='/conversor_de_tempo' onClick={alternaMenu}>Conversor de Tempo</Link></li>
            <li><Link to='/conversor_de_medidas_na_cozinha' onClick={alternaMenu}>Medidas na Cozinha</Link></li>
            <li><Link to='/calculadora_distancia_e_comprimento' onClick={alternaMenu}>Distancia e comprimento</Link></li>
          </ul>

          <div className={styles.division_footer}>
            <Footer />
          </div>
        </div>
      </nav>
    )} 
    </>
  )
}

export default Navbar