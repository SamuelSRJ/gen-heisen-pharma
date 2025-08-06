import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './App.css'
import Navbar from './components/navbar/Navbar'
import Home from './pages/home/Home'
import Footer from './components/footer/Footer'
import FormCategoria from './pages/categorias/formcategorias/FormCategoria'
import ListaCategorias from './pages/categorias/listacategorias/ListaCategorias'

function App() {

  return (
    <div className="bg-[#3C3C3C]">
      <BrowserRouter>
            <Navbar />
            <div className='min-h-[80vh]'>
              <Routes>
                <Route path='/' element={<Home/>}/>
                <Route path='/categorias' element={<ListaCategorias />} />
                <Route path='/cadastrarcategoria' element={<FormCategoria/>} />
              </Routes>
            </div>
            <Footer />
          </BrowserRouter>
    </div>
  )
}

export default App
