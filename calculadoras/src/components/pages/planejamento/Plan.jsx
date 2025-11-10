import { useState } from 'react'
import Footer from '../../layout/Footer'
import styles from '../../global/Principal.module.css'
import Plan_two from './Plan_two'
import Plan_three from './Plan_three'

const Plan = () => {
    const [total, setTotal] = useState('')
    const [meses, setMeses] = useState('')
    const [resultado, setResultado] = useState('')

    function Calculo(){
        if (!total || !meses || meses === "0"){
          alert("Preencha os campos corretamente!");
          return;
        } else {
            const valorPorMes = Number(total) / Number(meses)
            setResultado((valorPorMes).toFixed(2))
        }
    }

  return (
    <div className={styles.container}>
      <h1>Calculadora de Orçamento e Planejamento</h1>
      <p>Calcule seus planejamentos de forma prática e grátis.</p>

        <div className={styles.box}>
            <div className={styles.input_field}>
                <label>
                    Quero juntar R$
                    <input 
                    type="number"
                    name='total'
                    value={total}
                    onChange={(e) => setTotal(e.target.value)} />
                    em 
                    <input 
                    type="number"
                    name='meses'
                    value={meses}
                    onChange={(e) => setMeses(e.target.value)} />meses, quantos R$ devo guardar por mês?
                </label>
            </div>

            {resultado && (
            <div className={styles.resultado}>
                Resultado: <p>R$ {resultado} por mês</p>
            </div>
            )}

            <div className={styles.button_container}>
            <button onClick={Calculo}>Calcular</button>
            </div>

        </div>
        
        <Plan_two />
        <Plan_three />
        <Footer />

    </div>
  )
}

export default Plan