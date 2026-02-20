import './App.css'

function ProductCard({ image, name, price }) {
  return (
    <div className="product-card">
      <img
        src={image}
        alt={name}
      />
      <h2>{name}</h2>
      <p className="price">${price}</p>
      <button>Add to Cart</button>
    </div>
  )
}

function App() {
  return (
    <div className="app">
      <ProductCard
        name="Chanel No. 5"
        price={120}
        image="https://fimgs.net/mdimg/perfume-thumbs/dark-375x500.28711.avif"
      />
      <ProductCard
        name="Dior Sauvage"
        price={95}
        image="https://fimgs.net/mdimg/perfume-thumbs/dark-375x500.31861.avif"
      />
      <ProductCard
        name="Tom Ford Black Orchid"
        price={250}
        image="https://fimgs.net/mdimg/perfume-thumbs/dark-375x500.1018.avif"
      />
      <ProductCard
        name="Yves Saint Laurent Libre"
        price={80}
        image="https://fimgs.net/mdimg/perfume-thumbs/dark-375x500.56077.avif"
      />
      <ProductCard
        name="Gucci Bloom"
        price={110}
        image="https://fimgs.net/mdimg/perfume-thumbs/dark-375x500.44894.avif"
      />
      <ProductCard
        name="Versace Eros"
        price={85}
        image="https://fimgs.net/mdimg/perfume-thumbs/dark-375x500.16657.avif"
      />
      <ProductCard
        name="Prada L'Homme"
        price={90}
        image="https://fimgs.net/mdimg/perfume-thumbs/dark-375x500.39029.avif"
      />
      <ProductCard
        name="Calvin Klein Eternity"
        price={70}
        image="https://fimgs.net/mdimg/perfume-thumbs/dark-375x500.258.avif"
      />
    </div>
  )
}

export default App