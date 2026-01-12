require("dotenv").config()

const express = require("express")
const cors = require("cors")
const connectDB = require("./config/db")

const app = express()

app.use(cors())
app.use(express.json())

connectDB()
app.get("/api/test", (req, res) => {
  res.json({ message: "Backend + DB connected 🎉" })
})

const PORT = process.env.PORT
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})

const Test = require("./models/Test")

app.get("/api/tests", async (req, res) => {
  try {
    const tests = await Test.find()   // DB se data
    res.json(tests)
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch tests" })
  }
})



