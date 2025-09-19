import React from 'react';

function Product({ product }) {
  return (
    <div>
      <img src={product.thumbnail} alt={product.name} />
      <h2>{product.name}</h2>
      <p>${product.price}</p>
      <p>{product.description}</p>
      <p>{product.rating}</p>
      <button className="buy-btn">Buy Now</button>
    </div>
  );
}

export default Product;
