import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from "react-router-dom";

import './App.css';
import './index.css';
import AddProduct from './pages/AddProduct.jsx';
import ProductList from './pages/ProductList.jsx';
import Navbar from './components/navbar.jsx';
import Rapport from './components/RapportCard.jsx';

function App() {

  const saved = localStorage.getItem("products");
  const produitStocke = saved ? JSON.parse(saved) : [];
  const [products, setProducts] = useState(produitStocke);

  useEffect(() => {
    localStorage.setItem("products", JSON.stringify(products));
  }, [products]);

  const addProduct = (product) => {
    setProducts([...products, product]);
  };

  const deleteProduct = (id) => {
    setProducts(products.filter((p) => p.id !== id));
  };
  const modifierProduct = (modification) => {
    products.forEach(p => {
        if(p.id === modification.id){
          p.Nom = modification.Nom
          p.Prix = modification.Prix
          p.Quantite = modification.Quantite
        }
      
    });
  };

  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Rapport products={products} />} />
        <Route path="/products" 
          element={<ProductList products={products} deleteProduct={deleteProduct} modifierProduct = {modifierProduct}/>} />
        <Route path="/addProduct" element={<AddProduct addProduct={addProduct} />} />
      </Routes>
    </BrowserRouter >
  );
}

export default App;
