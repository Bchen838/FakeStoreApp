// A form to create a new product using FakeStoreAPI (POST request)
// Form should include fields for product title, price, description, and category. 
// Submitting the form should send data to FakeStoreAPI
// Should display a comfirmation message when the product is "created"
// FakeStoreAPI will return a successful response to the POST request allowing you to test how your app ahdnles product creation. However, the new product will not actually be saved or appear in the product list on future API calls.
// Should use REACT Bootstrap form components

import { useState } from 'react';
import { Container, Form, Button, Alert, Card } from 'react-bootstrap';

function AddProductPage() {
    const [formData, setFormData] = useState({
        title: '',
        price: '',
        description: '',
        category: ''
    });
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState(null);
    const [messageType, setMessageType] = useState(null);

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

        setLoading(true);
        setMessage(null);

        fetch('https://fakestoreapi.com/products', {
            method: 'POST',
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
                    throw new Error('Failed to create product');
                }
                return res.json();
            })
            .then(data => {
                setMessageType('success');
                setMessage(`Product created successfully! Product ID: ${data.id}`);
                // Reset form
                setFormData({
                    title: '',
                    price: '',
                    description: '',
                    category: ''
                });
            })
            .catch(err => {
                setMessageType('danger');
                setMessage(`Error: ${err.message}`);
            })
            .finally(() => {
                setLoading(false);
            });
    };

    return (
        <Container className="mt-5 mb-5">
            <div style={{ maxWidth: '600px', margin: '0 auto' }}>
                <h1 className="mb-4">Add New Product</h1>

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

                            <Button 
                                variant="primary" 
                                type="submit" 
                                className="w-100"
                                disabled={loading}
                            >
                                {loading ? 'Creating Product...' : 'Add Product'}
                            </Button>
                        </Form>
                    </Card.Body>
                </Card>
            </div>
        </Container>
    );
}

export default AddProductPage;