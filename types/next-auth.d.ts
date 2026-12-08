// tells TypeScript that our login session also has the user's id and role
import "next-auth"; // load the login library's types so we can add to them
import "next-auth/jwt"; // load the login cookie's types so we can add to them

declare module "next-auth" { // add to the login library's types
  interface Session { // the session (who is logged in)
    user: { id: string; role: string; name?: string | null; email?: string | null }; // the user now has id and role
  } // end of Session
} // end of module

declare module "next-auth/jwt" { // add to the login cookie's types
  interface JWT { // the cookie data
    role?: string; // the cookie can now hold the role
  } // end of JWT
} // end of module
