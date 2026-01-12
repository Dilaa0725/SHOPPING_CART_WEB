import jwt from "jsonwebtoken";

const authSeller = async (req, res, next) => {
  try {
    const { sellerToken } = req.cookies;

    if (!sellerToken) {
      return res.json({
        success: false,
        message: "No authentication token, authorization denied",
      });
    }

    // Use sellerToken instead of undefined "token"
    const tokenDecode = jwt.verify(sellerToken, process.env.JWT_SECRET);

    if (tokenDecode.email === process.env.SELLER_EMAIL) {
      // Optionally attach decoded info to request
      req.seller = tokenDecode;
      return next();
    } else {
      return res.json({
        success: false,
        message: "Token verification failed, authorization denied",
      });
    }
  } catch (error) {
    return res.json({ success: false, message: error.message });
  }
};

export default authSeller;
