import { Router } from "express";
import { userRouter } from "./user.router.js";
import { p2pRouter } from "./p2p.router.js";

export const apiRouter = Router();
apiRouter.use(userRouter, p2pRouter);

// real loyihalarda xavfsizlik yuzadigan hamma tranzaksiyalarni faqat
// db admini ko'rolgani uchun u qismini yozmadim. Agar kerak bo'lsa
// user o'ziga tegishlari tranzaksiyalarni ko'radigan query qilishim mumkun
// lekin bunga vaqt yetmagani uchun yozishga ulgurmadim
