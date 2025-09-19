import React from "react";
import { useNavigate } from "react-router-dom";

function Navbar() {
    const navigate=useNavigate()
  return (
    <>
      <nav className="navbar navbar-light bg-light">
        <div className="container-fluid">
          <a className="navbar-brand">Prduct</a>
          <form className="d-flex">
            <button style={{whiteSpace:'nowrap' ,borderRadius:'10px'}}
              className="btn btn-primary me-3"
              onClick={() => navigate("/product-list")}
            >
              Product List
            </button>
            <button 
            style={{whiteSpace:'nowrap',borderRadius:'10px'}}
              className="btn btn-success me-3"
              onClick={() => navigate("/add-product")}
            >
              Add Product
            </button>
            <input
              className="form-control me-2"
              type="search"
              placeholder="Search"
              aria-label="Search"
            />

            <button className="btn btn-outline-success" type="submit">
              Search
            </button>
          </form>
        </div>
      </nav>
    </>
  );
}

export default Navbar;
