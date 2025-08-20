import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { signIn } from "@/app/utils/auth";
import * as React from "react";
import type { SVGProps } from "react";
import { SubmitButtons } from "../general/SubmitButtons";
import { auth } from "@/app/utils/auth";
import { redirect } from "next/navigation";
const Google = (props: SVGProps<SVGSVGElement>) => <svg width="1em" height="1em" viewBox="0 0 256 262" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid" {...props}><path d="M255.878 133.451c0-10.734-.871-18.567-2.756-26.69H130.55v48.448h71.947c-1.45 12.04-9.283 30.172-26.69 42.356l-.244 1.622 38.755 30.023 2.685.268c24.659-22.774 38.875-56.282 38.875-96.027" fill="#4285F4" /><path d="M130.55 261.1c35.248 0 64.839-11.605 86.453-31.622l-41.196-31.913c-11.024 7.688-25.82 13.055-45.257 13.055-34.523 0-63.824-22.773-74.269-54.25l-1.531.13-40.298 31.187-.527 1.465C35.393 231.798 79.49 261.1 130.55 261.1" fill="#34A853" /><path d="M56.281 156.37c-2.756-8.123-4.351-16.827-4.351-25.82 0-8.994 1.595-17.697 4.206-25.82l-.073-1.73L15.26 71.312l-1.335.635C5.077 89.644 0 109.517 0 130.55s5.077 40.905 13.925 58.602l42.356-32.782" fill="#FBBC05" /><path d="M130.55 50.479c24.514 0 41.05 10.589 50.479 19.438l36.844-35.974C195.245 12.91 165.798 0 130.55 0 79.49 0 35.393 29.301 13.925 71.947l42.211 32.783c10.59-31.477 39.891-54.251 74.414-54.251" fill="#EB4335" /></svg>;
const Twitch = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" xmlSpace="preserve" viewBox="0 0 2400 2800" width="1em" height="1em" {...props}><path fill="#fff" d="m2200 1300-400 400h-400l-350 350v-350H600V200h1600z" /><g fill="#9146ff"><path d="M500 0 0 500v1800h600v500l500-500h400l900-900V0H500zm1700 1300-400 400h-400l-350 350v-350H600V200h1600v1100z" /><path d="M1700 550h200v600h-200zm-550 0h200v600h-200z" /></g></svg>;
const YouTube = (props: SVGProps<SVGSVGElement>) => <svg viewBox="0 0 256 180" width="1em" height="1em" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid" {...props}><path d="M250.346 28.075A32.18 32.18 0 0 0 227.69 5.418C207.824 0 127.87 0 127.87 0S47.912.164 28.046 5.582A32.18 32.18 0 0 0 5.39 28.24c-6.009 35.298-8.34 89.084.165 122.97a32.18 32.18 0 0 0 22.656 22.657c19.866 5.418 99.822 5.418 99.822 5.418s79.955 0 99.82-5.418a32.18 32.18 0 0 0 22.657-22.657c6.338-35.348 8.291-89.1-.164-123.134Z" fill="red" /><path fill="#FFF" d="m102.421 128.06 66.328-38.418-66.328-38.418z" /></svg>;

export async function LoginForm() {

    const session = await auth();

    if(session?.user) {
        return redirect('/')
    }

    return (
        <div className='flex flex-col gap-6'>
            <Card>
                <CardHeader className='text-center'>
                    <CardTitle className='text-xl'>Welcome Back</CardTitle>
                    {/* <CardDescription>Login with Google</CardDescription> */}
                </CardHeader>
                <CardContent>
                    <div className='flex flex-col gap-4'>
                        <form action={async () => {
                            "use server"

                            await signIn("google", {
                                redirectTo: '/'
                            })
                        }}
                        >
                            {/* <Button className='w-full' variant='outline'>
                                <Google className='size-4' />
                                Login with Google
                            </Button> */}
                            <SubmitButtons text={"Login with Google"} variant={"outline"} width={"w-full"} icon={<Google/>} />
                        </form>
                        <form>
                            <SubmitButtons text={"Login with Youtube"} variant={"outline"} width={"w-full"} icon={<YouTube />} />
                        </form>
                                            <form>
                            <SubmitButtons text={"Login with Twitch"} variant={"outline"} width={"w-full"} icon={<Twitch />} />
                        </form>
                    </div>
                </CardContent>
            </Card>
            <div className='text-center text-xs text-muted-foreground text-balance'>
                By Clicking continue, you agree to our terms and service and privacy policy.
            </div>
        </div>
    )
}