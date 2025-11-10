import { useState } from "react"
import Footer from "../../layout/Footer"
import styles from '../../global/Principal.module.css'
import Saud_two from "./Saud_two"
import Saud_three from "./Saud_three"

const Saud = () => {
  const [peso, setPeso] = useState('')
  const [altura, setAltura] = useState('')
  const [resultado, setResultado] = useState('')
  const [classificacao, setClassificacao] = useState('')

  function Calculo(){
    const pesoNum = parseFloat(peso)
    const alturaNum = parseFloat(altura)

    if(!pesoNum || !alturaNum || alturaNum <= 0){
      alert("Preencha os campos corretamente!");
      return;
    }

    const imc= pesoNum / (alturaNum * alturaNum)
    setResultado((imc).toFixed(2))

    if(imc < 18.5){
      setClassificacao('Peso abaixo do normal')
    }
    else if(imc < 24.9){
      setClassificacao('Peso normal')
    }
    else if(imc < 29.9){
      setClassificacao('Sobrepeso')
    }
    else if(imc < 34.9){
      setClassificacao('Obesidade grau I')
    }
    else if(imc < 39.9){
      setClassificacao('Obesidade grau II')
    }else{
      setClassificacao('Obesidade grau III')
    }
  }


  return (
    <div className={styles.container}>
      <h1>Calculadora para Saúde e Bem estar</h1>
      <p>Faça cálculos para seu bem estar de forma prática e grátis.</p>

        <div className={styles.box}>
            <div className={styles.input_field}>
                <label>
                    Calcule seu IMC: Peso 
                    <input 
                    type="number"
                    name="peso"
                    value={peso}
                    placeholder="Ex: 70"
                    onChange={(e) => setPeso(e.target.value)} /> Altura 
                    <input 
                    type="number"
                    name="altura"
                    value={altura}
                    placeholder="Ex: 1.75"
                    onChange={(e) => setAltura(e.target.value)} />. 
                </label>
            </div>

            {resultado && (
            <div className={styles.resultado}>
                Resultado: <p>Seu IMC é {resultado} e você está com  {classificacao}</p>
            </div>
            )}

            <div className={styles.button_container}>
            <button onClick={Calculo}>Calcular</button>
            </div>

        </div>
        
        <Saud_two />
        <Saud_three />
        <Footer />

    </div>
  )
}

export default Saud