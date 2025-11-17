
import './App.css'
import 'bootstrap/dist/css/bootstrap.css'
import Header from './Pages/Header'
import Pricing from './Pages/Pricing'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Support from './Pages/Support'
import Enterprise from './Pages/Enterprise'
import Feature from './Pages/Feature'

function App(){

  return (
  
  <>
  <Router>
    <Header/>
      <Routes>
        <Route index element={<Pricing/>}/>
        <Route path='support' element={<Support/>}/>
        <Route path='enterprise' element={<Enterprise/>}/>
        <Route path='feature' element={<Feature/>}/>
      </Routes>
 

  </Router>
    

  
  </>
    
  )

}
export default App
