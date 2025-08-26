import { useState } from "react";


function App() {

  const products = [
    { name: 'Mela', price: 0.5 },
    { name: 'Pane', price: 1.2 },
    { name: 'Latte', price: 1.0 },
    { name: 'Pasta', price: 0.7 },
  ];
  const [addedProducts, setAddedProducts] = useState([]);
  console.log(addedProducts);

  function addToCart(product) {
    const isProductAlreadyAdded= addedProducts.some((curProduct)=>curProduct.name === product.name);
    if(isProductAlreadyAdded) return;
    setAddedProducts([...addedProducts, {...product, quantity: 1}]);
  }

  return (
    <>
      <h1>Lista Prodotti</h1>
      <ul>
        {products.map((curProduct, index) => {
          return (
            <li key={index}>{curProduct.name} - €{curProduct.price.toFixed(2)}
              <button onClick={()=>addToCart(curProduct)}>Aggiungi al carrello</button>
            </li>
          )
        }
        )}
      </ul>
      {addedProducts.length > 0 && (
        <>
          <h2>Carrello</h2>
          <ul>
            {addedProducts.map((curProduct, index) => (
              <li key={index}>
                {curProduct.name} - €{curProduct.price.toFixed(2)} - Quantità: {curProduct.quantity}
              </li>
            ))}
          </ul>
        </>
      )}
    </>
  )
}

export default App






