"use client"

import { Button } from '@/components/ui/button'
import { signIn } from '@/lib/auth-client'
import { FaGoogle, FaGithub } from 'react-icons/fa'
import { useState } from 'react'
import Link from 'next/link'

const SigninPage = () => {
    const [loading, setLoading] = useState(false);

    const handleSignin = async (provider: 'google' | 'github') => {
        setLoading(true);
        const {error} = await signIn.social({
            provider: provider,
            callbackURL: "/"
        });
        if(error){
            console.error("Sign-in failed:", error.message);
            setLoading(false);
        }
    }

    return (
        <section className='flex min-h-screen bg-zinc-50 dark:bg-transparent px-4 py-16 md:py-32 '>
            <div className='bg-card m-auto h-fit w-full max-w-sm rounded-[calc(var(--radius)+.125rem)] border p-0.5 shadow-md dark:[--color-muted:var(--color-zinc-900)] '>
                <div className='p-6 pb-6'>
                    <div>
                        <Link href={"/"}>
                            <h1 className='text-2xl text-center font-bold mb-2'>Syncpoint</h1>
                        </Link>
                        <p className="text-lg text-center">Sign in or create an account to continue</p>
                    </div>

                    <div className='mt-7 grid grid-cols-1 gap-3'>
                        <Button variant='outline' disabled={loading}
                         className='w-full disabled:cursor-not-allowed disabled:pointer-events-auto' 
                         onClick={() => handleSignin('google')}>
                            <FaGoogle className='mr-2 h-4 w-4' />
                            Sign in with Google
                        </Button>
                        <Button variant='outline'  disabled={loading}
                         className='w-full disabled:cursor-not-allowed disabled:pointer-events-auto' 
                         onClick={() => handleSignin('github')}>
                            <FaGithub className='mr-2 h-4 w-4' />
                            Sign in with GitHub
                        </Button>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default SigninPage;