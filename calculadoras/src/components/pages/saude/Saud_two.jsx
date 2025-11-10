import { useState } from 'react'
import styles from '../../global/Principal.module.css'

const Saud_two = () => {
    const [peso, setPeso] = useState('')
    const [resultado, setResultado] = useState('')


    function Calculo(){

        if(!peso || peso <= 0){
            alert("Preencha os campos corretamente!");
            return;
        }

        const mlPorDia= Number(peso) * 35
        setResultado(mlPorDia)
    }

  return (
    <div className={styles.box_border}>
        <div className={styles.input_field}>
            <label>
                Eu peso 
                <input 
                type="number"
                name='peso'
                value={peso}
                placeholder='Ex: 65'
                onChange={(e) => setPeso(e.target.value)} />kg, preciso beber quantos ml de água por dia?
            </label>
        </div>

        {resultado && (
        <div className={styles.resultado}>
            Resultado: <p>Você precisa de {resultado}ml de água por dia.</p>
        </div>
        )}

        <div className={styles.button_container}>
        <button onClick={Calculo}>Calcular</button>
        </div>

    </div>
  )
}

export default Saud_two