import { getCurrentUser } from "./session";

// every API error has the same shape: { "error": "message" }
export function fail(error: string, status: number, details?: Record<string, string>) {
  return Response.json(details ? { error, details } : { error }, { status });
}

// a route handler: the request, plus the [id] from the URL on dynamic routes
type RouteHandler = (request: Request, context: { params: Promise<Record<string, string>> }) => Promise<Response>;

// wraps a route handler so an unexpected crash returns a JSON 500, never a stack trace
export function handler(fn: RouteHandler): RouteHandler {
  return async (request, context) => {
    try {
      return await fn(request, context);
    } catch (error) {
      console.error(error); // full error in the server log only
      return fail("Something went wrong on the server.", 500);
    }
  };
}

// 401 if not logged in, 403 if logged in with the wrong role, otherwise the user
export async function apiUser(roles?: string[]) {
  const user = await getCurrentUser();
  if (!user) return { response: fail("You need to log in.", 401) };
  if (roles && !roles.includes(user.role)) return { response: fail("You are not allowed to do this.", 403) };
  return { user };
}

// request body as JSON, or null when it isn't valid JSON
export async function readJson(request: Request): Promise<unknown> {
  return request.json().catch(() => null);
}
