import React from 'react';
import './ProductCard.css';

function ProductCard({ image, name, rating, price, oldPrice }) {
  return (
    <div className="product-card text-center shadow-sm">
      <img src={image} alt={name} className="img-fluid mb-3 product-img" />
      <h6 className="fw-semibold">{name}</h6>
      
      <div className="rating mb-2">
        {'★'.repeat(Math.floor(rating))}{'☆'.repeat(5 - Math.floor(rating))}
        <span className="ms-1 text-muted small">({rating.toFixed(1)})</span>
      </div>

      <div className="price">
        <span className="fw-bold">${price}</span>
        {oldPrice && (
          <>
            <span className="text-muted text-decoration-line-through ms-2">${oldPrice}</span>
            <span className="badge bg-danger ms-2">-{Math.round(((oldPrice - price) / oldPrice) * 100)}%</span>
          </>
        )}
      </div>
    </div>
  );
}

export default ProductCard;
