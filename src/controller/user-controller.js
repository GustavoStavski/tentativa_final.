import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function cadastrarUsuario(req, res) {
    const { username, password } = req.body;

    const verificarUsernameDB = await prisma.User.findUnique({
        where: { username }
    });

    if (!username || !password) {
        return res.status(400).json({ mensagem: "Username e senha são obrigatórios." });
    };

    if (verificarUsernameDB) {
        return res.status(409).json({ mensagem: "Username já está cadastrado." });
    };

    if (password.length < 4) {
        return res.status(400).json({ mensagem: "A senha deve ter pelo menos 4 caracteres." });
    };

    try {
        const novoUsuario = await prisma.User.create({
            data: {
                username: username,
                password: password
            }
        });

        return res.status(201).json({ mensagem: "Usuário cadastrado com sucesso!", novoUsuario });

    } catch (error) {
        return res.status(500).json({ mensagem: "Erro interno no servidor." });
    }
}
