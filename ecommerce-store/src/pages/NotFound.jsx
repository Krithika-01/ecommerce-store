import React from 'react';
import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <section className="not-found">
      <p className="eyebrow">404 ERROR</p>
      <h1>Oops! Page not found.</h1>
      <p>The page you are looking for does not exist.</p>
      <Link to="/" className="button button-dark">Back to home</Link>
    </section>
  );
}