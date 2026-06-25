import { Router, type Request, type Response } from "express";
import prisma from "../../utils/prisma.js";
import { authentifier, exigerRole } from "../middleware/auth.js";

const routerMissions = Router();

routerMissions.get("/", authentifier, async (req: Request, res: Response) => {
  const missions = await prisma.mission.findMany();

  return res.json(missions);
});

routerMissions.post(
  "/",
  authentifier,
  exigerRole("CHEF"),
  async (req: Request, res: Response) => {
    const { titre, description, niveauConfidentialite, recompense } = req.body;

    if (
      !titre ||
      !description ||
      !niveauConfidentialite ||
      recompense === undefined
    ) {
      return res.status(400).json({
        erreur: "Données de mission manquantes",
      });
    }

    try {
      const mission = await prisma.mission.create({
        data: {
          titre,
          description,
          niveauConfidentialite,
          recompense,
        },
      });

      return res.status(201).json(mission);
    } catch {
      return res.status(400).json({
        erreur: "Données de mission invalides",
      });
    }
  },
);

routerMissions.patch(
  "/:id/assigner",
  authentifier,
  exigerRole("CHEF"),
  async (req: Request, res: Response) => {
    const id = Number(req.params.id);
    const { agentId } = req.body;

    if (!agentId) {
      return res.status(400).json({
        erreur: "Agent manquant",
      });
    }

    try {
      const mission = await prisma.mission.update({
        where: { id },
        data: {
          agentId,
          statut: "EN_COURS",
        },
      });

      return res.json(mission);
    } catch {
      return res.status(404).json({
        erreur: "Mission ou agent introuvable",
      });
    }
  },
);

routerMissions.delete(
  "/:id",
  authentifier,
  exigerRole("CHEF"),
  async (req: Request, res: Response) => {
    const id = Number(req.params.id);

    try {
      await prisma.mission.delete({
        where: { id },
      });

      return res.json({
        message: "Mission supprimée",
      });
    } catch {
      return res.status(404).json({
        erreur: "Mission introuvable",
      });
    }
  },
);

export default routerMissions;
