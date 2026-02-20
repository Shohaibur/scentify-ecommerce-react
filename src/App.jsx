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
  const perfumes = [
    { id: 1, name: "Chanel No. 5", price: 120, image: "https://fimgs.net/mdimg/perfume-thumbs/dark-375x500.28711.avif" },
    { id: 2, name: "Dior Sauvage", price: 95, image: "https://fimgs.net/mdimg/perfume-thumbs/dark-375x500.31861.avif" },
    { id: 3, name: "Tom Ford Black Orchid", price: 250, image: "https://fimgs.net/mdimg/perfume-thumbs/dark-375x500.1018.avif" },
    { id: 4, name: "Yves Saint Laurent Libre", price: 80, image: "https://fimgs.net/mdimg/perfume-thumbs/dark-375x500.56077.avif" },
    { id: 5, name: "Gucci Bloom", price: 110, image: "https://fimgs.net/mdimg/perfume-thumbs/dark-375x500.44894.avif" },
    { id: 6, name: "Versace Eros", price: 85, image: "https://fimgs.net/mdimg/perfume-thumbs/dark-375x500.16657.avif" },
    { id: 7, name: "Prada L'Homme", price: 90, image: "https://fimgs.net/mdimg/perfume-thumbs/dark-375x500.39029.avif" },
    { id: 8, name: "Calvin Klein Eternity", price: 70, image: "https://fimgs.net/mdimg/perfume-thumbs/dark-375x500.258.avif" }
  ];

  return (
    <div className="app">
      {perfumes.map((perfume) => (
        <ProductCard
          key={perfume.id}
          name={perfume.name}
          price={perfume.price}
          image={perfume.image}
        />
      ))}
    </div>
  )
}

export default App