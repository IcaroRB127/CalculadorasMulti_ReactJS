import { useState } from 'react'
import styles from '../../global/Principal.module.css'

const Temp_three = () => {
    const [horas, setHoras] = useState('')
    const [resultado,setResultado] = useState('')

    function Calculo(){
        const hrs = parseFloat(horas)

        if(!hrs || hrs <= 0){
            alert('Preencha os campos corretamente!')
            return;
        }

        const minutos = hrs * 60
        setResultado((minutos).toFixed(1))
    }

  return (
    <div className={styles.box_border}>
        <div className={styles.input_field}>
            <label>
              <input 
              type="number"
              name='horas'
              value={horas}
              onChange={(e) => setHoras(e.target.value)} /> hora(s) equivale a quantos minutos?  
            </label>
        </div>

        {resultado && (
        <div className={styles.resultado}>
            Resultado: <p>{resultado} minuto(s).</p>
        </div>
        )}

        <div className={styles.button_container}>
        <button onClick={Calculo}>Calcular</button>
        </div>

    </div>
  )
}

export default Temp_three