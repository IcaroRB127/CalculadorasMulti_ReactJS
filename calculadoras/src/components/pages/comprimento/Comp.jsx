import { useState } from "react"
import styles from './Principal.module.css'
import Footer from "../../layout/Footer"
import Comp_two from "./Comp_two"
import Comp_three from "./Comp_three"

const Comp = () => {
  const [metro, setMetro] = useState('')
  const [resultado, setResultado] = useState('')

  function Calculo(){
    const m = parseFloat(metro)

    if(!m || m <= 0){
      alert('Preencha os campos corretamente!')
      return;
    }

    const cm = m * 100
    setResultado((cm).toFixed(1))
  }

  return (
    <div className={styles.container}>
      <h1>Calculadora de Distancia e Comprimento</h1>
      <p>Calcule distancia e comprimento de forma prática e grátis.</p>

      <div className={styles.box}>
        <div className={styles.input_field}>
          <label>
            <input 
            type="number"
            name="metro"
            value={metro}
            onChange={(e) => setMetro(e.target.value)} /> metro(s) equivale a quantos centímetros?
          </label>
        </div>

        {resultado && (
          <div className={styles.resultado}>
              Resultado: <p>{resultado} cm</p>
          </div>
        )}

        <div className={styles.button_container}>
          <button onClick={Calculo}>Calcular</button>
        </div>

      </div>
      
      <Comp_two />
      <Comp_three />
      <Footer />

    </div>
  )
}

export default Comp