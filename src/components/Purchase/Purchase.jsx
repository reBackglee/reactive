import React from 'react';
import PurchaseHeader from './PurchaseHeader';
import ProductCard from './ProductCard';
import './Purchase.css';

const Purchase = () => {
  const productsData = [
    {
      name: 'Kettlebell / 5kg',
      image: 'https://images.unsplash.com/photo-1517963879433-6ad2b056d712?w=400',
      originalPrice: '89,99$',
      salePrice: '59,99$',
    },
    {
      name: 'Treadmill',
      image: 'https://images.unsplash.com/photo-1576678927484-cc907957088c?w=400',
      originalPrice: '899,99$',
      salePrice: '599,99$',
    },
    {
      name: 'Adjustable Dumbell',
      image: 'https://images.unsplash.com/photo-1638536532686-d610adfc8e5c?w=400',
      originalPrice: '89,99$',
      salePrice: '59,99$',
    },
    {
      name: 'Kettlebell / 3kg',
      image: 'https://images.unsplash.com/photo-1598289431512-b97b0917affc?w=400',
      originalPrice: '89,99$',
      salePrice: '59,99$',
    },
  ];

  return (
    <section className="purchase">
      <div className="purchase-container">
        <PurchaseHeader />
        <div className="products-grid">
          {productsData.map((product, index) => (
            <ProductCard key={index} {...product} delay={index * 0.1} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Purchase;
