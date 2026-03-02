'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { loginSchema, loginOtpSchema } from '@/lib/validations/auth';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import {
    Field,
    FieldDescription,
    FieldGroup,
    FieldLabel,
    FieldSeparator,
} from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import Link from 'next/link';
import { AlertCircle, MailCheck, LockKeyhole } from 'lucide-react';

export function LoginForm({ className, ...props }) {
    const [step, setStep] = useState(1);
    const [loginData, setLoginData] = useState({});

    // Step 1 Form (Credentials)
    const {
        register: registerLogin,
        handleSubmit: handleSubmitLogin,
        formState: { errors: errorsLogin },
    } = useForm({
        resolver: zodResolver(loginSchema),
        defaultValues: {
            email: '',
            password: '',
        },
    });

    // Step 2 Form (OTP)
    const {
        register: registerOtp,
        handleSubmit: handleSubmitOtp,
        formState: { errors: errorsOtp },
    } = useForm({
        resolver: zodResolver(loginOtpSchema),
    });

    const onLoginSubmit = (data) => {
        setLoginData(data);
        setStep(2); // Move to OTP step
    };

    const onOtpSubmit = (data) => {
        const finalPayload = { ...loginData, ...data };
        console.log('Final Login Payload:', finalPayload);
        alert('Login Secure! Check console for payload.');
    };

    const handleBack = () => {
        setStep(1);
    };

    return (
        <div className={cn('flex flex-col gap-6', className)} {...props}>
            <Card className="border-border/50 shadow-xl bg-card/80 backdrop-blur-sm">
                <CardHeader className="text-center pb-2">
                    <div className="flex justify-center mb-4">
                        {step === 1 && (
                            <div className="p-3 bg-primary/20 rounded-full text-primary shadow-inner">
                                <LockKeyhole className="w-6 h-6" />
                            </div>
                        )}
                        {step === 2 && (
                            <div className="p-3 bg-primary/20 rounded-full text-primary shadow-inner">
                                <MailCheck className="w-6 h-6" />
                            </div>
                        )}
                    </div>
                    <CardTitle className="text-2xl font-display">
                        {step === 1 ? 'Welcome back' : 'Security Verification'}
                    </CardTitle>
                    <CardDescription className="text-sm">
                        {step === 1
                            ? 'Sign in to your Nova Vault account'
                            : 'Enter the 6-digit OTP sent to your email'}
                    </CardDescription>
                </CardHeader>
                <CardContent className="pt-4">
                    <FieldGroup className="gap-5">
                        {/* STEP 1: CREDENTIALS */}
                        {step === 1 && (
                            <form
                                onSubmit={handleSubmitLogin(onLoginSubmit)}
                                className="space-y-4 animate-in fade-in slide-in-from-left-4 duration-300"
                            >
                                <Field>
                                    <Button
                                        variant="outline"
                                        type="button"
                                        className="h-11 w-full"
                                    >
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            viewBox="0 0 24 24"
                                            className="w-5 h-5 mr-2"
                                        >
                                            <path
                                                d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701"
                                                fill="currentColor"
                                            />
                                        </svg>
                                        Login with Apple
                                    </Button>
                                    <Button
                                        variant="outline"
                                        type="button"
                                        className="h-11 w-full mt-3"
                                    >
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            viewBox="0 0 24 24"
                                            className="w-5 h-5 mr-2"
                                        >
                                            <path
                                                d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z"
                                                fill="currentColor"
                                            />
                                        </svg>
                                        Login with Google
                                    </Button>
                                </Field>
                                <FieldSeparator className="*:data-[slot=field-separator-content]:bg-background/80 text-muted-foreground my-2">
                                    Or continue with email
                                </FieldSeparator>
                                <Field>
                                    <FieldLabel htmlFor="email">
                                        Email
                                    </FieldLabel>
                                    <Input
                                        id="email"
                                        type="email"
                                        placeholder="name@example.com"
                                        className={cn(
                                            'bg-background/50',
                                            errorsLogin.email &&
                                                'border-destructive focus-visible:ring-destructive',
                                        )}
                                        {...registerLogin('email')}
                                    />
                                    {errorsLogin.email && (
                                        <p className="text-xs text-destructive mt-1.5 flex items-center gap-1">
                                            <AlertCircle className="w-3 h-3" />{' '}
                                            {errorsLogin.email.message}
                                        </p>
                                    )}
                                </Field>
                                <Field>
                                    <div className="flex items-center justify-between">
                                        <FieldLabel htmlFor="password">
                                            Password
                                        </FieldLabel>
                                        <Link
                                            href="#"
                                            className="text-xs text-zinc-400 hover:text-white underline-offset-4 hover:underline transition-colors"
                                        >
                                            Forgot your password?
                                        </Link>
                                    </div>
                                    <Input
                                        id="password"
                                        type="password"
                                        placeholder="••••••••"
                                        className={cn(
                                            'bg-background/50',
                                            errorsLogin.password &&
                                                'border-destructive focus-visible:ring-destructive',
                                        )}
                                        {...registerLogin('password')}
                                    />
                                    {errorsLogin.password && (
                                        <p className="text-xs text-destructive mt-1.5 flex items-center gap-1">
                                            <AlertCircle className="w-3 h-3" />{' '}
                                            {errorsLogin.password.message}
                                        </p>
                                    )}
                                </Field>

                                <div className="pt-4 flex flex-col gap-3">
                                    <Button
                                        type="submit"
                                        className="w-full text-md h-11 nova-gradient border-0"
                                    >
                                        Sign In
                                    </Button>
                                    <div className="text-center mt-2 text-sm text-zinc-400">
                                        Don&apos;t have an account?{' '}
                                        <Link
                                            href="/signup"
                                            className="hover:text-white underline underline-offset-4 transition-colors"
                                        >
                                            Sign up
                                        </Link>
                                    </div>
                                </div>
                            </form>
                        )}

                        {/* STEP 2: OTP */}
                        {step === 2 && (
                            <form
                                onSubmit={handleSubmitOtp(onOtpSubmit)}
                                className="space-y-4 animate-in fade-in slide-in-from-right-4 duration-300"
                            >
                                <Field className="flex flex-col items-center py-4">
                                    <FieldLabel htmlFor="otp" className="mb-4">
                                        Enter OTP Code
                                    </FieldLabel>
                                    <Input
                                        id="otp"
                                        type="text"
                                        placeholder="000000"
                                        className={cn(
                                            'text-center text-2xl tracking-[0.5em] font-medium w-full max-w-[240px] h-14 bg-background/50',
                                            errorsOtp.otp &&
                                                'border-destructive focus-visible:ring-destructive',
                                        )}
                                        maxLength={6}
                                        {...registerOtp('otp')}
                                    />
                                    {errorsOtp.otp && (
                                        <p className="text-xs text-destructive mt-3 flex items-center gap-1">
                                            <AlertCircle className="w-3 h-3" />{' '}
                                            {errorsOtp.otp.message}
                                        </p>
                                    )}
                                    <FieldDescription className="text-center mt-4 max-w-xs">
                                        Please confirm it's you by entering the
                                        code we sent to your email.
                                    </FieldDescription>
                                </Field>

                                <div className="pt-2 flex flex-col gap-3">
                                    <Button
                                        type="submit"
                                        className="w-full text-md h-11 nova-gradient border-0"
                                    >
                                        Verify & Login
                                    </Button>
                                    <Button
                                        type="button"
                                        variant="outline"
                                        onClick={handleBack}
                                        className="w-full h-11"
                                    >
                                        Back
                                    </Button>
                                </div>
                            </form>
                        )}
                    </FieldGroup>
                </CardContent>
            </Card>

            {step === 1 && (
                <p className="px-6 text-center text-xs text-zinc-400 leading-relaxed">
                    By clicking continue, you agree to our{' '}
                    <a
                        href="#"
                        className="hover:text-white underline underline-offset-4 transition-colors"
                    >
                        Terms of Service
                    </a>{' '}
                    and{' '}
                    <a
                        href="#"
                        className="hover:text-white underline underline-offset-4 transition-colors"
                    >
                        Privacy Policy
                    </a>
                    .
                </p>
            )}
        </div>
    );
}
