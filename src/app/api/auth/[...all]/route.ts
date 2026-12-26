import { auth } from "@/lib/auth";
import { toNextJsHandler } from "better-auth/next-js";

export const { POST, GET } = toNextJsHandler(auth);

/*
This sets up the API route for Better Auth, every auth request arrives at this, and Better Auth handles it.
toNextJsHandler(auth) converts auth config into the handler format Next.js expects.
Exporting GET and POST sends requests under /api/auth/* (sign up, sign in, sign out, get session, OAuth callbacks) to Better Auth.
*/