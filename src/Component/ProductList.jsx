import React, { useEffect, useState } from 'react';
import '../../src/App.css'
import productsData from '../data';
import Product from './Product';
import axios from 'axios'
function ProductList() {
  const [products, setProducts] = useState([]);
  const GetAllProduct=async()=>{
     const res=await axios.get('http://localhost:2000/products');
     console.log('All Prodcut Data is',res);
     setProducts(res.data)
  }
  useEffect(()=>{
    GetAllProduct()
  },[])
  return (
    <div className="container">
      <h1>Products</h1>
      <div className="products-grid">
        {products.map((product, index) => (
          <div className="card" key={index}>
            <Product product={product} />
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductList;
