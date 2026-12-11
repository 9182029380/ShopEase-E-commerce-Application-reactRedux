import { ShoppingCart, Star } from "lucide-react";
import { useDispatch } from "react-redux";
import { addToCart } from "../features/cart/cartSlice";

export default function ProductCard({ product }) {
  const dispatch = useDispatch();
  return (
    <article className="product-card">
      <div className="product-image-wrap">
        <img src={product.thumbnail} alt={product.title} loading="lazy" />
        {product.discountPercentage > 0 && (
          <span className="discount">-{Math.round(product.discountPercentage)}%</span>
        )}
      </div>
      <div className="product-info">
        <p className="category">{product.category}</p>
        <h3 title={product.title}>{product.title}</h3>
        <div className="rating"><Star size={14} fill="currentColor" /> {product.rating?.toFixed(1) ?? "New"}</div>
        <div className="product-bottom">
          <strong>${product.price.toFixed(2)}</strong>
          <button className="add-button" onClick={() => dispatch(addToCart(product))}>
            <ShoppingCart size={16} /> Add
          </button>
        </div>
      </div>
    </article>
  );
}