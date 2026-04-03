import { verifyToken } from "@/lib/jwt";

export async function GET(req) {
  const authHeader = req.headers.get("authorization");

  if (!authHeader) {
    return Response.json({ error: "No token" }, { status: 401 });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = verifyToken(token);

    let message = "";

    if (decoded.role === "super_admin") {
      message = "Welcome Super Admin";
    } else if (decoded.role === "admin") {
      message = "Welcome Admin";
    } else if (decoded.role === "teacher") {
      message = "Welcome Teacher";
    } else {
      message = "Welcome Student";
    }

    return Response.json({
      message,
      email: decoded.email,
      role: decoded.role,
    });

  } catch (err) {
    return Response.json({ error: "Invalid token" }, { status: 401 });
  }
}