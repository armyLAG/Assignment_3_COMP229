
import express from "express";
import projectCtrl from "../controllers/project.controller.js";
import authCtrl from "../controllers/auth.controller.js";

const router = express.Router();

// Anyone can view projects
router.route("/api/projects")
  .get(projectCtrl.list);

// Only Admins can create or delete all projects
router.route("/api/projects")
  .post(authCtrl.requireSignin, authCtrl.isAdmin, projectCtrl.create)
  .delete(authCtrl.requireSignin, authCtrl.isAdmin, projectCtrl.removeAll);

// Individual project operations
router.route("/api/projects/:projectId")
  .get(projectCtrl.read)
  .put(authCtrl.requireSignin, authCtrl.isAdmin, projectCtrl.update)
  .delete(authCtrl.requireSignin, authCtrl.isAdmin, projectCtrl.remove);

router.param("projectId", projectCtrl.projectByID);

export default router;
