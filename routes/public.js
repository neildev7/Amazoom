import express from 'express';

const router = express.Router();

router.get('/', (req, res) => {
  res.send('Welcome to the Public API!');
});

router.post('/cadastro', (req, res) => {
    const user = req.body;

    res.status(201).send({ message: 'User registered successfully', user });
});

export default router;