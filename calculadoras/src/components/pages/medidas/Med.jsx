import { useState } from "react"
import styles from '../../global/Principal.module.css'
import Footer from "../../layout/Footer"
import Med_two from "./Med_two"
import Med_three from "./Med_three"
import Med_four from "./Med_four"

const Med = () => {
  const [xicara, setXicara] = useState('')
  const [resultado, setResultado] = useState('')

  function Calculo(){
    const xcr = parseFloat(xicara)

    if(!xcr || xcr <= 0){
      alert('Preencha os campos corretamente!')
      return;
    }

    const ml = xcr * 240
    setResultado((ml).toFixed(1))
  }

  return (
    <div className={styles.container}>
      <h1>Conversor de Medidas na Cozinha</h1>
      <p>Converta medidas de forma prática e grátis.</p>

      <div className={styles.box}>
        <div className={styles.input_field}>
          <label>
            <input 
            type="number"
            name="xicara"
            value={xicara}
            onChange={(e) => setXicara(e.target.value)} /> xícara(s) equivale a quantos ml?
          </label>
        </div>

        {resultado && (
          <div className={styles.resultado}>
              Resultado: <p>{resultado} ml</p>
          </div>
        )}

        <div className={styles.button_container}>
          <button onClick={Calculo}>Calcular</button>
        </div>

      </div>
      
      <Med_two />
      <Med_three />
      <Med_four />
      <Footer />

      <a className={styles.back_to_top} href="#">➤</a>
    </div>
  )
}

export default Med