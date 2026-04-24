import { Link } from "react-router-dom"
function Cart({ cart, addToCart, removeFromCart }) {
  const total = cart.reduce(
    (acc, product) => acc + product.price * product.quantity,
    0
  )

  return (
    <div className="page">
      <h1>Carrito de compras</h1>

      {cart.length === 0 ? (
        <p>No hay productos en el carrito.</p>
      ) : (
        <>
          <div className="cart-table">
            <div className="cart-header">
              <span>Producto</span>
              <span>Precio</span>
              <span>Cantidad</span>
              <span>Subtotal</span>
              <span>Acciones</span>
            </div>

            {cart.map((product) => (
              <div key={product.id} className="cart-row">
                <span>{product.name}</span>
                <span>$ {product.price}</span>
                <span>{product.quantity}</span>
                <span>$ {product.price * product.quantity}</span>
                <div className="cart-actions">
                  <button onClick={() => addToCart(product)}>+</button>
                  <button onClick={() => removeFromCart(product.id)}>-</button>
                </div>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <h2>Total: $ {total}</h2>
            <Link to="/checkout">
             <button>Finalizar compra</button>
            </Link>
          </div>
        </>
      )}
    </div>
  )
}

export default Cart