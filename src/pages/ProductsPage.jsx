import { useEffect, useMemo, useState } from "react";
import { Search, RefreshCw } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "../features/products/productsSlice";
import ProductCard from "../components/ProductCard";

export default function ProductsPage() {
  const dispatch = useDispatch();
  const { items, status, error } = useSelector((state) => state.products);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");

  useEffect(() => {
    if (status === "idle") dispatch(fetchProducts());
  }, [dispatch, status]);

  const categories = useMemo(
    () => ["all", ...new Set(items.map((product) => product.category))],
    [items]
  );
  const filtered = items.filter((product) => {
    const matchesSearch = product.title.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = category === "all" || product.category === category;
    return matchesSearch && matchesCategory;
  });

  return (
    <main className="container">
      <section className="hero">
        <div>
          <span className="eyebrow">THE EVERYDAY STORE</span>
          <h1>Find your next<br /><span>favorite thing.</span></h1>
          <p>Discover great products at prices you'll love.</p>
        </div>
        <div className="hero-art"><div className="hero-circle">SHOP<br />SMART.</div></div>
      </section>

      <section className="catalog">
        <div className="section-heading">
          <div><p className="eyebrow">OUR COLLECTION</p><h2>Popular products</h2></div>
          <span className="results-count">{filtered.length} products</span>
        </div>
        <div className="filters">
          <label className="search-box"><Search size={18} /><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search products..." /></label>
          <select value={category} onChange={(e) => setCategory(e.target.value)} aria-label="Filter by category">
            {categories.map((item) => <option key={item} value={item}>{item === "all" ? "All categories" : item}</option>)}
          </select>
        </div>

        {status === "loading" && <div className="state-message"><span className="spinner" /> Loading products from DummyJSON...</div>}
        {status === "failed" && <div className="state-message error"><p>{error}</p><button className="primary-button" onClick={() => dispatch(fetchProducts())}><RefreshCw size={16} /> Try again</button></div>}
        {status === "succeeded" && filtered.length === 0 && <div className="state-message">No products match your search.</div>}
        {status === "succeeded" && filtered.length > 0 && (
          <div className="product-grid">{filtered.map((product) => <ProductCard key={product.id} product={product} />)}</div>
        )}
      </section>
    </main>
  );
}