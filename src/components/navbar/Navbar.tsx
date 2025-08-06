
import { MagnifyingGlassIcon } from "@phosphor-icons/react";
import { Link, } from "react-router-dom";

function Navbar() {

  return (
    <>
      <div className="w-full flex justify-center bg-[#1E1E1E] text-white">
        <div className="container flex items-center justify-between text-lg">
          <Link to="/" className="text-xl font-bold"><img src="/src/assets/images/heisen-3.png" alt="" className="w-50" /></Link>
          <div className="flex items-center">
            <input type="text" className="bg-[#3C3C3C] rounded-full py-2 px-4 w-[35vw]" placeholder="O que você esta buscando?"/>
            <button className="bg-[#3C3C3C] rounded-full text-white text-2xl mx-1 p-3 cursor-pointer"><MagnifyingGlassIcon /></button>
          </div>
          <div className="flex items-center">
            <Link to="/" className="hover:bg-[#3f3f3f] hover:text-[#F6E134] duration-25 py-6 px-4 font-semibold text-xl">Produtos</Link>
            <Link to="/categorias" className="hover:bg-[#3f3f3f] hover:text-[#F6E134] duration-25 py-6 px-4 font-semibold text-xl">Categorias</Link>
            <Link to="/cadastrarcategoria" className="hover:bg-[#3f3f3f] hover:text-[#F6E134] duration-25 py-6 px-4 font-semibold text-xl">Cadastrar Categorias</Link>
          </div>
        </div>
      </div>
    </>
  )
}

export default Navbar