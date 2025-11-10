// src/components/ProductShowcase.tsx
import React from 'react';

interface CrochetProduct {
  id: number;
  name: string;
  description: string;
  price: string;
  imageUrl: string;
  category: string;
}

interface ProductShowcaseProps {
  onProductSelect: (product: CrochetProduct) => void;
}

const ProductShowcase: React.FC<ProductShowcaseProps> = ({ onProductSelect }) => {
  const products: CrochetProduct[] = [
    {
      id: 1,
      name: "MAT",
      description: "Colorful doily mat with traditional crochet designs, adding vintage elegance to your furniture and home decor. Made with quality cotton yarn",
      price: "R20",
      imageUrl: "/images/2.PNG",
      category: "Home Decor"
    },
    {
      id: 2,
      name: "HAT",
      description: "Fashionable sun hat with wide brim, offering both style and sun protection. Lightweight and perfect for summer outings or beach days",
      price: "R150",
      imageUrl: "/images/IMG-20251108-WA0007.jpg",
      category: "Accessories"
    },
    {
      id: 3,
      name: "RIBBON",
      description: "Decorative crochet ribbon with delicate edges, perfect for gift wrapping, hair accessories, or adding a special touch to your crafts. Available in various colors",
      price: "R20",
      imageUrl: "/images/Screenshot_20251109_191339_com.whatsapp_edit_272965718255558.jpg",
      category: "Accessories"
    },
    {
      id: 4,
      name: "HAT",
      description: "Fashionable sun hat with wide brim, offering both style and sun protection. Lightweight and perfect for summer outings or beach days",
      price: "R150",
      imageUrl: "/images/IMG-20251109-WA0036.jpg",
      category: "Accessories"
    },
    {
      id: 5,
      name: "RIBBON",
      description: "Decorative crochet ribbon with delicate edges, perfect for gift wrapping, hair accessories, or adding a special touch to your crafts. Available in various colors",
      price: "R20",
      imageUrl: "/images/Screenshot_20251109_155815_com.zhiliaoapp.musically_edit_272988234789664.jpg",
      category: "Accessories"
    }
  ];

  const handleOrderClick = (product: CrochetProduct) => {
    // Show confirmation message using window.confirm
    const userConfirmed = window.confirm(`🎉 Great choice! You've selected: ${product.name}\n\nPrice: ${product.price}\n\nClick OK to automatically fill the order form with this item!`);

    if (userConfirmed) {
      onProductSelect(product);
    }
  };

  return (
    <div style={{
      padding: 'clamp(20px, 5vw, 40px)',
      maxWidth: '1200px',
      margin: '0 auto',
      textAlign: 'center'
    }}>
      <h2 style={{
        color: '#ff6b9d',
        marginBottom: '30px',
        fontSize: 'clamp(1.5rem, 4vw, 2rem)'
      }}>
        My Crochet Creations
      </h2>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: 'clamp(15px, 3vw, 30px)',
        justifyContent: 'center'
      }}>
        {products.map(product => (
          <div key={product.id} className="product-card" style={{
            padding: '20px',
            background: 'rgba(255, 255, 255, 0.95)',
            borderRadius: '15px',
            boxShadow: '0 8px 25px rgba(0, 0, 0, 0.1)',
            transition: 'transform 0.3s ease, box-shadow 0.3s ease'
          }}>
            <div style={{
              height: '250px',
              backgroundColor: '#f9f7f7',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: '15px',
              borderRadius: '10px',
              overflow: 'hidden'
            }}>
              <img
                src={product.imageUrl}
                alt={product.name}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  transition: 'transform 0.3s ease'
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.transform = 'scale(1.05)';
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.transform = 'scale(1)';
                }}
              />
            </div>
            <h3 style={{ color: '#ff6b9d', marginBottom: '10px', fontSize: '1.2rem' }}>
              {product.name}
            </h3>
            <p style={{ color: '#666', marginBottom: '10px', fontSize: '0.9rem' }}>
              {product.description}
            </p>
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '15px'
            }}>
              <p style={{ color: '#ff6b9d', fontWeight: 'bold', fontSize: '1.1rem' }}>
                {product.price}
              </p>
              <span style={{
                backgroundColor: '#f0f0f0',
                padding: '4px 8px',
                borderRadius: '12px',
                fontSize: '0.8rem',
                color: '#666'
              }}>
                {product.category}
              </span>
            </div>
            <button
              onClick={() => handleOrderClick(product)}
              style={{
                padding: '12px 24px',
                background: 'linear-gradient(45deg, #ff6b9d, #ff8eb4)',
                color: 'white',
                border: 'none',
                borderRadius: '25px',
                cursor: 'pointer',
                fontWeight: 'bold',
                width: '100%',
                transition: 'all 0.3s ease'
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = '0 5px 15px rgba(255, 107, 157, 0.4)';
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              Order This
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductShowcase;