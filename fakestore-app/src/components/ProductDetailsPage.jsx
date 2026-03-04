// Displays detailed information for a single product
// Uses useParams() to extract the product ID from the URL
// Fetches product details from the API and displays the product image, title, description, price, and category
// Includes a button to add the product to the cart (functionality is optional)
// Button to delete the product (removes it from the API)
// Handles loading states and error messages 
// FakeStoreAPI will return a success message when a product is deleted, but the product will not actually be removed from the API since it's a mock API. 

import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Container, Row, Col, Card, Button, Alert, Spinner, Modal } from 'react-bootstrap';

function ProductDetailsPage() {
    const { id } = useParams();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [deleting, setDeleting] = useState(false);
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const navigate = useNavigate();

    const handleShowDeleteModal = () => {
        setShowDeleteModal(true);
    };

    const handleCloseDeleteModal = () => {
        setShowDeleteModal(false);
    };

    const handleConfirmDelete = () => {
        setShowDeleteModal(false);
        setDeleting(true);
        fetch(`https://fakestoreapi.com/products/${id}`, {
            method: 'DELETE'
        })
            .then(res => {
                if (!res.ok) {
                    throw new Error('Failed to delete product');
                }
                return res.json();
            })
            .then(() => {
                // fake store returns the deleted product object
                navigate('/products');
            })
            .catch(err => {
                setError(err.message);
                setDeleting(false);
            });
    };

    useEffect(() => {
        fetch(`https://fakestoreapi.com/products/${id}`)
            .then(response => {
                if (!response.ok) {
                    throw new Error('Network response was not ok');
                }
                return response.json();
            })
            .then(data => {
                setProduct(data);
                setLoading(false);
            })
            .catch(error => {
                setError(error.message);
                setLoading(false);
            });
    }, [id]);

    if (loading) {
        return <Container className="mt-5"><p>Loading product details...</p></Container>;
    }

    if (error) {
        return (
            <Container className="mt-5">
                <Alert variant="danger">Error: {error}</Alert>
            </Container>
        );
    }

    return (
        <Container className="mt-5">
            <Row>
                <Col md={6}>
                    <Card>
                        <Card.Img variant="top" src={product.image} style={{ height: '400px', objectFit: 'contain' }} />
                    </Card>
                </Col>
                <Col md={6}>
                    <h2>{product.title}</h2>
                    <p className="text-muted">{product.category}</p>
                    <h4 className="text-primary">${product.price.toFixed(2)}</h4>
                    <p>{product.description}</p>
                    <Button variant="success" className="me-2">Add to Cart</Button>
                    <Button 
                        variant="warning" 
                        onClick={() => navigate(`/products/${id}/edit`)}
                        className="me-2"
                    >
                        Edit Product
                    </Button>
                    <Button 
                        variant="danger" 
                        onClick={handleShowDeleteModal} 
                        disabled={deleting}
                    >
                        {deleting ? (
                            <>
                                <Spinner
                                    as="span"
                                    animation="border"
                                    size="sm"
                                    role="status"
                                    aria-hidden="true"
                                /> Deleting...
                            </>
                        ) : (
                            'Delete Product'
                        )}
                    </Button>

                    <Modal show={showDeleteModal} onHide={handleCloseDeleteModal} centered>
                        <Modal.Header closeButton>
                            <Modal.Title>Confirm Deletion</Modal.Title>
                        </Modal.Header>
                        <Modal.Body>
                            Are you sure you want to delete this product? This action cannot be undone.
                        </Modal.Body>
                        <Modal.Footer>
                            <Button variant="secondary" onClick={handleCloseDeleteModal}>
                                Cancel
                            </Button>
                            <Button variant="danger" onClick={handleConfirmDelete}>
                                Delete
                            </Button>
                        </Modal.Footer>
                    </Modal>
                </Col>
            </Row>
        </Container>
    );
}

export default ProductDetailsPage;