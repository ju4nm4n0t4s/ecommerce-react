import { Link } from "react-router-dom"

function ProductCard({ product, addToCart }) {
  return (
    <div className="product-card">
      <img src={product.image} alt={product.name} />
      <h3>{product.name}</h3>
      <p>${product.price}</p>

      <div className="card-buttons">
        <Link to={`/product/${product.id}`}>
          <button>Ver detalle</button>
        </Link>
        <button onClick={() => addToCart(product)}>Añadir al carrito</button>
      </div>
    </div>
  )
}

export default ProductCard