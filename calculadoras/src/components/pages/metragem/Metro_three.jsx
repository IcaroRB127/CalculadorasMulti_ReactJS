import { useState } from 'react'
import styles from '../../global/Principal.module.css'

const Metro_three = () => {
  const[reais1, setReais1] = useState('')
  const[reais2, setReais2] = useState('')
  const[metros, setMetros] = useState('')
  const[resultado, setResultado] = useState('')

  function calcular(){
    if(!reais1 || !metros || !reais2 || reais1 == 0){
        alert("Preencha todos os campos corretamente!")
        return;
    } else {
        const valor = (Number(reais2) * Number(metros)) / Number(reais1)
        setResultado((valor).toFixed(2))
    }
  }

  return (
    <div className={styles.box_border}>
        <div className={styles.input_field}>
            <label>
                Se R$ <input 
                type="number"
                name='reais1'
                value={reais1}
                onChange={(e) => setReais1(e.target.value)} />
                são 
                <input 
                type="number"
                name='metros'
                value={metros}
                onChange={(e) => setMetros(e.target.value)} /> 
                metro(s), R$
                <input 
                type="number"
                name='reais2'
                value={reais2}
                onChange={(e) => setReais2(e.target.value)} /> são quantos metro(s)?
            </label>
        </div>

        {resultado && (
        <div className={styles.resultado}>
            Resultado: <p>{resultado} m</p>
        </div>
        )}

        <div className={styles.button_container}>
        <button onClick={calcular}>Calcular</button>
        </div>

    </div>
  )
}

export default Metro_three