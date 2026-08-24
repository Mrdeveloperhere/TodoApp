import JWT from "jsonwebtoken";

const authMiddleware = (req, res, next) => {
    const authorization = req.headers.authorization;
    const token = authorization?.startsWith("Bearer ")
        ? authorization.slice(7)
        : null;

    if (!token) {
        return res.status(401).json({ message: "Authentication required" });
    }

    try {
        req.userId = JWT.verify(token, process.env.JWT_SECRET).id;
        next();
    } catch {
        res.status(401).json({ message: "Invalid or expired token" });
    }
};

export default authMiddleware;
