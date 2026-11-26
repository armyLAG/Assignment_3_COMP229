
import Qualification from "../models/qualification.model.js";
import errorHandler from "./error.controller.js";

const create = async (req, res) => {
  try {
    const qualification = new Qualification(req.body);
    await qualification.save();
    return res.status(201).json(qualification);
  } catch (err) {
    return res.status(400).json({
      error: errorHandler.getErrorMessage(err),
    });
  }
};

const list = async (req, res) => {
  try {
    const qualifications = await Qualification.find();
    return res.json(qualifications);
  } catch (err) {
    return res.status(400).json({
      error: errorHandler.getErrorMessage(err),
    });
  }
};

const qualificationByID = async (req, res, next, id) => {
  try {
    const qualification = await Qualification.findById(id);
    if (!qualification) {
      return res.status(404).json({
        error: "Qualification not found",
      });
    }
    req.qualification = qualification;
    next();
  } catch (err) {
    return res.status(400).json({
      error: "Could not retrieve qualification",
    });
  }
};

const read = (req, res) => {
  return res.json(req.qualification);
};

const update = async (req, res) => {
  try {
    const qualification = Object.assign(req.qualification, req.body);
    await qualification.save();
    return res.json(qualification);
  } catch (err) {
    return res.status(400).json({
      error: errorHandler.getErrorMessage(err),
    });
  }
};

const remove = async (req, res) => {
  try {
    const qualification = req.qualification;
    await qualification.deleteOne();
    return res.json(qualification);
  } catch (err) {
    return res.status(400).json({
      error: errorHandler.getErrorMessage(err),
    });
  }
};

const removeAll = async (req, res) => {
  try {
    await Qualification.deleteMany({});
    return res.json({
      message: "All qualifications deleted",
    });
  } catch (err) {
    return res.status(400).json({
      error: errorHandler.getErrorMessage(err),
    });
  }
};

export default {
  create,
  qualificationByID,
  read,
  list,
  update,
  remove,
  removeAll,
};
    