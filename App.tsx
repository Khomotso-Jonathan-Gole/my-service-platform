// src/App.tsx
import React, { useState } from 'react';
import ProductShowcase from './components/ProductShowcase';
import OrderForm from './components/OrderForm';
import ConsultationForm from './components/ConsultationForm';
import './App.css';

interface CrochetProduct {
  id: number;
  name: string;
  description: string;
  price: string;
  imageUrl: string;
  category: string;
}

function App() {
  const [activeSection, setActiveSection] = useState('products');
  const [selectedProduct, setSelectedProduct] = useState<CrochetProduct | null>(null);

  const handleProductSelect = (product: CrochetProduct) => {
    setSelectedProduct(product);
    setActiveSection('orders'); // Switch to orders tab automatically
  };

  const renderSection = () => {
    switch (activeSection) {
      case 'products':
        return <ProductShowcase onProductSelect={handleProductSelect} />;
      case 'orders':
        return <OrderForm selectedProduct={selectedProduct} />;
      case 'consultation':
        return <ConsultationForm />;
      default:
        return <ProductShowcase onProductSelect={handleProductSelect} />;
    }
  };

  return (
    <div className="App">
      <header style={{
        padding: '15px 20px',
        textAlign: 'center',
        backgroundColor: 'rgba(255, 255, 255, 0.95)',
        backdropFilter: 'blur(10px)',
        position: 'sticky',
        top: 0,
        zIndex: 100,
        boxShadow: '0 2px 20px rgba(0,0,0,0.1)'
      }}>
        {/* Contact Info at Top Right */}
        <div style={{
          position: 'absolute',
          top: '10px',
          right: '20px',
          textAlign: 'right'
        }}>
          <div style={{
            backgroundColor: '#ff6b9d',
            color: 'white',
            padding: '8px 15px',
            borderRadius: '20px',
            fontSize: '14px',
            fontWeight: 'bold',
            boxShadow: '0 2px 10px rgba(255, 107, 157, 0.3)'
          }}>
            📞 Bohlale: 0761353961
          </div>
        </div>

        <h1 style={{
          color: '#ff6b9d',
          margin: 0,
          fontSize: 'clamp(1.5rem, 4vw, 2.2rem)',
          marginBottom: '10px',
          marginTop: '10px'
        }}>
          Bohlale Tungwane Crochet Magic
        </h1>

        <nav style={{
          display: 'flex',
          justifyContent: 'center',
          gap: 'clamp(8px, 2vw, 20px)',
          flexWrap: 'wrap'
        }}>
          <button
            onClick={() => setActiveSection('products')}
            className={`nav-button ${activeSection === 'products' ? 'active' : ''}`}
          >
            🧶 Products
          </button>
          <button
            onClick={() => setActiveSection('orders')}
            className={`nav-button ${activeSection === 'orders' ? 'active' : ''}`}
          >
            📝 Custom Orders
          </button>
          <button
            onClick={() => setActiveSection('consultation')}
            className={`nav-button ${activeSection === 'consultation' ? 'active' : ''}`}
          >
            💬 Consultation
          </button>
        </nav>
      </header>

      <main>
        {/* Dynamic Content Section - Reduced padding for less scrolling */}
        <div style={{
          minHeight: 'calc(100vh - 200px)',
          padding: '10px'
        }}>
          {renderSection()}
        </div>
      </main>

      {/* Footer */}
      <footer style={{
        backgroundColor: '#333',
        color: 'white',
        padding: '30px 20px',
        marginTop: 'auto'
      }}>
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '30px',
          textAlign: 'left'
        }}>
          {/* Author Info */}
          <div>
            <h4 style={{ color: '#ff6b9d', marginBottom: '15px' }}>Developer Information</h4>
            <p style={{ margin: '8px 0', fontSize: '14px' }}>
              <strong>Author:</strong> Khomotso Jonathan Gole
            </p>
            <p style={{ margin: '8px 0', fontSize: '14px' }}>
              <strong>Email:</strong> khomotsojonathan2@gmail.com
            </p>
            <p style={{ margin: '8px 0', fontSize: '14px' }}>
              <strong>Contact:</strong> 0783672051 / 0795686717
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 style={{ color: '#ff6b9d', marginBottom: '15px' }}>Connect</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <a
                href="https://github.com/Khomotso-Jonathan-Gole"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  color: 'white',
                  textDecoration: 'none',
                  fontSize: '14px',
                  transition: 'color 0.3s ease'
                }}
                onMouseOver={(e) => e.currentTarget.style.color = '#ff6b9d'}
                onMouseOut={(e) => e.currentTarget.style.color = 'white'}
              >
                🔗 GitHub: Khomotso-Jonathan-Gole
              </a>
              <a
                href="https://www.linkedin.com/in/khomotso-jonathan-gole"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  color: 'white',
                  textDecoration: 'none',
                  fontSize: '14px',
                  transition: 'color 0.3s ease'
                }}
                onMouseOver={(e) => e.currentTarget.style.color = '#ff6b9d'}
                onMouseOut={(e) => e.currentTarget.style.color = 'white'}
              >
                🔗 LinkedIn: khomotso-jonathan-gole
              </a>
            </div>
          </div>

          {/* Copyright */}
          <div>
            <h4 style={{ color: '#ff6b9d', marginBottom: '15px' }}>Legal</h4>
            <p style={{ margin: '8px 0', fontSize: '14px' }}>
              <strong>Copyright License:</strong> © 2025
            </p>
            <p style={{ margin: '8px 0', fontSize: '12px', color: '#ccc' }}>
              All rights reserved. This website and its content are protected by copyright law.
            </p>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div style={{
          borderTop: '1px solid #555',
          marginTop: '20px',
          paddingTop: '15px',
          textAlign: 'center'
        }}>
          <p style={{ margin: 0, fontSize: '12px', color: '#ccc' }}>
            © 2025 Bohlale Tungwane Crochet Magic. Developed by Khomotso Jonathan Gole.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;