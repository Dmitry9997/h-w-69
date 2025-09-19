require("dotenv").config();
const mongoose = require("mongoose");
const Assignment = require("../models/Assignment");

const MONGO_URI = process.env.MONGO_URI;

mongoose
  .connect(MONGO_URI)
  .then(() => console.log("✅ Connected to MongoDB"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));

async function runTasks() {
  try {
    // 1. Добавим 5 документов
    await Assignment.deleteMany({});
    const assignments = [
      { name: "Alice", subject: "Math", score: 90 },
      { name: "Bob", subject: "Physics", score: 75 },
      { name: "Charlie", subject: "Chemistry", score: 82 },
      { name: "David", subject: "Biology", score: 68 },
      { name: "Eva", subject: "English", score: 95 },
    ];
    await Assignment.insertMany(assignments);
    console.log("📄 5 documents inserted");

    // 2. Найти все, где score > 80
    const highScores = await Assignment.find({ score: { $gt: 80 } });
    console.log("🏆 Score > 80:", highScores);

    // 3. Обновить один документ, score < 85 +5
    const toUpdate = await Assignment.findOne({ score: { $lt: 85 } });
    if (toUpdate) {
      toUpdate.score += 5;
      await toUpdate.save();
      console.log("✏️ Updated:", toUpdate);
    }

    // 4. Удалить студента с самым низким баллом
    const lowest = await Assignment.findOne().sort({ score: 1 });
    if (lowest) {
      await Assignment.deleteOne({ _id: lowest._id });
      console.log("🗑️ Deleted lowest score:", lowest);
    }

    // 5. Проекция: только name и score
    const projection = await Assignment.find({}, { name: 1, score: 1, _id: 0 });
    console.log("📋 Name & Score:", projection);

    // 6. Агрегация: средний балл по предмету > 75
    const aggregation = await Assignment.aggregate([
      { $group: { _id: "$subject", avgScore: { $avg: "$score" } } },
      { $match: { avgScore: { $gt: 75 } } },
    ]);
    console.log("📊 Avg score > 75 by subject:", aggregation);

    // 7. Поиск с индексом: имя начинается на 'A'
    const searchA = await Assignment.find({ name: /^A/ });
    console.log("🔍 Names starting with A:", searchA);
  } catch (err) {
    console.error(err);
  } finally {
    mongoose.connection.close();
  }
}

runTasks();
