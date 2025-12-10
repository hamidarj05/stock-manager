import { useState , useEffect  } from 'react';
import './App.css';
import AddProduct from './components/AddProduct.jsx';
import ProductList from './components/ProductList.jsx';

function App() {

  const saved = localStorage.getItem("products");
  const initialProducts = saved ? JSON.parse(saved) : [];
  const [products, setProducts] = useState(initialProducts);

  useEffect(() => {
    localStorage.setItem("products", JSON.stringify(products));
  }, [products]);

  const addProduct = (product) => {
    setProducts([...products, product]);
  };

  const deleteProduct = (id) => {
    setProducts(products.filter((p) => p.id !== id));
  };

  return (
    <div className="App">
      <h1>Gestion de Stock</h1>
      <AddProduct addProduct={addProduct} />
      <ProductList products={products} deleteProduct={deleteProduct}/>
    </div>
  );
}

export default App;
