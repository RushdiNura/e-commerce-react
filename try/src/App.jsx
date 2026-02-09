import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css";
import Navbar from "./Components/Navbar/Navbar";
import Shop from "./Pages/Shop";
import ShopCategory from "./Pages/ShopCategory";
import Product from "./Pages/Product";
import Cart from "./Pages/Cart";
import LoginSignup from "./Pages/LoginSignup";
import Footer from "./Components/Footer/Footer";
;
import cr from "./Components/Assets/cr.png"
import sm from "./Components/Assets/iPhone15ProMax-removebg-preview.png";
import as from "./Components/Assets/Samsung_Galaxy_Buds2_Pro-removebg-preview.png";
function App() {
  return (
    <>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Shop />} />
          <Route
            path="/laptops"
            element={<ShopCategory category="Laptops" banner={cr} />}
          />
          <Route
            path="/smartphones"
            element={<ShopCategory category="Smartphones" banner={sm} />}
          />
          <Route
            path="/accessories"
            element={<ShopCategory category="Accessories" banner={as} />}
          />
          <Route path="/product" element={<Product />}>
            <Route path=":productId" element={<Product />} />
          </Route>
          <Route path="/cart" element={<Cart />} />
          <Route path="/login" element={<LoginSignup />} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </>
  );
}

export default App;
