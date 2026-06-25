import { Router, type Request, type Response } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import prisma from "../../utils/prisma.js";

const routerAuth = Router();

routerAuth.post("/login", async (req: Request, res: Response) => {
  const { identifiant, motDePasse } = req.body;

  if (!identifiant || !motDePasse) {
    return res.status(400).json({
      erreur: "Identifiant ou mot de passe manquant",
    });
  }

  const agent = await prisma.agent.findUnique({
    where: { identifiant },
  });

  if (!agent) {
    return res.status(401).json({
      erreur: "Identifiants invalides",
    });
  }

  const motDePasseValide = await bcrypt.compare(
    motDePasse,
    agent.motDePasseHash,
  );

  if (!motDePasseValide) {
    return res.status(401).json({
      erreur: "Identifiants invalides",
    });
  }

  const token = jwt.sign(
    {
      sub: agent.id,
      role: agent.role,
      habilitation: agent.habilitation,
    },
    process.env.JWT_SECRET!,
    {
      expiresIn: "1h",
    },
  );

  return res.json({ token });
});

export default routerAuth;
