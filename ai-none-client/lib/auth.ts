import { cookies } from "next/headers";
import jwt, { JwtPayload } from "jsonwebtoken";

type User = JwtPayload & {
  id: string;
  name: string;
  email: string;
};

export async function getUser(): Promise<User | null> {
  const token = (await cookies()).get("token")?.value;

  if (!token || !process.env.SECRET_KEY) return null;

  try {
    return jwt.verify(token, process.env.SECRET_KEY) as User;
  } catch {
    return null;
  }
}

// export const myName = async () => {
//   const user = await getUser();
//   return user?.name;
// };
