import styles from '../../global/Principal.module.css'
import { useState } from 'react'

const Plan_three = () => {
    const [resultado, setResultado] = useState('')
    const [gastoAtual, setGastoAtual] = useState('')
    const [metaGasto, setMetaGasto] = useState('')

    function Calculo(){
        if (!gastoAtual || !metaGasto){
          alert("Preencha os campos corretamente!");
          return;
        } else {
            const economia = Number(gastoAtual) - Number(metaGasto)
            setResultado((economia).toFixed(2))
        }
    }

  return (
    <div className={styles.box_border}>
        <div className={styles.input_field}>
            <label>
                Meu gasto atual é R$ 
                <input 
                type="number"
                name='gastoAtual'
                value={gastoAtual}
                onChange={(e) => setGastoAtual(e.target.value)} /> eu quero reduzir para R$ 
                <input 
                type="number"
                name='metaGasto'
                value={metaGasto}
                onChange={(e) => setMetaGasto(e.target.value)} />, quanto devo economizar?
            </label>
        </div>

        {resultado && (
        <div className={styles.resultado}>
            Resultado: <p>Precisa economizar R$ {resultado}.</p>
        </div>
        )}

        <div className={styles.button_container}>
        <button onClick={Calculo}>Calcular</button>
        </div>

    </div>
  )
}

export default Plan_three