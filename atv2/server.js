const express = require('express');
const app = express();
const PORT = 8081;

app.use(express.json());

app.post('/soma', (req, res) => {
    try {
        const { numeros: { num1, num2, num3 } } = req.body;

        const resultado = num1 + num2 + num3;

        res.status(201).json({ mensagem: `A soma dos números é ${resultado}` });

    } catch (error) {
        console.error("Erro:", error.message);
        res.status(500).json({ errorMessage: "Erro interno no servidor" });
    }
});

app.listen(PORT, () => {
    console.log(`Servidor rodando em localhost:${PORT}`);
});
