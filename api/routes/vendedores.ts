import { Router, type Request, type Response } from "express";
import db from "../engine/database";
import clientes from "./clientes";

const router = Router();

router.get("/vendedores", async (_req: Request, res: Response) => {
  try {
    const vendedores = await db.db("employees")
      .select("employee_id as codven", db.db.raw("(first_name || ' ' || last_name) as nombre"))
    res.json(vendedores)
  } catch (error) {
    console.error("Error al obtener vendedores:", error)
    res.status(500).json({ error: "Error al obtener vendedores" })
  }
})

router.get("/employees", async (_req: Request, res: Response) => {
  try {
    const vendedores = await db.db("employees")
      .select("employee_id as codven", db.db.raw("(first_name || ' ' || last_name) as nombre"))
    res.json(vendedores)
  } catch (error) {
    console.error("Error al obtener employees:", error)
    res.status(500).json({ error: "Error al obtener employees" })
  }
})

export default router;