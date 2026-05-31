import { Router } from "express";
import { fighterService } from "../services/fighterService.js";
import { responseMiddleware } from "../middlewares/response.middleware.js";
import {
  createFighterValid,
  updateFighterValid,
} from "../middlewares/fighter.validation.middleware.js";

const router = Router();

router.get(
    "/",
    (req, res, next) => {
      try {
        const fighters = fighterService.getFighters();
        res.data = fighters;
      } catch (error) {
        res.err = error;
      } finally {
        next();
      }
    },
    responseMiddleware
);

router.get(
    "/:id",
    (req, res, next) => {
      try {
        const id = req.params.id;
        const fighter = fighterService.getFighterById(id);
        res.data = fighter;
      } catch (error) {
        res.err = error;
      } finally {
        next();
      }
    },
    responseMiddleware
);

router.post(
    "/",
    createFighterValid,
    (req, res, next) => {
      if (res.err) return next();
      try {
        const data = req.body;
        const fighter = fighterService.createFighter(data);
        res.data = fighter;
      } catch (error) {
        res.err = error;
      } finally {
        next();
      }
    },
    responseMiddleware
);

router.patch(
    "/:id",
    updateFighterValid,
    (req, res, next) => {
      if (res.err) return next();
      try {
        const data = req.body;
        const fighterId = req.params.id;
        const fighter = fighterService.updateFighter(fighterId, data);
        res.data = fighter;
      } catch (error) {
        res.err = error;
      } finally {
        next();
      }
    },
    responseMiddleware
);

router.delete(
    "/:id",
    (req, res, next) => {
      try {
        const fighterId = req.params.id;
        fighterService.deleteFighter(fighterId);
      } catch (error) {
        res.err = error;
      } finally {
        next();
      }
    },
    responseMiddleware
)

export { router };
