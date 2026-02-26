import React, { useContext, useMemo } from 'react';
import { ProductContext } from '../context/StoreContext';
import ProductCard from '../components/ProductCard';
import './Home.css';

const Home = () => {
  const { products } = useContext(ProductContext);

  const productsByCategory = useMemo(() => {
    const grouped = products.reduce((acc, product) => {
      const cat = product.category || 'Uncategorized';
      if (!acc[cat]) {
        acc[cat] = [];
      }
      acc[cat].push(product);
      return acc;
    }, {});

    const desiredOrder = ["mobiles", "laptops", "monitors", "accessories", "men's clothing", "women's clothing", "jewelery", "electronics"];

    // Convert to array and sort according to desired order
    return Object.entries(grouped)
      .sort(([catA], [catB]) => {
        let indexA = desiredOrder.indexOf(catA);
        let indexB = desiredOrder.indexOf(catB);
        if (indexA === -1) indexA = 999;
        if (indexB === -1) indexB = 999;
        return indexA - indexB;
      });
  }, [products]);

  return (
    <div className="home-page">
      <header className="hero-section">
        <div className="hero-content container">
          <h1 className="hero-title">Discover <span className="text-gradient">Premium</span> Gear</h1>
          <p className="hero-subtitle">Elevate your lifestyle with our curated selection of top-tier products.</p>
          <button className="btn btn-primary btn-lg hero-cta" onClick={() => {
            document.getElementById('products-section')?.scrollIntoView({ behavior: 'smooth' });
          }}>
            Shop Now
          </button>
        </div>
      </header>

      <main className="container products-section" id="products-section">
        {productsByCategory.length === 0 ? (
          <div className="empty-state">
            <p>No products available at the moment.</p>
          </div>
        ) : (
          <div className="home-categories">
            {productsByCategory.map(([category, catProducts]) => (
              <div key={category} className="home-category-section">
                <div className="section-header">
                  <h2>{category}</h2>
                  <div className="section-divider"></div>
                </div>
                {/* Horizontal Scrolling wrapper */}
                <div className="products-scrollable-wrapper">
                  <div className="products-scrollable">
                    {catProducts.map(product => (
                      <div key={product.id} className="scroll-item">
                        <ProductCard product={product} />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default Home;
