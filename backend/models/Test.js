const mongoose = require("mongoose")

const testSchema = new mongoose.Schema({
  name: String,
  score: Number,
})

module.exports = mongoose.model("Test", testSchema)
