/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */
import { useEffect, useState, type ChangeEvent } from "react"
import { useNavigate, useParams } from "react-router-dom";
import type Categoria from "../../../models/Categoria";
import { atualizar, buscar, cadastrar } from "../../../services/Service";


function FormCategoria() {

  const navigate = useNavigate();

  const [categoria, setCategoria] = useState<Categoria>({} as Categoria)

  const { id } = useParams<{ id: string }>();

  async function buscarPorId(id: string) {
    await buscar(`/categorias/${id}`, setCategoria)
  }

  useEffect(() => {
    if(id !== undefined) {
      buscarPorId(id)
    }
  }, [id])

  function atualizarEstado(e: ChangeEvent<HTMLInputElement>) {
    setCategoria({
      ...categoria,
      [e.target.name]: e.target.value
    })
  }

  function retornar() {
    navigate("/categorias")
  }

  async function gerarNovaCategoria(e: ChangeEvent<HTMLFormElement>) {
    e.preventDefault()

    if(id !== undefined) {
      try{
        await atualizar("/categorias", categoria, setCategoria)
        alert("Erro ao atualizar a categoria")
      } catch (error: any) {
        alert("Erro ao atualizar o tema")
      }
    } else {
      try {
        await cadastrar("/categorias", categoria, setCategoria)
        alert("A categoria foi cadastrada com sucesso!")
      } catch {
        alert("Erro ao cadastrar a categoria.")
      }
    }

    retornar()
  }

  return (
    <div className="container bg-slate-200 flex flex-col items-center justify-center mx-auto">
      <h1 className="text-4xl text-center my-8">
        {id === undefined ? "Cadastrar Tema" : "Editar Tema"}
      </h1>

      <form className="w-1/2 flex flex-col gap-4" onSubmit={gerarNovaCategoria}>
        <div className="flex flex-col gap-2">
          <label htmlFor="descricao">Descrição do Tema</label>
          <input 
            type="text" 
            placeholder="Insira o nome do tema" 
            name="descricao" 
            className="border-2 border-slate-700 rounded p-2" 
            value={categoria.descricao} 
            onChange={(e: ChangeEvent<HTMLInputElement>) => atualizarEstado(e)} />
        </div>
        <button 
          className="rounded text-slate-100 bg-indigo-400 hover:bg-indigo-800 w-1/2 py-2 mx-auto flex justify-center" 
          type="submit">
          </button>
      </form>
    </div>
  )
}

export default FormCategoria