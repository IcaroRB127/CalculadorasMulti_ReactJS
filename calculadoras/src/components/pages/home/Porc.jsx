import { useEffect, useState } from 'react'
import Box_two from './Box_two'
import Footer from '../../layout/Footer'
import styles from '../../global/Principal.module.css'
import Box_three from './Box_three'
import Box_four from './Box_four'

const Porc = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [])

  const [porcentagem, setPorcentagem] = useState('')
  const [valorTotal, setValorTotal] = useState('')
  const [resultado, setResultado] = useState('')

  function calcularPorcentagem(){
    if(valorTotal === '' || porcentagem === ''){
      return setResultado(0)
    }
      const calculo= ((porcentagem / 100) * valorTotal).toFixed(2)
      setResultado(calculo)
    }

  return (
    <div className={styles.container}>
        <h1>Calculadora de Porcentagem</h1>
        <p>Calcule porcentagem de forma prática e grátis.</p>

        <div className={styles.box}>
          <div className={styles.input_field}>
            <label>
              Quanto é 
              <input 
                type="number" 
                name='porcentagem'
                value={porcentagem}
                onChange={(e) => setPorcentagem(e.target.value)} />
              % de 
              <input 
                type="number" 
                name='valor_total'
                value={valorTotal}
                onChange={(e) => setValorTotal(e.target.value)} />?
              </label>
          </div>

          {resultado && (
            <div className={styles.resultado}>
              Resultado: <p>{resultado}</p>
            </div>
          )}

          <div className={styles.button_container}>
            <button onClick={calcularPorcentagem}>Calcular</button>
          </div>

        </div>

        <Box_two />
        <Box_three />
        <Box_four />
        <Footer />

        <a className={styles.back_to_top} href="#">➤</a>
    </div>
  )
}

export default Porc