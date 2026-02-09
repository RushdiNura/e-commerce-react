import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import "./CartItems.css";
import { ShopContext } from "../../Context/ShopContext";
import remove_icon from "../Assets/cart_cross_icon.png";
import all_product from "../Assets/all_product";

const CartItems = () => {
  const { 
    getTotalCartAmount, 
    cartItems, 
    removeFromCart,
    clearCart
  } = useContext(ShopContext);
  
  const navigate = useNavigate();
  
  const cartItemCount = Object.values(cartItems).filter(count => count > 0).length;

  const handleCheckout = () => {
    if (cartItemCount > 0) {
      // Process checkout logic here
      alert("Proceeding to checkout!");
      clearCart();
      navigate("/");
    }
  };

  return (
    <div className="cartitems">
      {cartItemCount === 0 ? (
        <div className="empty-cart">
          <h2>Your Tech Cart is Empty</h2>
          <p>You don't have any products in your cart yet.</p>
          <button 
            className="browse-products-btn"
            onClick={() => navigate("/")}
          >
            Browse Tech Products
          </button>
        </div>
      ) : (
        <>
          <div className="cartitems-header">
            <h1>Shopping Cart</h1>
            <p>{cartItemCount} {cartItemCount === 1 ? "Item" : "Items"}</p>
          </div>

          <div className="cartitems-format-main">
            <span>Product</span>
            <span>Details</span>
            <span>Price</span>
            <span>Quantity</span>
            <span>Total</span>
            <span>Remove</span>
          </div>
          
          <hr className="cart-divider" />

          {all_product.map((product) => {
            if (cartItems[product.id] > 0) {
              return (
                <React.Fragment key={product.id}>
                  <div className="cartitems-format">
                    <img 
                      src={product.image} 
                      className="cartitem-product-icon" 
                      alt={product.name} 
                    />
                    <div className="cartitem-details">
                      <p className="cartitem-name">{product.name}</p>
                      <p className="cartitem-category">{product.category}</p>
                    </div>
                    <p className="cartitem-price">${product.new_price.toFixed(2)}</p>
                    <div className="cartitem-quantity">
                      {cartItems[product.id]}
                    </div>
                    <p className="cartitem-total">
                      ${(product.new_price * cartItems[product.id]).toFixed(2)}
                    </p>
                    <img
                      className="cartitem-remove-icon"
                      src={remove_icon}
                      onClick={() => removeFromCart(product.id)}
                      alt="Remove item"
                    />
                  </div>
                  <hr className="cart-divider" />
                </React.Fragment>
              );
            }
            return null;
          })}

          <div className="cart-summary">
            <div className="cart-totals">
              <h2>Order Summary</h2>
              <div className="totals-grid">
                <div className="total-row">
                  <span>Subtotal</span>
                  <span>${getTotalCartAmount().toFixed(2)}</span>
                </div>
                <div className="total-row">
                  <span>Shipping</span>
                  <span className="free-shipping">Free</span>
                </div>
                <div className="total-row grand-total">
                  <span>Total</span>
                  <span>${getTotalCartAmount().toFixed(2)}</span>
                </div>
              </div>
              
              <button 
                className="checkout-btn"
                onClick={handleCheckout}
              >
                PROCEED TO CHECKOUT
              </button>
            </div>

            <div className="promo-section">
              <h3>Have a Promo Code?</h3>
              <div className="promo-input-group">
                <input 
                  type="text" 
                  placeholder="Enter promo code" 
                  className="promo-input"
                />
                <button className="promo-apply-btn">APPLY</button>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default CartItems;