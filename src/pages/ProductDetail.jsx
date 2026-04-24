import { useParams } from "react-router-dom"
import products from "../data/products"

function ProductDetail({ addToCart }) {
  const { id } = useParams()
  const product = products.find((item) => item.id === Number(id))

  if (!product) {
    return <h2>Producto no encontrado</h2>
  }

  return (
    <div className="page">
      <h1>{product.name}</h1>
      <img className="detail-image" src={product.image} alt={product.name} />
      <p><strong>Precio:</strong> ${product.price}</p>
      <p>{product.description}</p>
      <button onClick={() => addToCart(product)}>Añadir al carrito</button>
    </div>
  )
}

export default ProductDetail