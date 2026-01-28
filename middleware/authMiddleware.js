const jwt = require("jsonwebtoken");




const authMiddleware = (allowedRoles = []) => {
    
    return (req, res, next) => {
    // use a consistent variable name
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ message: "Unauthorized: No token provided" });
    }

    const token = authHeader.split(" ")[1];

    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      req.user = decoded;

      if (allowedRoles.length > 0) {
        if (!decoded.role || !allowedRoles.includes(decoded.role)) {
          return res.status(403).json({ message: "Forbidden: You don't have access to this resource" });
        }
      }

      next();
    } catch (error) {
      console.error("JWT Error:", error.message);
      return res.status(401).json({ message: "Unauthorized: Invalid token" });
    }
  };
};

module.exports = authMiddleware;