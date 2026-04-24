import { useNavigate } from "react-router-dom"

function Checkout({ cart }) {
  const navigate = useNavigate()

  const total = cart.reduce(
    (acc, product) => acc + product.price * product.quantity,
    0
  )

  const handleConfirm = () => {
    alert("¡Compra realizada con éxito!")

    // limpiar carrito
    localStorage.removeItem("cart")

    // recargar página (simple y efectivo)
    window.location.href = "/"
  }

  return (
    <div className="page">
      <h1>Resumen de compra</h1>

      {cart.length === 0 ? (
        <p>No hay productos para finalizar la compra.</p>
      ) : (
        <div className="checkout-box">
          {cart.map((product) => (
            <div key={product.id} className="checkout-item">
              <span>{product.name}</span>
              <span>Cantidad: {product.quantity}</span>
              <span>$ {product.price * product.quantity}</span>
            </div>
          ))}

          <h2>Total a pagar: $ {total}</h2>

          <button onClick={handleConfirm}>
            Confirmar compra
          </button>
        </div>
      )}
    </div>
  )
}

export default Checkout