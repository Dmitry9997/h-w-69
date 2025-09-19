const mongoose = require("mongoose");

const assignmentSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, unique: true },
    subject: { type: String, required: true },
    score: { type: Number, required: true, min: 0, max: 100 },
  },
  { timestamps: true }
);

assignmentSchema.index({ name: 1 }); // индекс по имени для оптимизации поиска

module.exports = mongoose.model("Assignment", assignmentSchema);
