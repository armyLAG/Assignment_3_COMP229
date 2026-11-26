
import express from "express";
import contactCtrl from "../controllers/contact.controller.js";
import authCtrl from "../controllers/auth.controller.js";

const router = express.Router();

// Anyone can submit a contact form
router.route("/api/contacts")
  .post(contactCtrl.create);

// Logged-in users can view contacts
router.route("/api/contacts")
  .get(authCtrl.requireSignin, contactCtrl.list);

// Only Admins can delete all contacts
router.route("/api/contacts")
  .delete(authCtrl.requireSignin, authCtrl.isAdmin, contactCtrl.removeAll);

// Only Admins can manage individual contacts
router.route("/api/contacts/:contactId")
  .get(authCtrl.requireSignin, contactCtrl.read)
  .put(authCtrl.requireSignin, authCtrl.isAdmin, contactCtrl.update)
  .delete(authCtrl.requireSignin, authCtrl.isAdmin, contactCtrl.remove);

router.param("contactId", contactCtrl.contactByID);

export default router;
