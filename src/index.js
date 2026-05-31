import express from "express"
import userRoutes from "./routes/user.routes.js"
import mongoose from "mongoose"
import dotenv from "dotenv"
import { connectDB } from "./db/index.js"
import cookieParser from "cookie-parser"
import cors from "cors"

dotenv.config()
const app = express()

const PORT = 3000

app.use(express.json())
app.use(cookieParser())
app.use("/api", userRoutes)
app.use(cors({
   origin: "https://localhost:5173",
   methods: ["GET", "POST", "DELETE"],
   credentials: true
}))

const start = async () => {
   const uri = process.env.MONGODB_URI
   if (!uri || uri.includes("<db_password>")) {
      console.error("MONGODB_URI is missing or still contains <db_password> placeholder. Update .env and retry.")
      process.exit(1)
   }
   try {
      await connectDB(uri)
      console.log("MongoDB connected")
   } catch (err) {
      console.error("MongoDB connection failed:", err.message)
      process.exit(1)
   }
}

start()

if (process.env.NODE_ENV !== "production") {
   app.listen(PORT, () => {
      console.log(`Server is running on http://localhost:${PORT}`)
   })
}

export default app