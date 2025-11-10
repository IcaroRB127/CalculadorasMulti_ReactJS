import styles from '../../global/Principal.module.css'
import { useState } from 'react'

const Temp_two = () => {
    const [minutos, setMinutos] = useState('')
    const [resultado, setResultado] = useState('')

    function Calculo(){
        const min = parseFloat(minutos)

        if(!min || min <= 0){
            alert("Preencha os campos corretamente!");
            return;
        }

        const horas = min / 60
        setResultado((horas).toFixed(2))
    }

  return (
    <div className={styles.box_border}>
        <div className={styles.input_field}>
            <label>
                <input 
                type="number"
                name='minutos'
                value={minutos}
                onChange={(e) => setMinutos(e.target.value)} /> Minuto(s) equivale a quantas horas?
            </label>
        </div>

        {resultado && (
        <div className={styles.resultado}>
            Resultado: <p>{resultado} hora(s).</p>
        </div>
        )}

        <div className={styles.button_container}>
        <button onClick={Calculo}>Calcular</button>
        </div>

    </div>
  )
}

export default Temp_two