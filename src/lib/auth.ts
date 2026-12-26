import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import db from "@/lib/db";
import { env } from "@/lib/env"

export const auth = betterAuth({
    database: prismaAdapter(db, {
        provider: "postgresql", 
    }),

    socialProviders:{
        google:{
            clientId: env.GOOGLE_CLIENT_ID,
            clientSecret: env.GOOGLE_CLIENT_SECRET
        },
        github:{
            clientId: env.GITHUB_CLIENT_ID,
            clientSecret: env.GITHUB_CLIENT_SECRET
        },
    }
});


/*
This is main Better Auth configuration, the auth object that API route imports.
database: prismaAdapter(...) stores users, sessions and accounts in PostgreSQL through Prisma.
socialProviders enables "Sign in with Google" and "Sign in with GitHub", using the credentials you validated in env.
It's the rulebook: where to keep the records and which ID cards (Google or GitHub) to accept.
*/