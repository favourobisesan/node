import jwt from "jsonwebtoken";
import dotenv from "dotenv"
dotenv.config()

export const generateToken = async (id) => {
    const token = await jwt.sign({ id }, process.env.JWT_SECRET,
        {
            expiresIn: "7m"
        })

    return token;
}