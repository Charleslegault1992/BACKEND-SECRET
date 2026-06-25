import { Router, type Response, type Request } from "express";
import prisma from "../../utils/prisma.js";
import axios from "axios";
import { randomUsersApi } from "../api/random_user.js";
import bcrypt from "bcryptjs";

const routerAgents = Router();

routerAgents.post("/", async (req: Request, res: Response) => {
  const { identifiant, motDePasse } = req.body;

  if (!identifiant || !motDePasse) {
    return res.status(400).json({
      erreur: "Identifiant ou mot de passe manquant",
    });
  }
  try {
    const { data } = await randomUsersApi.get("/");
    const identite = data.results[0];
    const motDePasseHash = await bcrypt.hash(motDePasse, 10);
    const agent = await prisma.agent.create({
      data: {
        identifiant,
        motDePasseHash,
        nomCouverture: `${identite.name.first} ${identite.name.last}`,
        nationalite: identite.nat,
        photo: identite.picture.large,
      },
    });
    return res.status(201).json({
      id: agent.id,
      identifiant: agent.identifiant,
      nomCouverture: agent.nomCouverture,
      nationalite: agent.nationalite,
      photo: agent.photo,
      role: agent.role,
      habilitation: agent.habilitation,
    });
  } catch (erreur) {
    return res.status(500).json({
      erreur: "Impossible de créer une identité",
    });
  }
});

routerAgents.get("/", async (req: Request, res: Response) => {
  const agents = await prisma.agent.findMany({
    omit: { motDePasseHash: true },
  });
  res.json(agents);
});

routerAgents.get("/:id", async (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const agent = await prisma.agent.findUnique({
    where: { id },
    omit: { motDePasseHash: true },
  });
  if (!agent) {
    return res.status(404).json({ erreur: "Agent introuvable" });
  }
  res.json(agent);
});

export default routerAgents;
