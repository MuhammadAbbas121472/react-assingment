function App() {
  const products = [
    { id: 101, title: "Apple iPhone 15", price: 285000, status: true },
    { id: 102, title: "Samsung Galaxy S24", price: 245000, status: true },
    { id: 103, title: "Dell XPS 13 Laptop", price: 395000, status: false },
    { id: 104, title: "Sony WH-1000XM5 Headphones", price: 98000, status: true },
    { id: 105, title: "Apple Watch Series 9", price: 145000, status: true },
    { id: 106, title: "LG 55-inch 4K Smart TV", price: 210000, status: false },
  ];

  // Question 1
  const q1 = [...products].sort((a, b) => a.price - b.price);

  // Question 2
  const q2 = products
    .filter((product) => product.price > 45000)
    .sort((a, b) => b.price - a.price);

  // Question 3
  const q3 = products.map((product) => ({
    ...product,
    price: Math.round(product.price * 1.1),
  }));

  // Question 4
  const q4 = products.filter((product) =>
    product.title.toLowerCase().startsWith("a")
  );

  // Question 5
  const q5 = [...products]
    .sort((a, b) => b.price - a.price)
    .slice(0, 3);

  // Question 6
  const average =
    products.reduce((sum, product) => sum + product.price, 0) /
    products.length;

  const q6 = products.map((product) => ({
    ...product,
    label: product.price >= average ? "Above Average" : "Below Average",
  }));

  return (
    <div style={{ padding: "20px" }}>
      <h1>React Assignment</h1>

      <h2>1. Products Sorted by Price (Low to High)</h2>
      {q1.map((p) => (
        <div key={p.id}>
          {p.title} - Rs. {p.price}
        </div>
      ))}

      <hr />

      <h2>2. Products Price Greater Than 45000 (High to Low)</h2>
      {q2.map((p) => (
        <div key={p.id}>
          {p.title} - Rs. {p.price}
        </div>
      ))}

      <hr />

      <h2>3. Products After 10% Price Increase</h2>
      {q3.map((p) => (
        <div key={p.id}>
          {p.title} - Rs. {p.price}
        </div>
      ))}

      <hr />

      <h2>4. Products Starting With A</h2>
      {q4.map((p) => (
        <div key={p.id}>
          {p.title} - Rs. {p.price}
        </div>
      ))}

      <hr />

      <h2>5. Top 3 Most Expensive Products</h2>
      {q5.map((p) => (
        <div key={p.id}>
          {p.title} - Rs. {p.price}
        </div>
      ))}

      <hr />

      <h2>6. Above Average / Below Average</h2>
      {q6.map((p) => (
        <div key={p.id}>
          {p.title} - Rs. {p.price} - <b>{p.label}</b>
        </div>
      ))}
    </div>
  );
}

export default App;