import { Router } from "express";
import { createPayment } from "../controller/p2p.controller.js";

export const p2pRouter = Router();

p2pRouter.post("/create-payment", createPayment);
