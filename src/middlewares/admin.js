import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

export async function verificarAdmin(req, res, next) {
    try {
        const id = parseInt(req.user.id);

        if (!req.user || !req.user.id) {
            return res.status(401).json({ mensagem: "Usuário não autenticado." });
        };

        // Verificar se o usuário existe no banco
        const user = await prisma.User.findUnique({
            where: { id: Number(id) }
        });

        // Verificar se existe e se é admin
        if (!user || !user.isAdmin) {
            return res.status(403).json({ mensagem: "Apenas administradores podem realizar esta ação." });
        };

        next();

    } catch (error) {
        return res.status(500).json({ mensagem: "Erro interno no servidor." });
    };
}
