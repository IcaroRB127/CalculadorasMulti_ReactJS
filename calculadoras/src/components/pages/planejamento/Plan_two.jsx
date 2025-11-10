import styles from '../../global/Principal.module.css'
import { useState } from 'react'

const Plan_two = () => {
    const [renda, setRenda] = useState('')
    const [despesa, setDespesa] = useState('')
    const [resultado, setResultado] = useState('')

    function Calculo(){
        if (!renda || !despesa){
          alert("Preencha os campos corretamente!");
          return;
        } else {
            const saldoMensal = Number(renda) - Number(despesa)
            setResultado((saldoMensal).toFixed(2))
        }
    }

  return (
    <div className={styles.box_border}>
        <div className={styles.input_field}>
            <label>
                Ganho 
                <input 
                type="number"
                name='renda'
                value={renda}
                onChange={(e) => setRenda(e.target.value)} /> por mês e gasto 
                <input 
                type="number"
                name='despesa'
                value={despesa}
                onChange={(e) => setDespesa(e.target.value)} />, quanto fica meu saldo?
            </label>
        </div>

        {resultado && (
        <div className={styles.resultado}>
            Resultado: <p>Você possue R$ {resultado} de saldo.</p>
        </div>
        )}

        <div className={styles.button_container}>
        <button onClick={Calculo}>Calcular</button>
        </div>

    </div>
  )
}

export default Plan_two