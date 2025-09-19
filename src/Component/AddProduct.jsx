import axios from "axios";
import React, { useState } from "react";

function AddProduct() {
  const [product, setProduct] = useState({});
  const handleChange = (e) => {
    setProduct({ ...product, [e.target.name]: e.target.value });
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(product);
    addNewProduct(product)
  };
  const addNewProduct=async(product)=>{
   const res= await axios.post('http://localhost:2000/products',product)
   console.log(res.data)

  }
  return (
    <div className="container mt-5">
      <h3>Add Product</h3>
      <form action="" onSubmit={handleSubmit}>
        <div className="row">
          <div className="col-md-6">
            <label htmlFor="title" className="col-form-label">
              Title
            </label>
            <input
              type="text"
              name="title"
              placeholder="Enter Title"
              className="form-control"
              onChange={handleChange}
            />
          </div>
          <div className="col-md-6">
            <label htmlFor="thumbnail" className="col-form-label">
              Title
            </label>
            <input
              type="text"
              name="thumbnail"
              placeholder="Enter thumbnail"
              className="form-control"
              onChange={handleChange}
            />
          </div>
        </div>
        <div className="row">
          <div className="col-md-6">
            <label htmlFor="category" className="col-form-label">
              Category
            </label>
            <select
              className="form-select"
              name="category"
              onChange={handleChange}
            >
             
              <option value="smart Phone">Smart Phone</option>
              <option value="Laptop">Laptop</option>
            </select>
          </div>
          <div className="col-md-6">
            <label htmlFor="" className="col-form-label">
              Brand
            </label>
            <select
              className="form-select"
              onChange={handleChange}
              name="brand"
              id="brand"
            >
              <option value="Choose" disabled></option>
              <option value="Apple">Apple</option>
              <option value="samsung">SamSung</option>
            </select>
          </div>
        </div>
        <div className="row">
          <div className="col-md-6">
            <label htmlFor="price" className="col-form-label">
              Price
            </label>
            <input
              type="number"
              name="price"
              placeholder="Enter Price"
              className="form-control"
              onChange={handleChange}
            />
          </div>
          <div className="col-md-6">
            <label htmlFor="" className="col-form-label">
              Discount
            </label>
            <input type="number" name="discountPercentage" onChange={handleChange} className="form-control" />
          </div>
        </div>
        <div className="row">
          <div className="col-md-12">
            <label htmlFor="description" className="col-form-label">
              Price
            </label>
            <textarea
              type="text"
              name="description"
              placeholder="Enter description"
              className="form-control"
              onChange={handleChange}
            ></textarea>
          </div>
         
        </div>
        <button type="submit" className="btn btn-primary mt-4">Add Form</button>
      </form>
    </div>
  );
}

export default AddProduct;
