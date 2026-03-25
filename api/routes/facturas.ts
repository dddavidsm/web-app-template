import { Router, type Request, type Response } from "express";
import db from "../engine/database";
const router = Router();

router.get("/facturas", async (_req: Request, res: Response) => {
  try {
    const facturas = await db.db("orders")
      .select(
        "order_id as codfac",
        db.db.raw("TO_CHAR(order_date, 'YYYY-MM-DD') as fecha"),
        "freight as iva",
        "customer_id as codcli",
        "employee_id as codven"
      )
    res.json(facturas)
  } catch (error) {
    console.error("Error al obtener facturas:", error)
    res.status(500).json({ error: "Error al obtener facturas" })
  }
})

router.get("/orders", async (_req: Request, res: Response) => {
  try {
    const facturas = await db.db("orders")
      .select(
        "order_id as codfac",
        db.db.raw("TO_CHAR(order_date, 'YYYY-MM-DD') as fecha"),
        "freight as iva",
        "customer_id as codcli",
        "employee_id as codven"
      )
    res.json(facturas)
  } catch (error) {
    console.error("Error al obtener orders:", error)
    res.status(500).json({ error: "Error al obtener orders" })
  }
})

// GET por ID
router.get("/facturas/:codfac", async (req: Request, res: Response) => {
  const codfac = Number(req.params.codfac);
  try {
    const factura = await db.db("orders")
      .where("order_id", codfac)
      .first(
        "order_id as codfac",
        db.db.raw("TO_CHAR(order_date, 'YYYY-MM-DD') as fecha"),
        "freight as iva",
        "customer_id as codcli",
        "employee_id as codven"
      );
    if (factura) {
      res.json(factura);
    } else {
      res.status(404).json({ error: "Factura no encontrada" });
    }
  } catch (error) {
    console.error("Error al obtener factura:", error);
    res.status(500).json({ error: "Error al obtener factura" });
  }
});

// GET order by ID (English alias)
router.get("/orders/:codfac", async (req: Request, res: Response) => {
  const codfac = Number(req.params.codfac);
  try {
    const factura = await db.db("orders")
      .where("order_id", codfac)
      .first(
        "order_id as codfac",
        db.db.raw("TO_CHAR(order_date, 'YYYY-MM-DD') as fecha"),
        "freight as iva",
        "customer_id as codcli",
        "employee_id as codven"
      );
    if (factura) {
      res.json(factura);
    } else {
      res.status(404).json({ error: "Order not found" });
    }
  } catch (error) {
    console.error("Error al obtener order:", error);
    res.status(500).json({ error: "Error al obtener order" });
  }
});

// POST (crear nueva factura - order)
router.post("/facturas", async (req: Request, res: Response) => {
  try {
    const fecha: string = String(req.body.fecha);
    const iva: number = Number(req.body.iva);
    const codcli: string = String(req.body.codcli);
    const codven: number = Number(req.body.codven);

    if (!fecha || !codcli || !codven) {
      res.status(400).json({ error: "OrderDate, CustomerID y EmployeeID son requeridos" });
      return;
    }

    const [order] = await db.db("orders")
      .insert({
        customer_id: codcli,
        employee_id: codven,
        order_date: fecha,
        freight: iva
      })
      .returning(["order_id as codfac", db.db.raw("TO_CHAR(order_date, 'YYYY-MM-DD') as fecha"), "freight as iva", "customer_id as codcli", "employee_id as codven"]);

    res.status(201).json(order);
  } catch (error) {
    console.error("Error al crear factura:", error);
    res.status(500).json({ error: String(error) });
  }
});

// POST (create new order) alias
router.post("/orders", async (req: Request, res: Response) => {
  try {
    const fecha: string = String(req.body.fecha);
    const iva: number = Number(req.body.iva);
    const codcli: string = String(req.body.codcli);
    const codven: number = Number(req.body.codven);

    if (!fecha || !codcli || !codven) {
      res.status(400).json({ error: "OrderDate, CustomerID and EmployeeID are required" });
      return;
    }

    const [order] = await db.db("orders")
      .insert({
        customer_id: codcli,
        employee_id: codven,
        order_date: fecha,
        freight: iva
      })
      .returning(["order_id as codfac", db.db.raw("TO_CHAR(order_date, 'YYYY-MM-DD') as fecha"), "freight as iva", "customer_id as codcli", "employee_id as codven"]);

    res.status(201).json(order);
  } catch (error) {
    console.error("Error al crear order:", error);
    res.status(500).json({ error: String(error) });
  }
});

// DELETE por ID
router.delete("/facturas/:codfac", async (req: Request, res: Response) => {
  const codfac = Number(req.params.codfac);
  try {
    const deleted = await db.db("orders").where("order_id", codfac).del();
    if (deleted) {
      res.json({ message: "Factura eliminada" });
    } else {
      res.status(404).json({ error: "Factura no encontrada" });
    }
  } catch (error) {
    console.error("Error al eliminar factura:", error);
    res.status(500).json({ error: "Error al eliminar factura" });
  }
});

// DELETE order by ID (English alias)
router.delete("/orders/:codfac", async (req: Request, res: Response) => {
  const codfac = Number(req.params.codfac);
  try {
    const deleted = await db.db("orders").where("order_id", codfac).del();
    if (deleted) {
      res.json({ message: "Order deleted" });
    } else {
      res.status(404).json({ error: "Order not found" });
    }
  } catch (error) {
    console.error("Error al eliminar order:", error);
    res.status(500).json({ error: "Error al eliminar order" });
  }
});

// PUT (MODIFICAR) por ID
router.put("/facturas/:codfac", async (req: Request, res: Response) => {
  try {
    const codfac = Number(req.params.codfac);
    const fecha: string = String(req.body.fecha);
    const iva: number = Number(req.body.iva);
    const codcli: string = String(req.body.codcli);
    const codven: number = Number(req.body.codven);

    const updated = await db.db("orders")
      .where("order_id", codfac)
      .update({
        customer_id: codcli,
        employee_id: codven,
        order_date: fecha,
        freight: iva
      });

    if (updated) {
      const factura = await db.db("orders")
        .where("order_id", codfac)
        .first(
          "order_id as codfac",
          db.db.raw("TO_CHAR(order_date, 'YYYY-MM-DD') as fecha"),
          "freight as iva",
          "customer_id as codcli",
          "employee_id as codven"
        );
      res.json(factura);
    } else {
      res.status(404).json({ error: "Factura no encontrada" });
    }
  } catch (error) {
    console.error("Error al actualizar factura:", error);
    res.status(500).json({ error: "Error al actualizar factura" });
  }
});

// PUT (update) order by ID (English alias)
router.put("/orders/:codfac", async (req: Request, res: Response) => {
  try {
    const codfac = Number(req.params.codfac);
    const fecha: string = String(req.body.fecha);
    const iva: number = Number(req.body.iva);
    const codcli: string = String(req.body.codcli);
    const codven: number = Number(req.body.codven);

    const updated = await db.db("orders")
      .where("order_id", codfac)
      .update({
        customer_id: codcli,
        employee_id: codven,
        order_date: fecha,
        freight: iva
      });

    if (updated) {
      const factura = await db.db("orders")
        .where("order_id", codfac)
        .first(
          "order_id as codfac",
          db.db.raw("TO_CHAR(order_date, 'YYYY-MM-DD') as fecha"),
          "freight as iva",
          "customer_id as codcli",
          "employee_id as codven"
        );
      res.json(factura);
    } else {
      res.status(404).json({ error: "Order not found" });
    }
  } catch (error) {
    console.error("Error al actualizar order:", error);
    res.status(500).json({ error: "Error al actualizar order" });
  }
});

export default router;