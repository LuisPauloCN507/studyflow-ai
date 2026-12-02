import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

export interface AuthRequest extends Request {
  usuarioId?: number;
}

export function authMiddleware(req: AuthRequest, res: Response, next: NextFunction) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ erro: "Token de autenticacao nao fornecido." });
  }

  const token = authHeader.slice(7);
  const secret = process.env.JWT_SECRET || "studyflow_jwt_chave_secreta_2026";

  try {
    const decoded = jwt.verify(token, secret) as { usuarioId: number };
    req.usuarioId = decoded.usuarioId;
    next();
  } catch {
    return res.status(401).json({ erro: "Token invalido ou expirado." });
  }
}
