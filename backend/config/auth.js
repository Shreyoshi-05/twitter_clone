import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config({
  path: "../.env",
});

export const isAuthenticated = async (req, res, next) => {
  try {
    const token = req.cookies.token;
    console.log("🧪 Cookies:", req.cookies);
    if(!token){
      return res.json({
        "message":"user is not authenticated",
        "success": false
      })
    }

    const decode = jwt.verify(token , process.env.TOKEN_SECRET);
    req.user = decode;
    next();
    
    // const authHeader = req.headers.authorization;
    // console.log("authhandeler: "+ authHeader);

    // if (!authHeader || !authHeader.startsWith("Bearer ")) {
    //   return res.status(401).json({ message: "No token provided" });
    // }

    // const token = authHeader.split(" ")[1];
    // const decoded = jwt.verify(token, process.env.TOKEN_SECRET);
    // req.user = decoded;
    // next();

  } catch (error) {
    console.log(error);
  }
};
