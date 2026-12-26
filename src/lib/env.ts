import { createEnv } from "@t3-oss/env-nextjs";
import { z } from "zod";

export const env = createEnv({
    server: {
        GOOGLE_CLIENT_ID: z.string().min(1),
        GOOGLE_CLIENT_SECRET: z.string().min(1),
        GITHUB_CLIENT_ID: z.string().min(1),
        GITHUB_CLIENT_SECRET: z.string().min(1),
    },

    experimental__runtimeEnv: process.env,
});


/*
This validates environment variables using T3 Env and Zod.
server lists variables that only server code can access, here the Google and GitHub OAuth credentials.
z.string().min(1) means each one must exist and can't be an empty string.
experimental__runtimeEnv: process.env tells it to read the values from process.env.
env is the result, so you write env.GOOGLE_CLIENT_ID with type safety and autocomplete.
if a key is missing, you get a clear error as soon as this file loads, not a confusing login failure later.
*/