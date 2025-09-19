import React from 'react'
import { useNavigate } from 'react-router-dom'

function Home() {
    const navigate=useNavigate()
  return (
   <div className="container text-center mt-5">
      <h1>Welcome to Product Management</h1>
      <p>Select an option below:</p>
      <div className="d-flex justify-content-center gap-3 mt-4">
        <button className="btn btn-primary" onClick={() => navigate("/product-list")}>
          Product List
        </button>
        <button className="btn btn-success" onClick={() => navigate("/add-product")}>
          Add Product
        </button>
      </div>
    </div>
  )
}

export default Home