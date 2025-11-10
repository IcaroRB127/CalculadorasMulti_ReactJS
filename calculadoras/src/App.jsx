import Porc from './components/pages/home/Porc'
import Navbar from './components/layout/Navbar'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Metro_two from './components/pages/metragem/Metro_two'
import Temp from './components/pages/tempo/Temp'
import Saud from './components/pages/saude/Saud'
import Plan from './components/pages/planejamento/Plan'
import Med from './components/pages/medidas/Med.jsx'
import Comp from './components/pages/comprimento/Comp.jsx'


function App() {
  
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path='/' element={<Porc />} />
        <Route path='/calculadora_metragem' element={<Metro_two />} />
        <Route path='/calculadora_orçamento_e_planejamento' element={<Plan />} />
        <Route path='/calculadora_saude_e_bem_estar' element={<Saud />} />
        <Route path='/conversor_de_tempo' element={<Temp />} />
        <Route path='/conversor_de_medidas_na_cozinha' element={<Med />} />
        <Route path='/calculadora_distancia_e_comprimento' element={<Comp />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App