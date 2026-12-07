import express, { type Express, type Request, type Response } from 'express';
import db from "./db/db.js";

const app: Express = express();

interface Short {
  id?: number;
  name: string;
  link: string;
}

app.get("/", (req: Request, res: Response) => {
  return res.status(404).send("Link not found. Please specify url after /");
});

app.get("/:name", async (req: Request, res: Response) => {

  console.log(`New request to ${req.params.name}`)

  try {
    const short = await db<Short>('short').select("*").where("name", req.params.name).first();

    if (!short) {
      return res.status(404).send("Link not found");
    }

    return res.redirect(short.link);
  } catch (error) {
    console.error("Error fetching short link:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

app.listen(3000);