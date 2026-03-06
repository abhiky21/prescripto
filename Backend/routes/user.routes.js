import { Router } from "express";
import * as userctrl from "../controllers/user.ctrl.js";
import { authMiddleware } from "../jwt.js";

const router = Router();

router.get("/fetch/:id",  userctrl.patient);
router.post("/book-appointment", userctrl.bookAppointment);
router.get("/fetch-appointment/:id",  userctrl.fetchAppointment);
router.put("/update/:id", userctrl.updatePatient);
router.delete("/del-appointment/:id", userctrl.delappointment);
// router.post("/print-appointment", userctrl.printappointment);


export default router;
