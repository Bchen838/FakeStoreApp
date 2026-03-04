// src/components/HomePage.jsx

// Displays a welcome message and introduction to the store 
// Contains a button to navigate to the product listing page
// Styled using React Bootstrap

import { Container, Row, Col, Button, Card } from 'react-bootstrap';
import { Link } from 'react-router-dom';

function HomePage() {
    return (
        <Container className="mt-5">
            <Row className="align-items-center">
                <Col md={6} className="mb-4">
                    <h1 className="display-4 fw-bold mb-4">Welcome to Brian's Fake Store</h1>
                    <p className="lead text-muted mb-4">
                        Discover a wide range of quality products at unbeatable prices. 
                        Browse through our collection of electronics, clothing, jewelry, 
                        books, and more.
                    </p>
                    <p className="mb-4">
                        With a user-friendly shopping experience and secure checkout, 
                        Fake Store is your one-stop destination for all your shopping needs.
                    </p>
                    <Link to="/products">
                        <Button 
                            variant="primary" 
                            size="lg"
                            className="px-4"
                        >
                            Explore Products
                        </Button>
                    </Link>
                </Col>
                <Col md={6} className="mb-4">
                    <Card className="border-0 shadow-lg bg-light">
                        <Card.Body className="p-5 text-center">
                            <i className="bi bi-shopping-bag" style={{ fontSize: '4rem', color: '#0d6efd' }}></i>
                            <h3 className="mt-3 mb-3">Start Shopping</h3>
                            <p className="text-muted mb-0">
                                Browse our extensive catalog of products and find exactly what you're looking for.
                            </p>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>

            <div className="my-4 py-4"></div>

            <Row className="mt-5 pt-5">
                <Col md={4} className="text-center mb-4">
                    <div className="feature-box">
                        <h5>Fast Delivery</h5>
                        <p className="text-muted">Quick and reliable shipping to your doorstep</p>
                    </div>
                </Col>
                <Col md={4} className="text-center mb-4">
                    <div className="feature-box">
                        <h5>Secure Payment</h5>
                        <p className="text-muted">Your transactions are safe and secure</p>
                    </div>
                </Col>
                <Col md={4} className="text-center mb-4">
                    <div className="feature-box">
                        <h5>Customer Support</h5>
                        <p className="text-muted">24/7 support for all your questions</p>
                    </div>
                </Col>
            </Row>
        </Container>
    );
}

export default HomePage;
