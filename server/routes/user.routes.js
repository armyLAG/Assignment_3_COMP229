
import express from "express";
import userCtrl from "../controllers/user.controller.js";
import authCtrl from "../controllers/auth.controller.js";

const router = express.Router();

// Anyone can register (regular User role assigned automatically)
router.route("/api/users").post(userCtrl.create);

// Only Admins can view the complete user list
router.route("/api/users")
  .get(authCtrl.requireSignin, authCtrl.isAdmin, userCtrl.list);

// Users can access their own profile; Admins can access any profile
router.route("/api/users/:userId")
  .get(authCtrl.requireSignin, authCtrl.hasAuthorization, userCtrl.read)
  .put(authCtrl.requireSignin, authCtrl.hasAuthorization, userCtrl.update)
  .delete(authCtrl.requireSignin, authCtrl.hasAuthorization, userCtrl.remove);

router.param("userId", userCtrl.userByID);

export default router;
