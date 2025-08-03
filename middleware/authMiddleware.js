import jsonwebtoken from "jsonwebtoken";

const authenticate = (req, res, next) => {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1]; // Bearer token

  if (!token) return res.status(401).json({ message: "Access token missing" });

  jsonwebtoken.verify(token, process.env.ACCESS_TOKEN_SECRET, (err, user) => {
    if (err) return res.status(403).json({ message: "Invalid token" });
    // req.user = {id:35353};
    // req.user.id = 23423;
    req.user = user; // data for next middleware or controller

    next();
  });
};

export default authenticate;
