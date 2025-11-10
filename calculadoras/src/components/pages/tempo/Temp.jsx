import styles from '../../global/Principal.module.css'
import Footer from '../../layout/Footer'
import { useState } from 'react'
import Temp_two from './Temp_two'
import Temp_three from './Temp_three'
import Temp_four from './Temp_four'

const Temp = () => {
  const [hrPorDia, setHrPorDia] = useState('')
  const [diasPorSemn, setDiasPorSemn] = useState('')
  const [resultado, setResultado] = useState('')

  function Calculo(){
    const horas = parseFloat(hrPorDia)
    const dias = parseFloat(diasPorSemn)

    if(!horas || !dias || horas <= 0 || dias <= 0){
      alert("Preencha os campos corretamente!");
      return;
    }

    const hSemanais = horas * dias
    setResultado(hSemanais)
  }

  return (
    <div className={styles.container}>
      <h1>Calculadora de Conversor de Tempo</h1>
      <p>Faça cálculos de tempo de forma prática e grátis.</p>

      <div className={styles.box}>
          <div className={styles.input_field}>
              <label>
                  <input 
                  type="number"
                  name='horas'
                  value={hrPorDia}
                  onChange={(e) => setHrPorDia(e.target.value)} /> horas por dia e 
                  <input 
                  type="number"
                  name='dias'
                  value={diasPorSemn}
                  onChange={(e) => setDiasPorSemn(e.target.value)} /> dias por semana, são quantas horas semanais?
              </label>
          </div>

          {resultado && (
          <div className={styles.resultado}>
              Resultado: <p>{resultado}h semanais.</p>
          </div>
          )}

          <div className={styles.button_container}>
          <button onClick={Calculo}>Calcular</button>
          </div>

      </div>
      
      <Temp_two />
      <Temp_three />
      <Temp_four />
      <Footer />

      <a className={styles.back_to_top} href="#">➤</a>
    </div>
  )
}

export default Temp