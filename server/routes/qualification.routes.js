
import express from "express";
import qualificationCtrl from "../controllers/qualification.controller.js";
import authCtrl from "../controllers/auth.controller.js";

const router = express.Router();

// Logged-in users can view qualifications
router.route("/api/qualifications")
  .get(authCtrl.requireSignin, qualificationCtrl.list);

// Only Admins can create or delete all qualifications
router.route("/api/qualifications")
  .post(authCtrl.requireSignin, authCtrl.isAdmin, qualificationCtrl.create)
  .delete(authCtrl.requireSignin, authCtrl.isAdmin, qualificationCtrl.removeAll);

// Individual qualification operations
router.route("/api/qualifications/:qualificationId")
  .get(authCtrl.requireSignin, qualificationCtrl.read)
  .put(authCtrl.requireSignin, authCtrl.isAdmin, qualificationCtrl.update)
  .delete(authCtrl.requireSignin, authCtrl.isAdmin, qualificationCtrl.remove);

router.param("qualificationId", qualificationCtrl.qualificationByID);

export default router;
