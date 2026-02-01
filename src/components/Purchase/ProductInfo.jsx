import React from 'react';

const ProductInfo = ({ name, originalPrice, salePrice }) => {
  return (
    <div className="product-info">
      <h4>{name}</h4>
      <div className="product-price">
        <span className="original-price">{originalPrice}</span>
        <span className="sale-price">{salePrice}</span>
      </div>
    </div>
  );
};

export default ProductInfo;
