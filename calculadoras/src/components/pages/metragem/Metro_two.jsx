import styles from '../../global/Principal.module.css'
import Footer from '../../layout/Footer'
import Metro from './Metro'
import { useState } from 'react'
import Metro_three from './Metro_three'

const Metro_two = () => {
  const [metrosBase, setMetrosBase] = useState('')
  const [precoBase, setPrecoBase] = useState('')
  const [metrosDesejados, setMetrosDesejados] = useState('')
  const [resultado, setResultado] = useState('')

  function Calcular(){
    const mBase = parseFloat(metrosBase)
    const pBase = parseFloat(precoBase)
    const mDesejados = parseFloat(metrosDesejados)

    if (mBase > 0 && pBase && mDesejados > 0){
      const precoPorMetro = pBase / mBase
      const precoFinal = precoPorMetro * mDesejados
      setResultado(precoFinal.toFixed(2))
    } else {
      alert('Preencha todos os campos corretamente')
    }
  }

  return (
      <div className={styles.container}>
        <h1>Calculadora de Metragem</h1>
        <p>Calcule metragem de forma prática e grátis.</p>

        <div className={styles.box_border}>

          <Metro />

          <div className={styles.input_field}>
            <label>
              Se 
              <input 
                type="number" 
                name='metrosBase'
                value={metrosBase}
                onChange={(e) => setMetrosBase(e.target.value)} /> 
              metro(s) são R$
              <input 
                type="number" 
                name='precoBase'y
                value={precoBase}
                onChange={(e) => setPrecoBase(e.target.value)} /> 
              , 
              <input 
                type="number" 
                name='metrosDesejados'
                value={metrosDesejados}
                onChange={(e) => setMetrosDesejados(e.target.value)} /> 
              metros são quantos R$?
            </label>
          </div>

          {resultado && (
            <div className={styles.resultado}>
                Resultado: <p>R$ {resultado}</p>
            </div>
          )}

          <div className={styles.button_container}>
            <button onClick={Calcular}>Calcular</button>
          </div>

        </div>
        
        <Metro_three />
        <Footer />

      </div>

  )
}

export default Metro_two