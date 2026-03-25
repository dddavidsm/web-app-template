import { Router, type Request, type Response } from "express";
import db from "../engine/database";

const router = Router();

router.get("/clientes", async (_req: Request, res: Response) => {
  try {
    const clientes = await db.db("customers").select("customer_id as codcli", "company_name as nombre")
    res.json(clientes)
  } catch (error) {
    console.error("Error al obtener clientes:", error)
    res.status(500).json({ error: "Error al obtener clientes" })
  }
})

router.get("/customers", async (_req: Request, res: Response) => {
  try {
    const clientes = await db.db("customers").select("customer_id as codcli", "company_name as nombre")
    res.json(clientes)
  } catch (error) {
    console.error("Error al obtener customers:", error)
    res.status(500).json({ error: "Error al obtener customers" })
  }
})

export default router;