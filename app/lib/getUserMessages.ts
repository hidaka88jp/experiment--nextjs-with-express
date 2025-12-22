import { cookies } from "next/headers";

export type Message = {
  id: number;
  message: string;
  userId: number;
  createdAt: string;
  updatedAt: string;
};

export async function getUserMessages(): Promise<Message[] | null> {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("session_token");

    if (!token) return null; // unlogged-in

    const res = await fetch(process.env.INTERNAL_MESSAGES_USER_URL!, {
      method: "GET",
      headers: {
        Authorization: token.value,
      },
      cache: "no-store",
    });

    // Session Token Expired
    if (res.status === 401) {
      return null;
    }

    // Other errors
  if (!res.ok) {
    throw new Error(`Failed to fetch messages: ${res.status}`);
  }

    return res.json();
  } catch (err) {
    console.error("getUserMessages error:", err);
    return [];
  }
}
