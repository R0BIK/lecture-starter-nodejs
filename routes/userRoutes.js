import {Router} from "express";
import {userService} from "../services/userService.js";
import {createUserValid, updateUserValid,} from "../middlewares/user.validation.middleware.js";
import {responseMiddleware} from "../middlewares/response.middleware.js";

const router = Router();

router.get(
    "/",
    (req, res, next) => {
        try {
            const users = userService.getUsers();
            res.data = users;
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
            const user = userService.getUserById(id);
            res.data = user;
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
    createUserValid,
    (req, res, next) => {
        if (res.err) return next();
        try {
            const data = req.body;
            const user = userService.createUser(data);
            res.data = user;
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
    updateUserValid,
    (req, res, next) => {
        if (res.err) return next();
        try {
            const data = req.body;
            const userId = req.params.id;
            const user = userService.updateUser(userId, data);
            res.data = user;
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
            const userId = req.params.id;
            userService.deleteUser(userId);
        } catch (error) {
            res.err = error;
        } finally {
            next();
        }
    },
    responseMiddleware
)

export {router};
