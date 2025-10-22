import jwt from "jsonwebtoken";

const adminjwtverify = (req, res, next) => {
  try {
    // Get the token from cookies
    const token = req.cookies?.token; // change 'accessToken' to your cookie name

    if (!token) {
      return res.status(401).json({
        message: "Access token required",
      });
    }

    // Verify the token
    const jwtdecode = jwt.verify(token, process.env.JWT_SECRET);

    if (!jwtdecode) {
      return res.status(403).json({
        message: "Invalid access token",
      });
    }

    // Attach decoded data to request
    req.admin = jwtdecode;
    next();
  } catch (error) {
    console.error("JWT verification error:", error);
    res.status(500).json({
      message: "Server error in admin auth",
    });
  }
};

export default adminjwtverify;
