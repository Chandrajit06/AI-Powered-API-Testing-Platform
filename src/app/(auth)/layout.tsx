import { auth } from '@/lib/auth';
import { headers } from 'next/headers';
import { redirect } from 'next/navigation';
import React from 'react';

const AuthLayout = async ({children}: {children: React.ReactNode}) => {

    const session = await auth.api.getSession({
        headers: await headers()
    })
    if(session){
        redirect("/");
    }
    return (
        <div>
            {children}
        </div>
    )
}

export default AuthLayout;


/*
This layout stops logged-in users from seeing the sign-in pages. It checks for a session on the server and, if there is one, redirects to /
headers() passes the request's cookies to Better Auth, so it can tell who the user is.
getSession returns the session and user, or null if not logged in.
*/