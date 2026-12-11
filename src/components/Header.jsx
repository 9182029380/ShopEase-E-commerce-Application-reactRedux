import { Link, NavLink } from "react-router-dom";
import { ShoppingBag, ShoppingCart } from "lucide-react";
import { useSelector } from "react-redux";
import { selectCartCount } from "../features/cart/cartSlice";

export default function Header() {
  const count = useSelector(selectCartCount);
  return (
    <header className="header">
      <div className="header-inner">
        <Link to="/" className="brand"><span className="brand-mark"><ShoppingBag size={19} /></span> ShopEase</Link>
        <nav>
          <NavLink to="/" end>Products</NavLink>
          <NavLink to="/cart" className="cart-link">
            <ShoppingCart size={18} /> Cart
            <span className="cart-count">{count}</span>
          </NavLink>
        </nav>
      </div>
    </header>
  );
}