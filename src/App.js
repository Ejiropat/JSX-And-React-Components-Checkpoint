import React from 'react';
import { Container, Card, Button, Badge } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';

// Import components
import Name from './components/Name';
import Price from './components/Price';
import Description from './components/Description';
import Image from './components/Image';

// Add your first name here
const firstName = "Ejiro";

function App() {
  return (
    <Container className="my-5">
      <div className="text-center mb-4">
        <h1 style={{ 
          color: '#2c3e50',
          fontWeight: 'bold',
          textShadow: '2px 2px 4px rgba(0,0,0,0.1)'
        }}>
          🎧 Premium Audio Store
        </h1>
        <p className="text-muted">Discover Amazing Sound Quality</p>
      </div>

      <Card className="product-card shadow-lg" style={{ 
        maxWidth: '600px', 
        margin: '0 auto',
        borderRadius: '20px',
        border: 'none',
        overflow: 'hidden'
      }}>
        <Card.Body style={{ padding: '2rem' }}>
          {/* Product Badge */}
          <div className="text-end mb-3">
            <Badge bg="success" style={{ fontSize: '0.8rem' }}>
              🔥 Best Seller
            </Badge>
          </div>

          {/* Product Image */}
          <Image />

          {/* Product Name */}
          <Name />

          {/* Product Price */}
          <Price />

          {/* Product Description */}
          <Description />

          {/* Action Buttons */}
          <div className="d-grid gap-2 d-md-flex justify-content-md-end">
            <Button 
              variant="outline-primary" 
              size="lg"
              style={{
                borderRadius: '25px',
                padding: '0.5rem 2rem',
                fontWeight: 'bold'
              }}
            >
              ♡ Wishlist
            </Button>
            <Button 
              variant="primary" 
              size="lg"
              style={{
                borderRadius: '25px',
                padding: '0.5rem 2rem',
                fontWeight: 'bold',
                background: 'linear-gradient(45deg, #3498db, #2980b9)',
                border: 'none'
              }}
            >
              🛒 Add to Cart
            </Button>
          </div>
        </Card.Body>
      </Card>

      {/* Personalized Greeting Section */}
      <div className="text-center mt-5" style={{ padding: '2rem' }}>
        {firstName ? (
          <div>
            <h2 style={{ 
              color: '#27ae60',
              fontWeight: 'bold',
              marginBottom: '1rem'
            }}>
              👋 Hello, {firstName}!
            </h2>
            <img 
              src="data:image/jpeg;base64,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"
              alt="Welcome"
              style={{
                width: '150px',
                height: '150px',
                borderRadius: '50%',
                objectFit: 'cover',
                border: '4px solid #27ae60',
                boxShadow: '0 4px 15px rgba(39, 174, 96, 0.3)'
              }}
            />
            <p className="mt-3 text-muted">
              Thanks for visiting our store, {firstName}! 🎉
            </p>
          </div>
        ) : (
          <div>
            <h2 style={{ 
              color: '#e67e22',
              fontWeight: 'bold'
            }}>
              👋 Hello, there!
            </h2>
            <p className="text-muted">
              Welcome to our premium audio store! 🎵
            </p>
          </div>
        )}
      </div>

      {/* Additional Features */}
      <div className="mt-4 text-center">
        <div className="row">
          <div className="col-md-4 mb-3">
            <div className="feature-item p-3" style={{
              background: '#f8f9fa',
              borderRadius: '10px',
              border: '2px solid #e9ecef'
            }}>
              <h5>🚚 Free Shipping</h5>
              <small className="text-muted">On orders over $50</small>
            </div>
          </div>
          <div className="col-md-4 mb-3">
            <div className="feature-item p-3" style={{
              background: '#f8f9fa',
              borderRadius: '10px',
              border: '2px solid #e9ecef'
            }}>
              <h5>🔒 2-Year Warranty</h5>
              <small className="text-muted">Full coverage</small>
            </div>
          </div>
          <div className="col-md-4 mb-3">
            <div className="feature-item p-3" style={{
              background: '#f8f9fa',
              borderRadius: '10px',
              border: '2px solid #e9ecef'
            }}>
              <h5>↩️ Easy Returns</h5>
              <small className="text-muted">30-day guarantee</small>
            </div>
          </div>
        </div>
      </div>
    </Container>
  );
}

export default App;