// the login library handles every /api/auth/... address (login, logout, GitHub return, session)
import { handlers } from "@/auth"; // the ready-made login handlers

export const { GET, POST } = handlers; // use them for GET and POST requests
