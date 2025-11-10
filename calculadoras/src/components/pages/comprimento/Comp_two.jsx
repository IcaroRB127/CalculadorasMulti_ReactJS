import { useState } from 'react'
import styles from './Principal.module.css'

const Comp_two = () => {
    const [kilometro, setKilometro] = useState('')
    const [resultado, setResultado] = useState('')

    function calculo(){
        const km = parseFloat(kilometro)

        if(!km || km <= 0){
            alert('Preencha os campos corretamente!')
            return
        }

        const m = km * 1000
        setResultado((m).toFixed(1))
    }

  return (
    <div className={styles.box_border}>
        <div className={styles.input_field}>
            <label>
                <input 
                type="number"
                name='kilometro'
                value={kilometro}
                onChange={(e) => setKilometro(e.target.value)} /> km equivale a quantos metros?
            </label>
        </div>

        {resultado && (
        <div className={styles.resultado}>
            Resultado: <p>{resultado} m</p>
        </div>
        )}

        <div className={styles.button_container}>
        <button onClick={calculo}>Calcular</button>
        </div>

    </div>
  )
}

export default Comp_two