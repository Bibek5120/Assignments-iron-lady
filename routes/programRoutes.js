import express from "express";
import Program from "../models/Program.js";

const router = express.Router();

// CREATE
router.post("/", async (req, res) => {
  const program = await Program.create(req.body);
  res.json(program);
});

// READ
router.get("/", async (req, res) => {
  const programs = await Program.find();
  res.json(programs);
});

// UPDATE
router.put("/:id", async (req, res) => {
  const program = await Program.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(program);
});

// DELETE
router.delete("/:id", async (req, res) => {
  await Program.findByIdAndDelete(req.params.id);
  res.json({ message: "Program deleted" });
});

export default router;
