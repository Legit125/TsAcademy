//import express from 'express';
const express = require('express');
const app = express();

// Middleware to parse JSON bodies
app.use(express.json());

//Define your port here
const PORT = process.env.PORT || 3000;

//Defne your Data here, Sample data for demonstration purposes
const products = [];

//define the products id
let productId = 0;

// Create a product, Sample route to get all products
app.post('/api/products', (req, res) => {
    const { name, price, description, size, color, quantity, productRating, productReviews, createdAt, updatedAt, expiredAt } = req.body;
    if (!name || !price || !description || !size || !color || !quantity || !productRating || !productReviews || !createdAt || !updatedAt || !expiredAt) {
        return res.status(400).json({ error: 'Please provide all required fields' });
    } else {
        const newProduct = {
            id: ++productId,
            name,
            price,
            description,
            size,
            color,
            quantity,
            productRating: 0,
            productReviews: [],
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
            expiredAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString() // Set expiration date to 30 days from now

        };
        products.push(newProduct);
        res.status(201).json(newProduct);
    }
});

//get all products
app.get('/api/products', (req, res) => {
    res.json(products);
});

// Sample route
app.get('/', (req, res) => {
    res.send('Hello, World!, this default get item sample api is running on express.js');
});

//define other routes here
// const usersRouter = require('./routes/users');
// app.use('/users', usersRouter);

app.get('/api/products', (req, res) => {
    res.json({ message: 'Welcome to the get item API route!' });
});

app.get('/api/products/:id', (req, res) => {
    const productId = parseInt(req.params.id);
    const product = products.find(p => p.id === productId);
    if (!product) {
        return res.status(404).json({ error: 'Product not found' });
    }
    res.json(product);
});

app.put('/api/products/:id', (req, res) => {
    const productId = parseInt(req.params.id);
    const productIndex = products.findIndex(p => p.id === productId);
    if (productIndex === -1) {
        return res.status(404).json({ error: 'Product not found' });
    }
    const { name, price, description, size, color, quantity, productRating, productReviews, createdAt, updatedAt, expiredAt } = req.body;
    if (!name || !price || !description || !size || !color || !quantity || !productRating || !productReviews || !createdAt || !updatedAt || !expiredAt) {
        return res.status(400).json({ error: 'Please provide all required fields' });
    }
    products[productIndex] = {
        ...products[productIndex],
        name,
        price,
        description,
        size,
        color,
        quantity,
        productRating,
        productReviews,
        createdAt,
        updatedAt,
        expiredAt
    };
    res.json(products[productIndex]);
});

app.delete('/api/products/:id', (req, res) => {
    const productId = parseInt(req.params.id);
    const productIndex = products.findIndex(p => p.id === productId);
    if (productIndex === -1) {
        return res.status(404).json({ error: 'Product not found' });
    }
    products.splice(productIndex, 1);
    res.json({ message: 'Product deleted successfully' });
});

app.listen(PORT, () => {
    console.log(`Api Server is running on port ${PORT}`);
});