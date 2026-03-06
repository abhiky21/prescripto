import { Router } from "express";

// const express = require('express')
// const router = express.Router()
import * as authCtrl from "../controllers/auth.ctrl.js";

const router = Router();

router.post("/login", authCtrl.login);
router.post("/register", authCtrl.register);

export default router;
