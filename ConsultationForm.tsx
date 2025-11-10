import React, { useState } from 'react';

interface ConsultationFormData {
  name: string;
  email: string;
  consultationType: string;
  projectDescription: string;
  budget: string;
  timeline: string;
  preferredContact: string;
  message: string;
}

const ConsultationForm: React.FC = () => {
  const [formData, setFormData] = useState<ConsultationFormData>({
    name: '',
    email: '',
    consultationType: '',
    projectDescription: '',
    budget: '',
    timeline: '',
    preferredContact: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Thank you! I will contact you soon to discuss your project! 💕');
    console.log('Consultation Request:', formData);
    // Reset form
    setFormData({
      name: '',
      email: '',
      consultationType: '',
      projectDescription: '',
      budget: '',
      timeline: '',
      preferredContact: '',
      message: ''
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
        color: '#7d55c7',
        marginBottom: '10px',
        fontSize: 'clamp(1.5rem, 4vw, 2rem)'
      }}>
        💬 Design Consultation
      </h2>
      <p style={{
        fontSize: 'clamp(1rem, 2.5vw, 1.1rem)',
        marginBottom: '30px',
        color: '#666'
      }}>
        Let's chat about your perfect crochet piece! 💕
      </p>

      <form onSubmit={handleSubmit} style={{
        maxWidth: '600px',
        margin: '0 auto',
        textAlign: 'left',
        backgroundColor: 'white',
        padding: 'clamp(20px, 4vw, 30px)',
        borderRadius: '15px',
        boxShadow: '0 8px 25px rgba(0,0,0,0.1)'
      }}>
        <div style={{ marginBottom: '20px' }}>
          <label style={{
            display: 'block',
            marginBottom: '5px',
            fontWeight: 'bold',
            color: '#7d55c7'
          }}>
            Your Name:
          </label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            style={{
              width: '100%',
              padding: '12px',
              borderRadius: '8px',
              border: '2px solid #e6d6ff',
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
            color: '#7d55c7'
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
              borderRadius: '8px',
              border: '2px solid #e6d6ff',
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
            color: '#7d55c7'
          }}>
            Consultation Type:
          </label>
          <select
            name="consultationType"
            value={formData.consultationType}
            onChange={handleChange}
            required
            aria-label="Select consultation type"
            style={{
              width: '100%',
              padding: '12px',
              borderRadius: '8px',
              border: '2px solid #e6d6ff',
              fontSize: '16px',
              boxSizing: 'border-box'
            }}
          >
            <option value="">Select consultation type</option>
            <option value="design">Design Discussion</option>
            <option value="pricing">Pricing Inquiry</option>
            <option value="custom">Custom Project</option>
            <option value="general">General Questions</option>
            <option value="other">Other</option>
          </select>
        </div>

        <div style={{ marginBottom: '20px' }}>
          <label style={{
            display: 'block',
            marginBottom: '5px',
            fontWeight: 'bold',
            color: '#7d55c7'
          }}>
            Project Description:
          </label>
          <textarea
            name="projectDescription"
            value={formData.projectDescription}
            onChange={handleChange}
            rows={3}
            placeholder="Tell me about your crochet project idea..."
            style={{
              width: '100%',
              padding: '12px',
              borderRadius: '8px',
              border: '2px solid #e6d6ff',
              fontSize: '16px',
              resize: 'vertical',
              boxSizing: 'border-box'
            }}
          />
        </div>

        <div style={{ marginBottom: '20px' }}>
          <label style={{
            display: 'block',
            marginBottom: '5px',
            fontWeight: 'bold',
            color: '#7d55c7'
          }}>
            Budget Range:
          </label>
          <select
            name="budget"
            value={formData.budget}
            onChange={handleChange}
            aria-label="Select budget range"
            style={{
              width: '100%',
              padding: '12px',
              borderRadius: '8px',
              border: '2px solid #e6d6ff',
              fontSize: '16px',
              boxSizing: 'border-box'
            }}
          >
            <option value="">Select budget range</option>
            <option value="under-25">Under R25</option>
            <option value="25-50">R25 - R50</option>
            <option value="50-100">R50 - R100</option>
            <option value="100-200">R100 - R200</option>
            <option value="200-plus">R200+</option>
            <option value="not-sure">Not sure</option>
          </select>
        </div>

        <div style={{ marginBottom: '20px' }}>
          <label style={{
            display: 'block',
            marginBottom: '5px',
            fontWeight: 'bold',
            color: '#7d55c7'
          }}>
            Timeline:
          </label>
          <select
            name="timeline"
            value={formData.timeline}
            onChange={handleChange}
            aria-label="Select timeline"
            style={{
              width: '100%',
              padding: '12px',
              borderRadius: '8px',
              border: '2px solid #e6d6ff',
              fontSize: '16px',
              boxSizing: 'border-box'
            }}
          >
            <option value="">Select timeline</option>
            <option value="urgent">Urgent (within 1 week)</option>
            <option value="1-2 weeks">1-2 weeks</option>
            <option value="2-4 weeks">2-4 weeks</option>
            <option value="1-2 months">1-2 months</option>
            <option value="flexible">Flexible</option>
          </select>
        </div>

        <div style={{ marginBottom: '20px' }}>
          <label style={{
            display: 'block',
            marginBottom: '5px',
            fontWeight: 'bold',
            color: '#7d55c7'
          }}>
            Preferred Contact Method:
          </label>
          <div style={{
            display: 'flex',
            gap: 'clamp(10px, 3vw, 20px)',
            flexWrap: 'wrap'
          }}>
            <label style={{
              display: 'flex',
              alignItems: 'center',
              gap: '5px',
              cursor: 'pointer'
            }}>
              <input
                type="radio"
                name="preferredContact"
                value="email"
                checked={formData.preferredContact === 'email'}
                onChange={handleChange}
                aria-label="Email contact method"
              />
              Email
            </label>
            <label style={{
              display: 'flex',
              alignItems: 'center',
              gap: '5px',
              cursor: 'pointer'
            }}>
              <input
                type="radio"
                name="preferredContact"
                value="phone"
                checked={formData.preferredContact === 'phone'}
                onChange={handleChange}
                aria-label="Phone contact method"
              />
              Phone
            </label>
            <label style={{
              display: 'flex',
              alignItems: 'center',
              gap: '5px',
              cursor: 'pointer'
            }}>
              <input
                type="radio"
                name="preferredContact"
                value="whatsapp"
                checked={formData.preferredContact === 'whatsapp'}
                onChange={handleChange}
                aria-label="WhatsApp contact method"
              />
              WhatsApp
            </label>
          </div>
        </div>

        <div style={{ marginBottom: '25px' }}>
          <label style={{
            display: 'block',
            marginBottom: '5px',
            fontWeight: 'bold',
            color: '#7d55c7'
          }}>
            Additional Message:
          </label>
          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            rows={4}
            placeholder="Any additional details or questions..."
            style={{
              width: '100%',
              padding: '12px',
              borderRadius: '8px',
              border: '2px solid #e6d6ff',
              fontSize: '16px',
              resize: 'vertical',
              boxSizing: 'border-box'
            }}
          />
        </div>

        <button
          type="submit"
          style={{
            padding: '15px 40px',
            background: 'linear-gradient(45deg, #7d55c7, #9d6bff)',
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
            e.currentTarget.style.boxShadow = '0 5px 15px rgba(125, 85, 199, 0.4)';
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.boxShadow = 'none';
          }}
        >
          Request Consultation 💬
        </button>
      </form>
    </div>
  );
};

export default ConsultationForm;