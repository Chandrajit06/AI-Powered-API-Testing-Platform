import { createAuthClient } from "better-auth/react"

export const authClient = createAuthClient({
    baseURL: "http://localhost:3000"
})

export const { signIn, signUp, useSession } = authClient;


/*
This creates the Better Auth client, which lets React components talk to auth API.
baseURL is where it sends requests
useSession is a hook that gives you the current user and a loading state.
*/