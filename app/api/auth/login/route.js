import { users } from "@/lib/users";
import { generateToken } from "@/lib/jwt";

export async function POST(req) {
  const { email, password } = await req.json();

  const user = users.find(
    (u) => u.email === email && u.password === password
  );

  if (!user) {
    return Response.json(
      { error: "Invalid credentials" },
      { status: 401 }
    );
  }

  const token = generateToken(user);

  return Response.json({
    token,
    role: user.role,
  });
}