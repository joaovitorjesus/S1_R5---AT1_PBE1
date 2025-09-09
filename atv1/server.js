const express = require('express');
const app = express();
const PORT = 8081;

app.use(express.json());

app.post('/usuarios', (req, res) => {
    try {
    
    const { usuarios : { nome, idade, time } } = req.body;
    console.log(nome, idade, time);
    res.status(201).json({mensage: 'Olá, Joao! Você tem 17 anos e torce para o Corinthians'});
    } catch (error) {
   
    console.error(`error: error`);
        res.status(500).json({errorMessage: error});
    }
});

app.listen(PORT, () => {
    console.log(`Servidor rodando em localhost:${PORT}`);
})