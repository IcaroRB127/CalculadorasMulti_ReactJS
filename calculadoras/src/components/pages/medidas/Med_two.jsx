import { useState } from 'react'
import styles from '../../global/Principal.module.css'

const Med_two = () => {
    const [colherSopa, setColherSopa] = useState('')
    const [resultado, setResultado] = useState('')

    function calculo(){
        const cSopa = parseFloat(colherSopa)

        if(!cSopa || cSopa <= 0){
            alert('Preencha os campos corretamente!')
            return
        }

        const ml = cSopa * 15
        setResultado((ml).toFixed(1))
    }

  return (
    <div className={styles.box_border}>
        <div className={styles.input_field}>
            <label>
                <input 
                type="number"
                name='colherDeSopa'
                value={colherSopa}
                onChange={(e) => setColherSopa(e.target.value)} /> colher(es) de sopa equivale a quantos ml?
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

export default Med_two