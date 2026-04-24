import { useState } from "react"
import products from "../data/products"
import ProductCard from "../components/ProductCard"
import SearchBar from "../components/SearchBar"

function Home({ addToCart }) {
  const [search, setSearch] = useState("")

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div>
      <section className="hero">
        <h1>Bienvenido a Tienda Virtual</h1>
        <p>Encuentra productos tecnológicos para trabajo y entretenimiento.</p>
      </section>

      <div className="page">
        <h1>Productos</h1>

        <SearchBar search={search} setSearch={setSearch} />

        <div className="products-grid">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                addToCart={addToCart}
              />
            ))
          ) : (
            <p>No se encontraron productos</p>
          )}
        </div>
      </div>
    </div>
  )
}

export default Home