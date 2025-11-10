import { useState } from 'react'
import styles from '../../global/Principal.module.css'

const Med_four = () => {
    const [litro, setLitro] = useState('')
    const [resultado, setResultado] = useState('')

    function calculo(){
        const l = parseFloat(litro)

        if(!l || l <= 0){
            alert('Preencha os campos corretamente!')
            return
        }

        const ml = l * 1000
        setResultado(ml)
    }

  return (
    <div className={styles.box_border}>
        <div className={styles.input_field}>
            <label>
                <input 
                type="number"
                name='litro'
                value={litro}
                onChange={(e) => setLitro(e.target.value)} /> litro(s) de leite equivale a quantos ml?
            </label>
        </div>

        {resultado && (
        <div className={styles.resultado}>
            Resultado: <p>{resultado} ml</p>
        </div>
        )}

        <div className={styles.button_container}>
        <button onClick={calculo}>Calcular</button>
        </div>

    </div>
  )
}

export default Med_four