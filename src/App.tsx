import './App.css'
import Featured from './components/Featured'
import Landing from './components/Landing'
import Footer from './components/Footer'
import {Routes, Route} from "react-router-dom"
import ProductView from "./components/ProductView";
function App() {

  return (
    <Routes>
      <Route 
        path="/"
        element={
          <>
            <Landing/>
            <Featured />
            <Footer />
          </>
        }
    />
      <Route path="/product/:id" element={<ProductView/>} />
    </Routes>
  )
}

export default App
