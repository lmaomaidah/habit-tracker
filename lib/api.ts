import { getCurrentUser } from "./session"; // gets the logged-in user

// sends back an error in the same shape every time: { "error": "message" }
export function fail(error: string, status: number, details?: Record<string, string>) { // error text, status code, and optional extra info
  return Response.json(details ? { error, details } : { error }, { status }); // build the JSON error reply
} // end of fail

// the shape of an API function: it gets the request and the [id] from the web address
type RouteHandler = (request: Request, context: { params: Promise<Record<string, string>> }) => Promise<Response>; // describes an API function

// wraps an API function so if it crashes, we send a clean error instead of showing the crash
export function handler(fn: RouteHandler): RouteHandler { // fn is the real API function
  return async (request, context) => { // the new wrapped function
    try { // try to run the real function
      return await fn(request, context); // run it and return its reply
    } catch (error) { // if it crashed
      console.error(error); // print the full error in the server log only
      return fail("Something went wrong on the server.", 500); // send a simple error to the user
    } // end of try/catch
  }; // end of wrapped function
} // end of handler

// checks who is calling the API: 401 if not logged in, 403 if wrong role, otherwise the user
export async function apiUser(roles?: string[]) { // roles = who is allowed (empty means anyone logged in)
  const user = await getCurrentUser(); // get the logged-in user
  if (!user) return { response: fail("You need to log in.", 401) }; // not logged in
  if (roles && !roles.includes(user.role)) return { response: fail("You are not allowed to do this.", 403) }; // wrong role
  return { user }; // allowed: give back the user
} // end of apiUser

// reads the request body as JSON, or gives null if it isn't valid JSON
export async function readJson(request: Request): Promise<unknown> { // request is what the caller sent
  return request.json().catch(() => null); // try to read JSON, give null on failure
} // end of readJson
