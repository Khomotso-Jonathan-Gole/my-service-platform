// src/components/OrderForm.tsx
import React, { useState, useEffect } from 'react';

interface CrochetProduct {
  id: number;
  name: string;
  description: string;
  price: string;
  imageUrl: string;
  category: string;
}

interface OrderFormData {
  customerName: string;
  email: string;
  phone: string;
  itemType: string;
  size: string;
  colors: string;
  specialRequests: string;
  deadline: string;
}

interface OrderFormProps {
  selectedProduct?: CrochetProduct | null;
}

const OrderForm: React.FC<OrderFormProps> = ({ selectedProduct }) => {
  const [formData, setFormData] = useState<OrderFormData>({
    customerName: '',
    email: '',
    phone: '',
    itemType: '',
    size: '',
    colors: '',
    specialRequests: '',
    deadline: ''
  });

  // Auto-fill form when a product is selected
  useEffect(() => {
    if (selectedProduct) {
      setFormData(prev => ({
        ...prev,
        itemType: selectedProduct.name.toLowerCase(),
        specialRequests: `I would like to order: ${selectedProduct.name} - ${selectedProduct.description}`
      }));
    }
  }, [selectedProduct]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Order submitted! We will contact you soon. 🧶');
    console.log('Order Details:', formData);
    // Reset form
    setFormData({
      customerName: '',
      email: '',
      phone: '',
      itemType: '',
      size: '',
      colors: '',
      specialRequests: '',
      deadline: ''
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div style={{
      padding: 'clamp(20px, 5vw, 40px)',
      maxWidth: '800px',
      margin: '0 auto',
      textAlign: 'center'
    }}>
      <h2 style={{
        color: '#ff6b9d',
        marginBottom: '10px',
        fontSize: 'clamp(1.5rem, 4vw, 2rem)'
      }}>
        Custom Crochet Order
      </h2>
      <p style={{
        marginBottom: '30px',
        fontSize: 'clamp(1rem, 2.5vw, 1.1rem)'
      }}>
        Tell me about your dream crochet piece! 🎀
      </p>

      {/* Show selected product info */}
      {selectedProduct && (
        <div style={{
          backgroundColor: '#e6f7ff',
          padding: '15px',
          borderRadius: '10px',
          marginBottom: '20px',
          border: '2px solid #91d5ff'
        }}>
          <h4 style={{ color: '#1890ff', margin: '0 0 10px 0' }}>
            🎯 Pre-selected Item
          </h4>
          <p style={{ margin: '5px 0', fontWeight: 'bold' }}>
            {selectedProduct.name} - {selectedProduct.price}
          </p>
          <p style={{ margin: '5px 0', fontSize: '0.9rem' }}>
            {selectedProduct.description}
          </p>
        </div>
      )}

      <form onSubmit={handleSubmit} style={{
        maxWidth: '600px',
        margin: '0 auto',
        textAlign: 'left',
        background: 'rgba(255, 255, 255, 0.95)',
        padding: 'clamp(20px, 4vw, 30px)',
        borderRadius: '15px',
        boxShadow: '0 8px 25px rgba(0,0,0,0.1)'
      }}>
        <div style={{ marginBottom: '20px' }}>
          <label style={{
            display: 'block',
            marginBottom: '5px',
            fontWeight: 'bold',
            color: '#ff6b9d'
          }}>
            Your Name:
          </label>
          <input
            type="text"
            name="customerName"
            value={formData.customerName}
            onChange={handleChange}
            required
            style={{
              width: '100%',
              padding: '12px',
              marginTop: '5px',
              borderRadius: '8px',
              border: '2px solid #ffd6e7',
              fontSize: '16px',
              boxSizing: 'border-box'
            }}
          />
        </div>

        <div style={{ marginBottom: '20px' }}>
          <label style={{
            display: 'block',
            marginBottom: '5px',
            fontWeight: 'bold',
            color: '#ff6b9d'
          }}>
            Email:
          </label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            style={{
              width: '100%',
              padding: '12px',
              marginTop: '5px',
              borderRadius: '8px',
              border: '2px solid #ffd6e7',
              fontSize: '16px',
              boxSizing: 'border-box'
            }}
          />
        </div>

        <div style={{ marginBottom: '20px' }}>
          <label style={{
            display: 'block',
            marginBottom: '5px',
            fontWeight: 'bold',
            color: '#ff6b9d'
          }}>
            Phone:
          </label>
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            style={{
              width: '100%',
              padding: '12px',
              marginTop: '5px',
              borderRadius: '8px',
              border: '2px solid #ffd6e7',
              fontSize: '16px',
              boxSizing: 'border-box'
            }}
          />
        </div>

        <div style={{ marginBottom: '20px' }}>
          <label style={{
            display: 'block',
            marginBottom: '5px',
            fontWeight: 'bold',
            color: '#ff6b9d'
          }}>
            What would you like me to crochet?
          </label>
          <select
            name="itemType"
            value={formData.itemType}
            onChange={handleChange}
            required
            style={{
              width: '100%',
              padding: '12px',
              marginTop: '5px',
              borderRadius: '8px',
              border: '2px solid #ffd6e7',
              fontSize: '16px',
              boxSizing: 'border-box'
            }}
          >
            <option value="">Select an item</option>
            <option value="mat">MAT</option>
            <option value="hat">HAT</option>
            <option value="ribbon">RIBBON</option>
            <option value="blanket">Blanket</option>
            <option value="amigurumi">Amigurumi (Stuffed Animal)</option>
            <option value="scarf">Scarf</option>
            <option value="bag">Bag</option>
            <option value="clothing">Clothing</option>
            <option value="other">Other</option>
          </select>
        </div>

        <div style={{ marginBottom: '20px' }}>
          <label style={{
            display: 'block',
            marginBottom: '5px',
            fontWeight: 'bold',
            color: '#ff6b9d'
          }}>
            Size:
          </label>
          <input
            type="text"
            name="size"
            value={formData.size}
            onChange={handleChange}
            placeholder="e.g., Small, Medium, Large, Baby size..."
            style={{
              width: '100%',
              padding: '12px',
              marginTop: '5px',
              borderRadius: '8px',
              border: '2px solid #ffd6e7',
              fontSize: '16px',
              boxSizing: 'border-box'
            }}
          />
        </div>

        <div style={{ marginBottom: '20px' }}>
          <label style={{
            display: 'block',
            marginBottom: '5px',
            fontWeight: 'bold',
            color: '#ff6b9d'
          }}>
            Preferred Colors:
          </label>
          <input
            type="text"
            name="colors"
            value={formData.colors}
            onChange={handleChange}
            placeholder="e.g., Pink and white, Rainbow, Pastels..."
            style={{
              width: '100%',
              padding: '12px',
              marginTop: '5px',
              borderRadius: '8px',
              border: '2px solid #ffd6e7',
              fontSize: '16px',
              boxSizing: 'border-box'
            }}
          />
        </div>

        <div style={{ marginBottom: '20px' }}>
          <label style={{
            display: 'block',
            marginBottom: '5px',
            fontWeight: 'bold',
            color: '#ff6b9d'
          }}>
            Special Requests/Details:
          </label>
          <textarea
            name="specialRequests"
            value={formData.specialRequests}
            onChange={handleChange}
            rows={4}
            placeholder="Any specific design ideas, patterns, or details..."
            style={{
              width: '100%',
              padding: '12px',
              marginTop: '5px',
              borderRadius: '8px',
              border: '2px solid #ffd6e7',
              fontSize: '16px',
              boxSizing: 'border-box',
              resize: 'vertical'
            }}
          />
        </div>

        <div style={{ marginBottom: '25px' }}>
          <label style={{
            display: 'block',
            marginBottom: '5px',
            fontWeight: 'bold',
            color: '#ff6b9d'
          }}>
            Desired Completion Date:
          </label>
          <input
            type="date"
            name="deadline"
            value={formData.deadline}
            onChange={handleChange}
            style={{
              width: '100%',
              padding: '12px',
              marginTop: '5px',
              borderRadius: '8px',
              border: '2px solid #ffd6e7',
              fontSize: '16px',
              boxSizing: 'border-box'
            }}
          />
        </div>

        <button
          type="submit"
          style={{
            padding: '15px 40px',
            background: 'linear-gradient(45deg, #ff6b9d, #ff8eb4)',
            color: 'white',
            border: 'none',
            borderRadius: '25px',
            cursor: 'pointer',
            fontWeight: 'bold',
            fontSize: '16px',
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
          Submit Order Request 🧶
        </button>
      </form>
    </div>
  );
};

export default OrderForm;