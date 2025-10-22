import User from "../model/Usermodel.js";
import apiresponse from "../utils/apiresponse.js";

export const getcurrentuser = async (req, res) => {
  try {
    const user = req.user;
    res
      .status(200)
      .json(new apiresponse(200, { user }, "fetch user detail successfully "));
  } catch (error) {
  res.status(500).json({
    message: "server error while fetching user detail",
  });}
};
