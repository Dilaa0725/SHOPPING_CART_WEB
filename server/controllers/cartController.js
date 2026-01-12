import User from "../models/User.js";

// Update User Cart : POST /api/cart/update
export const updateCart = async (req, res) => {
  try {
    const { cartItems } = req.body; // expect frontend to send { cartItems }

    if (!cartItems) {
      return res
        .status(400)
        .json({ success: false, message: "Cart items are required" });
    }

    const user = await User.findById(req.userId); // use id from middleware
    if (!user) {
      return res
        .status(404)
        .json({ success: false, message: "User not found" });
    }

    user.cartItems = cartItems;
    await user.save();

    res.json({
      success: true,
      message: "Cart updated successfully",
      cartItems: user.cartItems,
    });
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ success: false, message: error.message });
  }
};
