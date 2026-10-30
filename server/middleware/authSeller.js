import jwt from "jsonwebtoken";

const authSeller = (req, res, next) => {
  const token = req.cookies?.sellerToken;
  if (!token) {
    return res.status(401).json({ success: false, message: "Not Authorized" });
  }

  try {
    const decoded = jwt.verify(token, process.env.SECRET_KEY);
    if (decoded.email === process.env.SELLER_EMAIL) {
      next();
    } else {
      return res.status(403).json({ success: false, message: "Forbidden" });
    }
  } catch (error) {
    console.log(error.message);

    return res
      .status(401)
      .json({ success: false, message: "Invalid or expired token" });
  }
};

export default authSeller;
