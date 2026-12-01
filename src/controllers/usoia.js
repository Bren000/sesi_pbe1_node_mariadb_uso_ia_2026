
const db = require('../db');

// Listar registros
exports.listar = async (req, res) => {
    try {
        const [usoia] = await db.query('SELECT * FROM usoia');

        res.json(usoia);
    } catch (erro) {
        res.status(500).json({ erro: erro.message });
    }
};

// Buscar registro por ID
exports.buscar = async (req, res) => {
    try {
        const { id } = req.params;

        const [usoia] = await db.query(
            'SELECT * FROM usoia WHERE id = ?',
            [id]
        );

        res.json(usoia);
    } catch (erro) {
        res.status(500).json({ erro: erro.message });
    }
};

// Cadastrar registro
exports.cadastrar = async (req, res) => {
    try {
        const {
            usuarioId,
            sistema,
            tipo,
            finalidade,
            tecnologia,
            nivelRisco,
            revisaoHumana
        } = req.body;

        const [resultado] = await db.query(
            `INSERT INTO usoia
            (usuarioId, sistema, tipo, finalidade, tecnologia, nivelRisco, revisaoHumana)
            VALUES (?, ?, ?, ?, ?, ?, ?)`,
            [
                usuarioId,
                sistema,
                tipo,
                finalidade,
                tecnologia,
                nivelRisco,
                revisaoHumana
            ]
        );

        res.status(201).json({
            mensagem: 'Uso de IA cadastrado com sucesso!',
            id: resultado.insertId
        });
    } catch (erro) {
        res.status(500).json({ erro: erro.message });
    }
};

// Atualizar registro
exports.atualizar = async (req, res) => {
    try {
        const { id } = req.params;

        const {
            usuarioId,
            sistema,
            tipo,
            finalidade,
            tecnologia,
            nivelRisco,
            revisaoHumana
        } = req.body;

        await db.query(
            `UPDATE usoia SET
            usuarioId = ?,
            sistema = ?,
            tipo = ?,
            finalidade = ?,
            tecnologia = ?,
            nivelRisco = ?,
            revisaoHumana = ?
            WHERE id = ?`,
            [
                usuarioId,
                sistema,
                tipo,
                finalidade,
                tecnologia,
                nivelRisco,
                revisaoHumana,
                id
            ]
        );

        res.json({ mensagem: 'Registro atualizado com sucesso!' });
    } catch (erro) {
        res.status(500).json({ erro: erro.message });
    }
};

// Excluir registro
exports.excluir = async (req, res) => {
    try {
        const { id } = req.params;

        await db.query(
            'DELETE FROM usoia WHERE id = ?',
            [id]
        );

        res.json({ mensagem: 'Registro excluído com sucesso!' });
    } catch (erro) {
        res.status(500).json({ erro: erro.message });
    }
};

// Resumo dos níveis de risco
exports.resumo = async (req, res) => {
    try {
        const [resumo] = await db.query(`
            SELECT
                nivelRisco,
                COUNT(*) AS total
            FROM usoia
            GROUP BY nivelRisco
        `);

        res.json(resumo);
    } catch (erro) {
        res.status(500).json({ erro: erro.message });
    }
};
