import jwt from "jsonwebtoken";

const authMiddleware = (req, res, next) => {
   // console.log(req.headers.authorization);
    const token = req.headers.authorization?.split(" ")[1];

    if (!token) {
        return res.status(401).json({ message: "Unauthorized" });
    }
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        // console.log("Decoded:", decoded);
        req.user = decoded;
        next();
    } catch (err) {
           console.log("JWT Verify Error:", err.message);
        res.status(401).json({message: "Invalid token"});
    }    
};

export default authMiddleware;
