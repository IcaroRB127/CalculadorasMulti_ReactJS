import { useState } from 'react'
import styles from '../../global/Principal.module.css'

const Temp_four = () => {
    const [dias, setDias] = useState('')
    const [resultado, setResultado] = useState('')

    function Calculo(){
        const d = parseFloat(dias)

        if(!d || d <= 0){
            alert('Preencha os campos corretamente!')
            return;
        }

        const horas = d * 24
        setResultado((horas).toFixed(1))
    }

  return (
    <div className={styles.box_border}>
        <div className={styles.input_field}>
            <label>
                <input 
                type="number"
                name='dias'
                value={dias}
                onChange={(e) => setDias(e.target.value)} /> dias equivale a quantas horas?  
            </label>
        </div>

        {resultado && (
        <div className={styles.resultado}>
            Resultado: <p>{resultado} horas.</p>
        </div>
        )}

        <div className={styles.button_container}>
            <button onClick={Calculo}>Calcular</button>
        </div>

    </div>
  )
}

export default Temp_four