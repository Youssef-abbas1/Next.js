

async function getAllproducts() {
   const req=await fetch(`https://dummyjson.com/products`)
    const ros=await req.json()
    return ros.products
}

async function getSingleProduct (id) {
  const req=await fetch(`https://dummyjson.com/products/${id}`)
    return req.json()
}
export  async function generateStaticParams() {
  const prod=await getAllproducts()
  const ids=prod.map((pro)=>{
    return{id: pro.id.toString()};
  })
  return ids
}

async function  ProductDetails({params}) {
    
  const {id}=await params
  const dat =await getSingleProduct(id)
 



    return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-3">{dat.title}</h1>
      <p className="text-gray-600 mb-2">{dat.description}</p>
      <p className="text-blue-600 font-semibold text-lg">${dat.price}</p>

        <img
          src={dat.thumbnail}
          className="mt-4 rounded-lg shadow-md w-80"
        />
      
    </div>
  )
}

export default ProductDetails
