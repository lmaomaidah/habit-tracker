// Auth.js handles /api/auth/* (sign in, sign out, GitHub callback, session)
import { handlers } from "@/auth";

export const { GET, POST } = handlers;
