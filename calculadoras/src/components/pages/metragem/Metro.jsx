import { useState } from 'react'
import styles from '../../global/Principal.module.css'

const Metro = () => {
    const [largura, setLargura] = useState('')
    const [comprimento, setComprimento] = useState('')
    const [resultado, setResultado] = useState('')

    function Calculo(){
        const larg = parseFloat(largura)
        const comp = parseFloat(comprimento)
        if (larg > 0 && comp > 0){
            setResultado((larg * comp).toFixed(2))
        } else {
            alert('Valores inválidos')
        }
    }

    return (
        <div className={styles.box}>
          <div className={styles.input_field}>
            <label>
              <input 
                type="number" 
                name='largura (m)'
                value={largura}
                onChange={(e) => setLargura(e.target.value)} />
              m de largura e 
              <input 
                type="number" 
                name='comprimento'
                value={comprimento}
                onChange={(e) => setComprimento(e.target.value)} />
              m de comprimento, são quantos m²(metros quadrados) ?
            </label>
          </div>

          {resultado && (
            <div className={styles.resultado}>
                Resultado: <p>{resultado} m²</p>
            </div>
          )}

          <div className={styles.button_container}>
            <button onClick={Calculo}>Calcular</button>
          </div>

        </div>
  )
}

export default Metro