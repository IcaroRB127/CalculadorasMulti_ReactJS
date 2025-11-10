import { useState } from 'react'
import styles from '../../global/Principal.module.css'

const Med_three = () => {
    const [colherCha, setColherCha] = useState('')
    const [resultado, setResultado] = useState('')

    function calculo(){
        const cCha = parseFloat(colherCha)

        if(!cCha || cCha <= 0){
            alert('Preencha os campos corretamente!')
            return
        }

        const ml = cCha * 5
        setResultado((ml).toFixed(1))
    }

  return (
    <div className={styles.box_border}>
        <div className={styles.input_field}>
            <label>
                <input 
                type="number"
                name='colherDeCha'
                value={colherCha}
                onChange={(e) => setColherCha(e.target.value)} /> colher(es) de cha equivale a quantos ml?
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

export default Med_three