import jsonwebtoken from "jsonwebtoken";

export const generateAccessToken = (user) => {
  return jsonwebtoken.sign({ id: user._id }, process.env.ACCESS_TOKEN_SECRET, {
    expiresIn: "15m",
  });
};

export const generateRefreshToken = (user) => {
  return jsonwebtoken.sign({ id: user._id }, process.env.REFRESH_TOKEN_SECRET, {
    expiresIn: "7d",
  });
};

// export default { generateAccessToken, generateRefreshToken };
