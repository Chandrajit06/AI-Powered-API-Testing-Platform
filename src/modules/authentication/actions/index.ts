"use server"

import { auth } from "@/lib/auth";
import db from "@/lib/db";
import { headers } from "next/headers";
import { cache } from "react";


export const getCurrentUser = cache( async () => {
    try{
        const session = await auth.api.getSession({
            headers: await headers(),
        })
        if(!session?.user?.id)
            return null;

        const user = await db.user.findUnique({
            where: { id: session.user.id },
            select: {
                id: true,
                name: true,
                email: true,
                image: true,
                createdAt: true,
                updatedAt: true,
            }
        })
        return user;
    }
    catch(error){
        console.error("Error while fetching current user", error);
        return null;
    }
})


/*
This is a Next.js server action that returns the currently logged-in user, or null if there isn't one.
"use server" makes this code run only on the server. It also means client components can call the exported function directly.
cache(...) is React's per-request memoization. If several server components call getCurrentUser() during one render, the lookup runs only once and the result is reused. It doesn't persist across requests.
auth.api.getSession(...) reads the request headers (which carry the session cookie) to check who is logged in
No session? It returns null immediately.
db.user.findUnique(...) fetches that user from the database. where{...} tells prisma which specific user to fetch from db and select picks only the listed fields.
*/