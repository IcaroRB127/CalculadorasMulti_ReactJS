import { useState } from "react"
import styles from '../../global/Principal.module.css'

const Box_four = () => {
  const [porcentagem, setPorcentagem] = useState('')
  const [valorTotal, setValorTotal] = useState('')
  const [resultado, setResultado] = useState('')

  function calcular(){
    if(valorTotal === '' || porcentagem === ''){
      return setResultado(0)
    }

    const valor = parseFloat(valorTotal);
    const porc = parseFloat(porcentagem);

    if (isNaN(valor) || isNaN(porc)) {
        return setResultado(0);
    }

      const calculo= (valor + (valor * (porc / 100))).toFixed(2)
      setResultado(calculo)
    }

  return (
    <div className={styles.box_border}>
      <div className={styles.input_field}>
        <label>
         Se aumentar 
         <input 
          type="number"
          name="porcentagem"
          value={porcentagem}
          onChange={(e) => setPorcentagem(e.target.value)} />
          % do valor 
         <input 
          type="number"
          name="valor_total"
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
          <button onClick={calcular}>Calcular</button>
      </div>

    </div>  
  )
}

export default Box_four