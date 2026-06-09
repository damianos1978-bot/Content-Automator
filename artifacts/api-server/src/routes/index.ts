import { Router, type IRouter } from "express";
import healthRouter from "./health";
import projectsRouter from "./projects";
import contentRouter from "./content";
import templatesRouter from "./templates";
import calendarRouter from "./calendar";
import generateRouter from "./generate";

const router: IRouter = Router();

router.use(healthRouter);
router.use(projectsRouter);
router.use(contentRouter);
router.use(templatesRouter);
router.use(calendarRouter);
router.use(generateRouter);

export default router;
