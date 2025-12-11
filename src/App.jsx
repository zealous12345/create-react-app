import { Container, Row, Col } from 'react-bootstrap';
import Name from './Name.jsx';
import Price from './Price.jsx';
import Description from './Description.jsx';
import Image from './Image.jsx';
import './App.css';

const firstName = "Sarah";

const products = [
  {
    id: 1,
    name: "Premium Wireless Headphones",
    price: "$129.99",
    description: "Crystal-clear audio with noise-cancellation",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop"
  },
  {
    id: 2,
    name: "Smart Watch Pro",
    price: "$199.99",
    description: "Track fitness and stay connected on the go",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&h=500&fit=crop"
  },
  {
    id: 3,
    name: "Portable Charger",
    price: "$49.99",
    description: "20000mAh fast-charging power bank",
    image: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=500&h=500&fit=crop"
  },
  {
    id: 4,
    name: "USB-C Cable",
    price: "$19.99",
    description: "Durable 2-meter fast-charging cable",
    image: "https://images.unsplash.com/photo-1625948515291-69613efd103f?w=500&h=500&fit=crop"
  }
];

export default function App() {
  const greeting = firstName ? `Hello, ${firstName}!` : "Hello, there!";
  const showImage = firstName ? true : false;

  return (
    <div className="app-wrapper">
      <header className="app-header">
        <div className="header-content">
          <h1 className="header-title">Our Products</h1>
          <p className="header-subtitle">Discover our amazing collection of tech gadgets</p>
        </div>
      </header>

      <Container className="app-container">
        <Row className="products-grid">
          {products.map((prod) => (
            <Col lg={3} md={6} sm={12} key={prod.id} className="product-col">
              <div className="product-card-wrapper">
                <div className="product-image-container">
                  <img src={prod.image} alt={prod.name} className="product-img" />
                </div>
                <div className="card-content">
                  <h3 className="product-title">{prod.name}</h3>
                  <p className="product-price-tag">{prod.price}</p>
                  <p className="product-desc">{prod.description}</p>
                </div>
              </div>
            </Col>
          ))}
        </Row>

        <Row className="greeting-row">
          <Col md={12} className="text-center greeting-section">
            <h2 className="greeting-text">{greeting}</h2>
            {showImage && (
              <div className="user-image-container">
                <img
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=faces"
                  alt="User Avatar"
                  className="user-avatar"
                />
              </div>
            )}
          </Col>
        </Row>
      </Container>
    </div>
  );
}
