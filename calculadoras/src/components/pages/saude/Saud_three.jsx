import { useState } from 'react'
import styles from '../../global/Principal.module.css'

const Saud_three = () => {
    const [ml, setMl] = useState('')
    const [resultado, setResultado] = useState('')

    function Calculo(){
        const valor = parseFloat(ml)

        if(!valor || valor <= 0){
            alert('Preencha os campos corretamente!')
            return
        }

        const litros = valor / 1000
        setResultado((litros).toFixed(2))
    }

  return (
    <div className={styles.box_border}>
        <div className={styles.input_field}>
            <label>
                <input 
                type="number"
                name='ml'
                value={ml}
                onChange={(e) => setMl(e.target.value)} />ml equivale a quantos litros?
            </label>
        </div>

        {resultado && (
        <div className={styles.resultado}>
            Resultado: <p> {resultado} litro(s).</p>
        </div>
        )}

        <div className={styles.button_container}>
        <button onClick={Calculo}>Calcular</button>
        </div>

    </div>
  )
}

export default Saud_three