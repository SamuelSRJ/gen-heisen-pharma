import ListaCategorias from "../categorias/listacategorias/ListaCategorias"
import CardProdutos from "../produtos/cardProduto/cardProdutos"

function Home() {
  return (
    <div className="container w-[75vw] bg-slate-200 p-4 mx-auto">
      <h2 className="text-4xl p-4 font-semibold" style={{ fontFamily: "Mozilla Headline" }}>Mais vendidos</h2>
       <div className="grid grid-cols-5">
        <CardProdutos/>
        
       </div>
       <ListaCategorias/>
    </div>
  )
}

export default Home