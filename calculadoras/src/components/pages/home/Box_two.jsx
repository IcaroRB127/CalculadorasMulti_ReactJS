import styles from '../../global/Principal.module.css'
import { useState } from 'react'

const Box_two = () => {

  const [valorParcial, setValorParcial] = useState('')
  const [valorTotal, setValorTotal] = useState('')
  const [resultado, setResultado] = useState('')

  function calcular(){
    if( valorParcial === '' || valorTotal === '' ){
      return setResultado(0)
    }

    const formula = ((valorParcial / valorTotal) * 100).toFixed(2)
    setResultado(formula)
  }

  return (
    <div className={styles.box_border}>
      <div className={styles.input_field}>
        <label>
          O valor 
          <input 
            type="number" 
            name='valor_parcial'
            value={valorParcial}
            onChange={(e) => setValorParcial(e.target.value)} />
          é quantos porcento de 
          <input 
            type="number" 
            name='valor_total'
            value={valorTotal}
            onChange={(e) => setValorTotal(e.target.value)} />?
        </label> 
      </div>

      {resultado && (
          <div className={styles.resultado}>
              Resultado: <p>{resultado}%</p>
          </div>
      )}
      
      <div className={styles.button_container}>
          <button onClick={calcular}>Calcular</button>
      </div>

    </div>
  )
}

export default Box_two