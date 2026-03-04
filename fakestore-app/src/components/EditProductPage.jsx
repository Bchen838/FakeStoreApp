// Allows users to update an existing product (PUT request to FakeStoreAPI)
// Pre-fills the form with existing product data
// Submitting the form should update the product on the API
// Displays a success message after updating
// While FakeStoreAPI will respond as if the update succeeded, the changes will not persist if you refresh or fetch the data again. 

import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Container, Form, Button, Alert, Card, Spinner } from 'react-bootstrap';

function EditProductPage() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        title: '',
        price: '',
        description: '',
        category: ''
    });
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [message, setMessage] = useState(null);
    const [messageType, setMessageType] = useState(null);

    // Fetch existing product data
    useEffect(() => {
        fetch(`https://fakestoreapi.com/products/${id}`)
            .then(res => {
                if (!res.ok) {
                    throw new Error('Failed to load product');
                }
                return res.json();
            })
            .then(data => {
                setFormData({
                    title: data.title,
                    price: data.price.toString(),
                    description: data.description,
                    category: data.category
                });
                setLoading(false);
            })
            .catch(err => {
                setMessageType('danger');
                setMessage(`Error: ${err.message}`);
                setLoading(false);
            });
    }, [id]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        // Validate form
        if (!formData.title || !formData.price || !formData.description || !formData.category) {
            setMessageType('danger');
            setMessage('Please fill in all fields');
            return;
        }

        setSaving(true);
        setMessage(null);

        fetch(`https://fakestoreapi.com/products/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                title: formData.title,
                price: parseFloat(formData.price),
                description: formData.description,
                category: formData.category
            })
        })
            .then(res => {
                if (!res.ok) {
                    throw new Error('Failed to update product');
                }
                return res.json();
            })
            .then(() => {
                setMessageType('success');
                setMessage('Product updated successfully!');
                setTimeout(() => {
                    navigate(`/products/${id}`);
                }, 1500);
            })
            .catch(err => {
                setMessageType('danger');
                setMessage(`Error: ${err.message}`);
            })
            .finally(() => {
                setSaving(false);
            });
    };

    if (loading) {
        return (
            <Container className="mt-5 text-center">
                <Spinner animation="border" role="status">
                    <span className="visually-hidden">Loading...</span>
                </Spinner>
                <p className="mt-3">Loading product...</p>
            </Container>
        );
    }

    return (
        <Container className="mt-5 mb-5">
            <div style={{ maxWidth: '600px', margin: '0 auto' }}>
                <h1 className="mb-4">Edit Product</h1>

                {message && (
                    <Alert 
                        variant={messageType} 
                        dismissible 
                        onClose={() => setMessage(null)}
                    >
                        {message}
                    </Alert>
                )}

                <Card className="shadow">
                    <Card.Body>
                        <Form onSubmit={handleSubmit}>
                            <Form.Group className="mb-3">
                                <Form.Label>Product Title</Form.Label>
                                <Form.Control
                                    type="text"
                                    name="title"
                                    value={formData.title}
                                    onChange={handleChange}
                                    placeholder="Enter product title"
                                />
                            </Form.Group>

                            <Form.Group className="mb-3">
                                <Form.Label>Price</Form.Label>
                                <Form.Control
                                    type="number"
                                    name="price"
                                    step="0.01"
                                    value={formData.price}
                                    onChange={handleChange}
                                    placeholder="Enter price"
                                />
                            </Form.Group>

                            <Form.Group className="mb-3">
                                <Form.Label>Description</Form.Label>
                                <Form.Control
                                    as="textarea"
                                    rows={4}
                                    name="description"
                                    value={formData.description}
                                    onChange={handleChange}
                                    placeholder="Enter product description"
                                />
                            </Form.Group>

                            <Form.Group className="mb-4">
                                <Form.Label>Category</Form.Label>
                                <Form.Select
                                    name="category"
                                    value={formData.category}
                                    onChange={handleChange}
                                >
                                    <option value="">Select a category</option>
                                    <option value="electronics">Electronics</option>
                                    <option value="jewelery">Jewelry</option>
                                    <option value="men's clothing">Men's Clothing</option>
                                    <option value="women's clothing">Women's Clothing</option>
                                    <option value="books">Books</option>
                                </Form.Select>
                            </Form.Group>

                            <div className="d-grid gap-2">
                                <Button 
                                    variant="primary" 
                                    type="submit" 
                                    disabled={saving}
                                >
                                    {saving ? 'Updating...' : 'Update Product'}
                                </Button>
                                <Button 
                                    variant="secondary" 
                                    onClick={() => navigate(`/products/${id}`)}
                                >
                                    Cancel
                                </Button>
                            </div>
                        </Form>
                    </Card.Body>
                </Card>
            </div>
        </Container>
    );
}

export default EditProductPage;