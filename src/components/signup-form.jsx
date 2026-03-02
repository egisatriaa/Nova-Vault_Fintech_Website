'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
    signupStartSchema,
    signupOtpSchema,
    signupPinSchema,
} from '@/lib/validations/auth';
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
} from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import Link from 'next/link';
import { ShieldCheck, MailCheck, AlertCircle } from 'lucide-react';

export function SignupForm({ className, ...props }) {
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({});

    // Step 1 Form
    const {
        register: registerStart,
        handleSubmit: handleSubmitStart,
        formState: { errors: errorsStart },
    } = useForm({
        resolver: zodResolver(signupStartSchema),
        defaultValues: {
            name: '',
            phone: '',
            email: '',
            password: '',
            confirmPassword: '',
        },
    });

    // Step 2 Form (OTP)
    const {
        register: registerOtp,
        handleSubmit: handleSubmitOtp,
        formState: { errors: errorsOtp },
    } = useForm({
        resolver: zodResolver(signupOtpSchema),
    });

    // Step 3 Form (PIN)
    const {
        register: registerPin,
        handleSubmit: handleSubmitPin,
        formState: { errors: errorsPin },
    } = useForm({
        resolver: zodResolver(signupPinSchema),
    });

    const onStartSubmit = (data) => {
        setFormData((prev) => ({ ...prev, ...data }));
        setStep(2);
    };

    const onOtpSubmit = (data) => {
        setFormData((prev) => ({ ...prev, ...data }));
        setStep(3);
    };

    const onPinSubmit = (data) => {
        const finalData = { ...formData, ...data };
        console.log('Final Registration Data:', finalData);
        alert('Registration Complete! Check console for payload.');
    };

    const handleBack = () => {
        setStep((prev) => Math.max(prev - 1, 1));
    };

    return (
        <div className={cn('flex flex-col gap-6', className)} {...props}>
            <Card className="border-border/50 shadow-xl bg-card/80 backdrop-blur-sm">
                <CardHeader className="text-center pb-2">
                    <div className="flex justify-center mb-4">
                        {step === 2 && (
                            <div className="p-3 bg-primary/20 rounded-full text-primary shadow-inner">
                                <MailCheck className="w-6 h-6" />
                            </div>
                        )}
                        {step === 3 && (
                            <div className="p-3 bg-primary/20 rounded-full text-primary shadow-inner">
                                <ShieldCheck className="w-6 h-6" />
                            </div>
                        )}
                    </div>
                    <CardTitle className="text-2xl font-display">
                        {step === 1 && 'Registration'}
                        {step === 2 && 'Verification'}
                        {step === 3 && 'Setup Security'}
                    </CardTitle>
                    <CardDescription className="text-sm">
                        {step === 1 &&
                            'Step 1 of 3: Enter your personal details'}
                        {step === 2 &&
                            'Step 2 of 3: Enter the OTP sent to your email/phone'}
                        {step === 3 &&
                            'Step 3 of 3: Create a 6-digit transaction PIN'}
                    </CardDescription>
                </CardHeader>
                <CardContent className="pt-4">
                    <FieldGroup className="gap-5">
                        {/* STEP 1 */}
                        {step === 1 && (
                            <form
                                onSubmit={handleSubmitStart(onStartSubmit)}
                                className="space-y-4 animate-in fade-in slide-in-from-right-4 duration-300"
                            >
                                <Field>
                                    <FieldLabel htmlFor="name">
                                        Full Name
                                    </FieldLabel>
                                    <Input
                                        id="name"
                                        type="text"
                                        placeholder="John Doe"
                                        className={cn(
                                            'bg-background/50',
                                            errorsStart.name &&
                                                'border-destructive focus-visible:ring-destructive',
                                        )}
                                        {...registerStart('name')}
                                    />
                                    {errorsStart.name && (
                                        <p className="text-xs text-destructive mt-1.5 flex items-center gap-1">
                                            <AlertCircle className="w-3 h-3" />{' '}
                                            {errorsStart.name.message}
                                        </p>
                                    )}
                                </Field>

                                <Field>
                                    <FieldLabel htmlFor="phone">
                                        Phone Number
                                    </FieldLabel>
                                    <div className="flex">
                                        <div className="flex items-center justify-center px-4 bg-muted/50 border border-input border-r-0 rounded-l-md text-sm font-medium text-muted-foreground whitespace-nowrap">
                                            +62
                                        </div>
                                        <Input
                                            id="phone"
                                            type="tel"
                                            placeholder="812 3456 7890"
                                            className={cn(
                                                'bg-background/50 rounded-l-none pl-3 focus-visible:z-10',
                                                errorsStart.phone &&
                                                    'border-destructive focus-visible:ring-destructive',
                                            )}
                                            {...registerStart('phone')}
                                        />
                                    </div>
                                    {errorsStart.phone && (
                                        <p className="text-xs text-destructive mt-1.5 flex items-center gap-1">
                                            <AlertCircle className="w-3 h-3" />{' '}
                                            {errorsStart.phone.message}
                                        </p>
                                    )}
                                </Field>

                                <Field>
                                    <FieldLabel htmlFor="email">
                                        Email
                                    </FieldLabel>
                                    <Input
                                        id="email"
                                        type="email"
                                        placeholder="m@example.com"
                                        className={cn(
                                            'bg-background/50',
                                            errorsStart.email &&
                                                'border-destructive focus-visible:ring-destructive',
                                        )}
                                        {...registerStart('email')}
                                    />
                                    {errorsStart.email && (
                                        <p className="text-xs text-destructive mt-1.5 flex items-center gap-1">
                                            <AlertCircle className="w-3 h-3" />{' '}
                                            {errorsStart.email.message}
                                        </p>
                                    )}
                                </Field>

                                <Field>
                                    <div className="grid grid-cols-2 gap-4">
                                        <Field>
                                            <FieldLabel htmlFor="password">
                                                Password
                                            </FieldLabel>
                                            <Input
                                                id="password"
                                                type="password"
                                                placeholder="••••••••"
                                                className={cn(
                                                    'bg-background/50',
                                                    errorsStart.password &&
                                                        'border-destructive focus-visible:ring-destructive',
                                                )}
                                                {...registerStart('password')}
                                            />
                                        </Field>
                                        <Field>
                                            <FieldLabel htmlFor="confirmPassword">
                                                Confirm Password
                                            </FieldLabel>
                                            <Input
                                                id="confirmPassword"
                                                type="password"
                                                placeholder="••••••••"
                                                className={cn(
                                                    'bg-background/50',
                                                    errorsStart.confirmPassword &&
                                                        'border-destructive focus-visible:ring-destructive',
                                                )}
                                                {...registerStart(
                                                    'confirmPassword',
                                                )}
                                            />
                                        </Field>
                                    </div>
                                    {(errorsStart.password ||
                                        errorsStart.confirmPassword) && (
                                        <div className="text-xs text-destructive mt-1.5 flex flex-col gap-1">
                                            {errorsStart.password && (
                                                <p className="flex items-center gap-1">
                                                    <AlertCircle className="w-3 h-3" />{' '}
                                                    {
                                                        errorsStart.password
                                                            .message
                                                    }
                                                </p>
                                            )}
                                            {errorsStart.confirmPassword && (
                                                <p className="flex items-center gap-1">
                                                    <AlertCircle className="w-3 h-3" />{' '}
                                                    {
                                                        errorsStart
                                                            .confirmPassword
                                                            .message
                                                    }
                                                </p>
                                            )}
                                        </div>
                                    )}
                                </Field>

                                <div className="pt-4 flex flex-col gap-3">
                                    <Button
                                        type="submit"
                                        className="w-full text-md h-11 nova-gradient border-0"
                                    >
                                        Continue
                                    </Button>
                                    <div className="text-center mt-2 text-sm text-zinc-400">
                                        Already have an account?{' '}
                                        <Link
                                            href="/login"
                                            className="hover:text-white underline underline-offset-4 transition-colors"
                                        >
                                            Sign in
                                        </Link>
                                    </div>
                                </div>
                            </form>
                        )}

                        {/* STEP 2 */}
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
                                        We sent a 6-digit code to your
                                        registered email and phone number.
                                    </FieldDescription>
                                </Field>

                                <div className="pt-2 flex flex-col gap-3">
                                    <Button
                                        type="submit"
                                        className="w-full text-md h-11 nova-gradient border-0"
                                    >
                                        Verify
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

                        {/* STEP 3 */}
                        {step === 3 && (
                            <form
                                onSubmit={handleSubmitPin(onPinSubmit)}
                                className="space-y-4 animate-in fade-in slide-in-from-right-4 duration-300"
                            >
                                <Field className="flex flex-col items-center py-4">
                                    <FieldLabel htmlFor="pin" className="mb-4">
                                        6-digit Transaction PIN
                                    </FieldLabel>
                                    <Input
                                        id="pin"
                                        type="password"
                                        placeholder="••••••"
                                        className={cn(
                                            'text-center text-3xl tracking-[0.5em] w-full max-w-[240px] h-14 bg-background/50',
                                            errorsPin.pin &&
                                                'border-destructive focus-visible:ring-destructive',
                                        )}
                                        maxLength={6}
                                        {...registerPin('pin')}
                                    />
                                    {errorsPin.pin && (
                                        <p className="text-xs text-destructive mt-3 flex items-center gap-1">
                                            <AlertCircle className="w-3 h-3" />{' '}
                                            {errorsPin.pin.message}
                                        </p>
                                    )}
                                    <FieldDescription className="text-center mt-4 max-w-xs">
                                        This PIN will be required to authorize
                                        your deposits and transfers. Keep it
                                        secret.
                                    </FieldDescription>
                                </Field>

                                <div className="pt-2 flex flex-col gap-3">
                                    <Button
                                        type="submit"
                                        className="w-full text-md h-11 nova-gradient border-0"
                                    >
                                        Complete Setup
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
