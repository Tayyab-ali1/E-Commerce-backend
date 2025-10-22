export const getadmindetail = (req, res) => {
  try {
    const adminData = req.admin; // from JWT middleware

    if (!adminData || !adminData.email) {
      return res.status(400).json({
        message: "Error fetching admin detail from request",
      });
    }

    // Example: Return the decoded admin data
    res.status(200).json({
      message: "Admin details fetched successfully",
      admin: adminData,
    });
  } catch (error) {
    console.error("Error in getadmindetail:", error);
    res.status(500).json({
      message: "Server error fetching admin details",
    });
  }
};
export const logout = (req, res) => {
  try {
    res.clearCookie("token", {
      httpOnly: true,
      secure: true, // set to true if you're using HTTPS
      sameSite: "none", // adjust depending on your CORS setup
    });
    res.status(200).json({
      message: "User successfully logged out",
    });
  } catch (error) {
    console.log("Error in admin logout: " + error);
    res.status(500).json({ message: "Logout failed" });
  }
};
