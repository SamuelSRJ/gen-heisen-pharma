import { useEffect, useState } from "react"
import type Produto from "../../../models/Produto"
import { buscar } from "../../../services/Service"
import CardProdutos from "../cardProduto/cardProdutos"


function ListaProdutos() {

  const [produtos, setProdutos] = useState<Produto[]>([])

  async function buscarProduto() {
    await buscar("/produtos", setProdutos)
  }

  useEffect(() => {
    buscarProduto()
  }, [produtos.length])

  return (
    <>
      <div className="flex justify-center w-full my-4">
        <div className="container flex flex-col mx-2">
          <div className="container mx-auto my-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {produtos.map((produto) => (
              <CardProdutos key={produto.id} produto={produto} />
            ))}
          </div>
        </div>
      </div>
    </>
  )
}

export default ListaProdutos