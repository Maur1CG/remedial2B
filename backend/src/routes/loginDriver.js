import express from "express";
import loginDriversController from "../controller/loginDriverController.js";

const router = express.Router();

router.route("/").post(loginDriversController.login);
export default router;