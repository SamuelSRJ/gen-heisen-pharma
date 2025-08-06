
function CardProdutos() {
  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-2 items-center mx-2 my-4">
      <img 
        className="w-60 border mx-auto mb-2 border-slate-200 rounded-2xl"
        src="https://drogariaiguatemi.com.br/pub/media/catalog/product/cache/024743edc39c5ce60fa1b6885a672b62/7/8/7891058000103.2.png" alt="" />
      <p className="p-2 text-md">Dorflex UNO - dipirona 1g</p>
      <p className="px-2 text-xl text-slate-400 line-through">R$ 82,99 </p>
      <p className="px-2 text-2xl font-bold">R$ 72,99</p>
      <button className="bg-blue-700 hover:bg-blue-600 cursor-pointer text-white py-2 mt-4 rounded-2xl w-full ">Comprar</button>
    </div>
  )
}

export default CardProdutos