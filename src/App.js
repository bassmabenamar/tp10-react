
import './App.css';
import { Route,Routes } from 'react-router-dom';
import Home from "./tp10/Home";
import About from "./tp10/About";
import Login from "./tp10/Login";
import Register from "./tp10/Register";
import Products from "./tp10/Products";
import ProductDetail from "./tp10/ProductDetail";
import AddProduct from "./tp10/AddProduct";
import Cart from "./tp10/Cart";
import Logout from "./tp10/Logout";
import NavBar from "./tp10/components/NavBar"



function App() {
  return (
    <div className="App">
      <>
      <NavBar/>
      <Routes>
         <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/logout" element={<Logout />} />
        <Route path="/products" element={<Products />} />
        <Route path="/products/:id" element={<ProductDetail />} />
        <Route path="/addproduct" element={<AddProduct />} />
        <Route path="/cart" element={<Cart />} />
      </Routes>
      </>
     
    </div>
  );
}

export default App;
