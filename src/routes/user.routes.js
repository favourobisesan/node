import { Router } from "express"
import { getHome, postUser, loginUser, getSingleUser, getAll, deleteUser, getProfile } from "../controllers/user.controllers.js"
import { checkToken } from "../middlewares/authMiddleware.js"


const router = Router()

router.get("/", getHome).post("/post-user", postUser).post("/login-user", loginUser).get("/user/:id", checkToken, getSingleUser).get("/all-users", checkToken, getAll).delete("/delete-user/:id", checkToken, deleteUser).get("/user/me", checkToken, getProfile)

export default router;