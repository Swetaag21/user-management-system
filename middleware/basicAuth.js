module.exports = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json({ message: "No auth header" });
  }

  const base64 = authHeader.split(" ")[1];
  const decoded = Buffer.from(base64, "base64").toString();
  const [user, pass] = decoded.split(":");

  if (
    user === process.env.BASIC_USER &&
    pass === process.env.BASIC_PASS
  ) {
    next();
  } else {
    res.status(401).json({ message: "Invalid credentials" });
  }
};