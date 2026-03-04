// Fetches and displays a list of products from the Fake Store API
// products should be displayed in a visually structured layout showing an image, title, price, and button to view detauls (navigates to Product Details Page)
// Uses React Router for navigation and React Bootstrap for styling

import { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';

function ProductListingPage() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetch('https://fakestoreapi.com/products')
            .then(response => {
                if (!response.ok) {
                    throw new Error('Network response was not ok');
                }
                return response.json();
            })
            .then(data => {
                setProducts(data);
                setLoading(false);
            })
            .catch(error => {
                setError(error.message);
                setLoading(false);
            });
    }, []);

    if (loading) {
        return <Container className="mt-5"><p>Loading products...</p></Container>;
    }

    if (error) {
        return <Container className="mt-5"><p>Error: {error}</p></Container>;
    }

    return (
        <Container className="mt-5">
            <h2 className="mb-4">Product Listing</h2>
            <Row>
                {products.map(product => (
                    <Col key={product.id} md={4} className="mb-4">
                        <Card className="h-100">
                            <Card.Img variant="top" src={product.image} style={{ height: '200px', objectFit: 'contain' }} />
                            <Card.Body className="d-flex flex-column">
                                <Card.Title>{product.title}</Card.Title>
                                <Card.Text className="mt-auto">${product.price.toFixed(2)}</Card.Text>
                                <Link to={`/products/${product.id}`}>
                                    <Button variant="primary" className="w-100">View Details</Button>
                                </Link>
                            </Card.Body>
                        </Card>
                    </Col>
                ))}
            </Row>
        </Container>
    );
}

export default ProductListingPage;