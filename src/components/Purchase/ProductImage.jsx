import React from 'react';

const ProductImage = ({ image, name }) => {
  return (
    <div className="product-image">
      <img src={image} alt={name} />
      <span className="sale-badge">SALE</span>
    </div>
  );
};

export default ProductImage;
