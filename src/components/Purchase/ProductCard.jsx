import React from 'react';
import ProductImage from './ProductImage';
import ProductInfo from './ProductInfo';
import ProductButton from './ProductButton';

const ProductCard = ({ name, image, originalPrice, salePrice, delay }) => {
  return (
    <div className="product-card" style={{ animationDelay: `${delay}s` }}>
      <ProductImage image={image} name={name} />
      <div className="product-content">
        <ProductInfo name={name} originalPrice={originalPrice} salePrice={salePrice} />
        <ProductButton />
      </div>
    </div>
  );
};

export default ProductCard;
