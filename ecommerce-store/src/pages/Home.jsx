import React from 'react';
import { useEffect, useMemo, useState } from 'react';
import ProductCard from '../components/ProductCard';
import Loader from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';

export default function Home() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [sort, setSort] = useState('default');

  async function fetchProducts() {
    setLoading(true);
    setError('');
    try {
      const [productResponse, categoryResponse] = await Promise.all([
        fetch('https://fakestoreapi.com/products'),
        fetch('https://fakestoreapi.com/products/categories')
      ]);
      if (!productResponse.ok || !categoryResponse.ok) throw new Error('Unable to connect to the store. Please try again.');
      const productData = await productResponse.json();
      const categoryData = await categoryResponse.json();
      setProducts(productData);
      setCategories(categoryData);
    } catch (err) {
      setError(err.message || 'Unable to load products.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { fetchProducts(); }, []);

  const visibleProducts = useMemo(() => {
    let result = products.filter((product) =>
      product.title.toLowerCase().includes(search.toLowerCase())
    );
    if (category !== 'all') result = result.filter((product) => product.category === category);
    if (sort === 'low') result = [...result].sort((a, b) => a.price - b.price);
    if (sort === 'high') result = [...result].sort((a, b) => b.price - a.price);
    return result;
  }, [products, search, category, sort]);

  return (
    <section>
      <div className="hero">
        <div>
          <p className="eyebrow">THE EVERYDAY EDIT</p>
          <h1>Find things<br /><span>you’ll love.</span></h1>
          <p className="hero-copy">A little bit of everything, thoughtfully brought together.</p>
          <a href="#products" className="button button-dark">Explore collection</a>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="art-circle circle-one" />
          <div className="art-circle circle-two" />
          <div className="art-card"><span>GOOD</span><strong>FINDS</strong><small>FOR EVERY DAY</small></div>
          <span className="sparkle sparkle-one">✳</span><span className="sparkle sparkle-two">✦</span>
        </div>
      </div>

      <section id="products" className="catalog-section">
        <div className="section-heading">
          <div><p className="eyebrow">CURATED FOR YOU</p><h2>Shop all products</h2></div>
          <span className="results-count">{visibleProducts.length} products</span>
        </div>
        <div className="toolbar">
          <input
            className="search-input"
            type="search"
            placeholder="Search products..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            aria-label="Search products"
          />
          <select value={category} onChange={(event) => setCategory(event.target.value)} aria-label="Filter by category">
            <option value="all">All categories</option>
            {categories.map((item) => <option key={item} value={item}>{item}</option>)}
          </select>
          <select value={sort} onChange={(event) => setSort(event.target.value)} aria-label="Sort products">
            <option value="default">Sort: Featured</option>
            <option value="low">Price: Low to high</option>
            <option value="high">Price: High to low</option>
          </select>
        </div>

        {loading ? <Loader /> : error ? <ErrorMessage message={error} onRetry={fetchProducts} /> :
          visibleProducts.length ? (
            <div className="product-grid">
              {visibleProducts.map((product) => <ProductCard key={product.id} product={product} />)}
            </div>
          ) : <div className="empty-state"><h3>No products found</h3><p>Try another search or category.</p></div>
        }
      </section>
    </section>
  );
}