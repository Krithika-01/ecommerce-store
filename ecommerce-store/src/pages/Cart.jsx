import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function Cart() {
  const { cartItems, increase, decrease, removeFromCart, grandTotal } = useCart();

  if (!cartItems.length) {
    return (
      <section className="empty-cart">
        <div className="empty-icon">♡</div>
        <p className="eyebrow">YOUR BAG</p>
        <h1>Your cart is empty</h1>
        <p>Looks like you haven’t added anything yet.</p>
        <Link to="/" className="button button-dark">Continue shopping</Link>
      </section>
    );
  }

  return (
    <section className="cart-page">
      <div className="section-heading"><div><p className="eyebrow">YOUR BAG</p><h1>Shopping cart</h1></div><span className="results-count">{cartItems.length} products</span></div>
      <div className="cart-layout">
        <div className="cart-list">
          {cartItems.map((item) => (
            <article className="cart-item" key={item.id}>
              <div className="cart-item-image"><img src={item.image} alt={item.title} /></div>
              <div className="cart-item-info">
                <p className="product-category">{item.category}</p>
                <h3>{item.title}</h3>
                <strong>${item.price.toFixed(2)}</strong>
                <div className="quantity-row">
                  <div className="quantity-control">
                    <button onClick={() => decrease(item.id)} aria-label="Decrease quantity">−</button>
                    <span>{item.quantity}</span>
                    <button onClick={() => increase(item.id)} aria-label="Increase quantity">+</button>
                  </div>
                  <button className="remove-button" onClick={() => removeFromCart(item.id)}>Remove</button>
                </div>
              </div>
              <strong className="line-total">${(item.price * item.quantity).toFixed(2)}</strong>
            </article>
          ))}
        </div>
        <aside className="order-summary">
          <h2>Order summary</h2>
          <div className="summary-line"><span>Subtotal</span><strong>${grandTotal.toFixed(2)}</strong></div>
          <div className="summary-line"><span>Shipping</span><strong>Free</strong></div>
          <div className="summary-total"><span>Total</span><strong>${grandTotal.toFixed(2)}</strong></div>
          <button className="button button-dark full-button" onClick={() => window.alert('Checkout is a demo feature for this assignment.')}>Proceed to checkout</button>
          <Link to="/" className="continue-link">← Continue shopping</Link>
        </aside>
      </div>
    </section>
  );
}