import { useState } from 'react'
import styles from './Principal.module.css'

const Comp_three = () => {
    const [polegadas, setPolegadas] = useState('')
    const [resultado, setResultado] = useState('')

    function calculo(){
        const pol = parseFloat(polegadas)

        if(!pol || pol <= 0){
            alert('Preencha os campos corretamente!')
            return
        }

        const cm = pol * 2.54
        setResultado((cm).toFixed(2))
    }

  return (
    <div className={styles.box_border}>
        <div className={styles.input_field}>
            <label>
                <input 
                type="number"
                name='polegadas'
                value={polegadas}
                onChange={(e) => setPolegadas(e.target.value)} /> polegadas equivale a quantos centímetros?
            </label>
        </div>

        {resultado && (
        <div className={styles.resultado}>
            Resultado: <p>{resultado} cm</p>
        </div>
        )}

        <div className={styles.button_container}>
        <button onClick={calculo}>Calcular</button>
        </div>

    </div>
  )
}

export default Comp_three