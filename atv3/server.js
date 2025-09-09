const express = require('express');
const app = express();
const PORT = 8081;

app.use(express.json());

const USUARIO_ESPERADO = "joao";
const SENHA_ESPERADA = "12345";

app.post('/login', (req, res) => {
    try {
        const { usuario, senha } = req.body;

        if (usuario === usuario_esperado && senha === senha_esperada) {
           res.status(200).json({ mensagem: "Login realizado com sucesso!" });
        
             res.status(400).json({ 
                error: "Usuário ou senha inválidos", 
                usuario: usuario 
            });
        }

    } catch (error) {
        console.error("Erro:", error.message);
        res.status(500).json({ errorMessage: "Erro interno no servidor" });
    }
});

app.listen(PORT, () => {
    console.log(`Servidor rodando em localhost:${PORT}`);
});
