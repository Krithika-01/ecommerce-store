import React from 'react';
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import Loader from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';

export default function ProductDetails() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    async function loadProduct() {
      setLoading(true);
      setError('');
      try {
        const response = await fetch(`https://fakestoreapi.com/products/${id}`);
        if (!response.ok) throw new Error('Product could not be found.');
        const data = await response.json();
        if (active) setProduct(data);
      } catch (err) {
        if (active) setError(err.message);
      } finally {
        if (active) setLoading(false);
      }
    }
    loadProduct();
    return () => { active = false; };
  }, [id]);

  if (loading) return <Loader />;
  if (error || !product) return <ErrorMessage message={error || 'Product not found.'} />;

  return (
    <section className="details-page">
      <Link to="/" className="back-link">← Back to shop</Link>
      <div className="details-layout">
        <div className="details-image"><img src={product.image} alt={product.title} /></div>
        <div className="details-copy">
          <p className="eyebrow">{product.category}</p>
          <h1>{product.title}</h1>
          <div className="details-rating">★ {product.rating?.rate} <span>({product.rating?.count} reviews)</span></div>
          <p className="details-price">${product.price.toFixed(2)}</p>
          <p className="details-description">{product.description}</p>
          <button className="button button-dark" onClick={() => addToCart(product)}>Add to cart</button>
        </div>
      </div>
    </section>
  );
}