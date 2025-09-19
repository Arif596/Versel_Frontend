import { Route, Routes } from 'react-router-dom';
import AddProduct from './Component/AddProduct';
import './App.css'
import ProductList from './Component/ProductList';
import 'bootstrap/dist/css/bootstrap.min.css';
import Navbar from './Component/Navbar';
import Home from './Component/Home';

function App() {
  return (
    <>
    <Navbar/>
    <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/product-list" element={<ProductList />} />
        <Route path="/add-product" element={<AddProduct />} />
      </Routes>
  
    </>
  )
}

export default App;
