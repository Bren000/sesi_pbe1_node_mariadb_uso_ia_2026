
const db = require('../db');

// Listar usuários
exports.listar = async (req, res) => {
    try {
        const [usuarios] = await db.query(
            'SELECT id, nome, email FROM usuario'
        );

        res.json(usuarios);
    } catch (erro) {
        res.status(500).json({ erro: erro.message });
    }
};

// Buscar usuário por ID
exports.buscar = async (req, res) => {
    try {
        const { id } = req.params;

        const [usuario] = await db.query(
            'SELECT id, nome, email FROM usuario WHERE id = ?',
            [id]
        );

        res.json(usuario);
    } catch (erro) {
        res.status(500).json({ erro: erro.message });
    }
};

// Cadastrar usuário
exports.cadastrar = async (req, res) => {
    try {
        const { nome, email, senha } = req.body;

        const [resultado] = await db.query(
            'INSERT INTO usuario (nome, email, senha) VALUES (?, ?, PASSWORD(?))',
            [nome, email, senha]
        );

        res.status(201).json({
            mensagem: 'Usuário cadastrado com sucesso!',
            id: resultado.insertId
        });
    } catch (erro) {
        res.status(500).json({ erro: erro.message });
    }
};

// Atualizar usuário
exports.atualizar = async (req, res) => {
    try {
        const { id } = req.params;
        const { nome, email, senha } = req.body;

        await db.query(
            'UPDATE usuario SET nome = ?, email = ?, senha = PASSWORD(?) WHERE id = ?',
            [nome, email, senha, id]
        );

        res.json({ mensagem: 'Usuário atualizado com sucesso!' });
    } catch (erro) {
        res.status(500).json({ erro: erro.message });
    }
};

// Excluir usuário
exports.excluir = async (req, res) => {
    try {
        const { id } = req.params;

        await db.query(
            'DELETE FROM usuario WHERE id = ?',
            [id]
        );

        res.json({ mensagem: 'Usuário excluído com sucesso!' });
    } catch (erro) {
        res.status(500).json({ erro: erro.message });
    }
};

// Login
exports.login = async (req, res) => {
    try {
        const { email, senha } = req.body;

        const [usuario] = await db.query(
            'SELECT id, nome, email FROM usuario WHERE email = ? AND senha = PASSWORD(?)',
            [email, senha]
        );

        if (usuario.length === 0) {
            return res.status(401).json({
                mensagem: 'E-mail ou senha incorretos!'
            });
        }

        res.json({
            mensagem: 'Login realizado com sucesso!',
            usuario: usuario[0]
        });
    } catch (erro) {
        res.status(500).json({ erro: erro.message });
    }
};
