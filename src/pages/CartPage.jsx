import { Link } from "react-router-dom";
import { ArrowLeft, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { clearCart, decreaseQuantity, increaseQuantity, removeFromCart, selectCartTotal } from "../features/cart/cartSlice";

export default function CartPage() {
  const dispatch = useDispatch();
  const items = useSelector((state) => state.cart.items);
  const total = useSelector(selectCartTotal);

  if (!items.length) {
    return <main className="container cart-page"><div className="empty-cart"><div className="empty-icon"><ShoppingBag size={32} /></div><h1>Your cart is empty</h1><p>Looks like you haven't added anything yet.</p><Link to="/" className="primary-button"><ArrowLeft size={16} /> Browse products</Link></div></main>;
  }

  return (
    <main className="container cart-page">
      <div className="cart-title"><div><p className="eyebrow">YOUR BAG</p><h1>Shopping cart</h1></div><button className="text-button" onClick={() => dispatch(clearCart())}>Clear cart</button></div>
      <div className="cart-layout">
        <section className="cart-items">
          {items.map((item) => (
            <article className="cart-item" key={item.id}>
              <img src={item.thumbnail} alt={item.title} />
              <div className="cart-item-info"><span className="category">{item.category}</span><h3>{item.title}</h3><strong>${item.price.toFixed(2)}</strong></div>
              <div className="quantity-control">
                <button aria-label="Decrease quantity" onClick={() => dispatch(decreaseQuantity(item.id))}><Minus size={14} /></button>
                <span>{item.quantity}</span>
                <button aria-label="Increase quantity" onClick={() => dispatch(increaseQuantity(item.id))}><Plus size={14} /></button>
              </div>
              <button className="remove-button" aria-label="Remove item" onClick={() => dispatch(removeFromCart(item.id))}><Trash2 size={18} /></button>
            </article>
          ))}
        </section>
        <aside className="summary">
          <h2>Order summary</h2>
          <div className="summary-line"><span>Subtotal</span><span>${total.toFixed(2)}</span></div>
          <div className="summary-line"><span>Shipping</span><span className="free">FREE</span></div>
          <div className="summary-line total"><strong>Total</strong><strong>${total.toFixed(2)}</strong></div>
          <button className="checkout-button" onClick={() => window.alert("Demo checkout: your order has been placed!")}>Proceed to checkout</button>
          <p className="demo-note">Demo checkout only — no payment is collected.</p>
          <Link to="/" className="continue-link"><ArrowLeft size={15} /> Continue shopping</Link>
        </aside>
      </div>
    </main>
  );
}