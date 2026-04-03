import jwt from "jsonwebtoken";

const SECRET = "mysecret";

export function generateToken(user) {
  return jwt.sign(
    { email: user.email, role: user.role },
    SECRET,
    { expiresIn: "1h" }
  );
}

export function verifyToken(token) {
  return jwt.verify(token, SECRET);
}