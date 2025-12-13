import { useState , useEffect  } from 'react';
import './App.css';
import './index.css';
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
    <div className="min-h-screen bg-gray-100"> 

      <nav className="bg-blue-600 text-white py-4 shadow">
        <h1 className="text-center text-2xl font-bold">Stock Manager</h1>
      </nav>

      <div className="max-w-3xl mx-auto mt-8 space-y-6">
        <AddProduct addProduct={addProduct} />
        <ProductList products={products} deleteProduct={deleteProduct} />
      </div>
    </div>
  );
}

export default App;
