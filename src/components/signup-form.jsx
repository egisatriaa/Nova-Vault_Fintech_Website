'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { signupStartSchema, signupPinSchema } from '@/lib/validations/auth';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { useStore } from '@/lib/store';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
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

    const { register, verifyPin, checkIdentity } = useStore();
    const router = useRouter();
    const [isLoading, setIsLoading] = useState(false);

    // Step 1 Form
    const {
        register: registerStart,
        handleSubmit: handleSubmitStart,
        formState: { errors: errorsStart, isSubmitting: isSubmittingStart },
        setError: setErrorStart,
    } = useForm({
        resolver: zodResolver(signupStartSchema),
        defaultValues: {
            name: '',
            username: '',
            phone: '',
            email: '',
            password: '',
            confirmPassword: '',
        },
    });

    // Step 2 Form (PIN)
    const {
        register: registerPin,
        handleSubmit: handleSubmitPin,
        formState: { errors: errorsPin },
    } = useForm({
        resolver: zodResolver(signupPinSchema),
    });

    // Step 3 Form (Verify PIN)
    const {
        register: registerVerifyPin,
        handleSubmit: handleSubmitVerifyPin,
        formState: { errors: errorsVerifyPin },
        reset: resetVerifyPin,
    } = useForm({
        resolver: zodResolver(signupPinSchema),
    });

    const onStartSubmit = async (data) => {
        setIsLoading(true);
        try {
            // Early identity check
            await checkIdentity({
                username: data.username,
                email: data.email,
                phone: data.phone,
            });

            setFormData((prev) => ({ ...prev, ...data }));
            setStep(2);
        } catch (error) {
            if (error?.status === 422 && error?.data?.errors) {
                const apiErrors = error.data.errors;
                // Map API errors back to form fields
                if (apiErrors.email) {
                    setErrorStart('email', {
                        type: 'manual',
                        message: apiErrors.email[0],
                    });
                }
                if (apiErrors.username) {
                    setErrorStart('username', {
                        type: 'manual',
                        message: apiErrors.username[0],
                    });
                }
                if (apiErrors.phone) {
                    setErrorStart('phone', {
                        type: 'manual',
                        message: apiErrors.phone[0],
                    });
                }
            } else {
                toast.error(
                    error?.data?.message ||
                        error?.message ||
                        'Validation failed',
                );
            }
        } finally {
            setIsLoading(false);
        }
    };

    const onPinSubmit = async (data) => {
        setIsLoading(true);
        const finalData = { ...formData, ...data };

        try {
            await register({
                full_name: finalData.name,
                username: finalData.username,
                email: finalData.email,
                phone: finalData.phone,
                password: finalData.password,
                pin: finalData.pin,
            });
            toast.success('Registration successful. Please verify your PIN.');
            setStep(3);
        } catch (error) {
            let errorMessage =
                error?.data?.message || error?.message || 'Registration failed';
            if (error?.status === 422 && error?.data?.errors) {
                const firstErrorKey = Object.keys(error.data.errors)[0];
                errorMessage = error.data.errors[firstErrorKey][0];
            }
            toast.error(errorMessage);
        } finally {
            setIsLoading(false);
        }
    };

    const onVerifyPinSubmit = async (data) => {
        setIsLoading(true);
        try {
            await verifyPin(data.pin);
            toast.success('PIN verified successfully!');
            router.push('/dashboard');
        } catch (error) {
            toast.error(
                error?.data?.message ||
                    error?.message ||
                    'PIN verification failed',
            );
            resetVerifyPin();
        } finally {
            setIsLoading(false);
        }
    };

    const handleBack = () => {
        setStep((prev) => Math.max(prev - 1, 1));
    };

    return (
        <div className={cn('flex flex-col gap-6', className)} {...props}>
            <Card className="border-border/50 shadow-xl bg-card/80 backdrop-blur-sm">
                <CardHeader className="text-center pb-2">
                    <div className="flex justify-center mb-4">
                        {step >= 2 && (
                            <div className="p-3 bg-primary/20 rounded-full text-primary shadow-inner">
                                <ShieldCheck className="w-6 h-6" />
                            </div>
                        )}
                    </div>
                    <CardTitle className="text-2xl font-display">
                        {step === 1 && 'Registration'}
                        {step === 2 && 'Setup Security'}
                        {step === 3 && 'Verify PIN'}
                    </CardTitle>
                    <CardDescription className="text-sm">
                        {step === 1 &&
                            'Step 1 of 3: Enter your personal details'}
                        {step === 2 &&
                            'Step 2 of 3: Create a 6-digit transaction PIN'}
                        {step === 3 &&
                            'Step 3 of 3: Verify your transaction PIN'}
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
                                <Field className="grid grid-cols-2 gap-4">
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
                                            <p className="text-xs text-red-500 font-medium mt-1.5 flex items-center gap-1">
                                                <AlertCircle className="w-3 h-3" />{' '}
                                                {errorsStart.name.message}
                                            </p>
                                        )}
                                    </Field>
                                    <Field>
                                        <FieldLabel htmlFor="username">
                                            Username
                                        </FieldLabel>
                                        <Input
                                            id="username"
                                            type="text"
                                            placeholder="johndoe"
                                            className={cn(
                                                'bg-background/50',
                                                errorsStart.username &&
                                                    'border-destructive focus-visible:ring-destructive',
                                            )}
                                            {...registerStart('username')}
                                        />
                                        {errorsStart.username && (
                                            <p className="text-xs text-red-500 font-medium mt-1.5 flex items-center gap-1">
                                                <AlertCircle className="w-3 h-3" />{' '}
                                                {errorsStart.username.message}
                                            </p>
                                        )}
                                    </Field>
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
                                        <p className="text-xs text-red-500 font-medium mt-1.5 flex items-center gap-1">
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
                                        <p className="text-xs text-red-500 font-medium mt-1.5 flex items-center gap-1">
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
                                        disabled={isLoading}
                                        className="w-full text-md h-11 nova-gradient border-0"
                                    >
                                        {isLoading ? 'Checking...' : 'Continue'}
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

                        {/* STEP 2: PIN */}
                        {step === 2 && (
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
                                        disabled={isLoading}
                                        className="w-full text-md h-11 nova-gradient border-0"
                                    >
                                        {isLoading
                                            ? 'Processing...'
                                            : 'Complete Setup'}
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

                        {/* STEP 3: Verify PIN */}
                        {step === 3 && (
                            <form
                                onSubmit={handleSubmitVerifyPin(
                                    onVerifyPinSubmit,
                                )}
                                className="space-y-4 animate-in fade-in slide-in-from-right-4 duration-300"
                            >
                                <Field className="flex flex-col items-center py-4">
                                    <FieldLabel
                                        htmlFor="verify-pin"
                                        className="mb-4"
                                    >
                                        Verify Transaction PIN
                                    </FieldLabel>
                                    <Input
                                        id="verify-pin"
                                        type="password"
                                        placeholder="••••••"
                                        className={cn(
                                            'text-center text-3xl tracking-[0.5em] w-full max-w-[240px] h-14 bg-background/50',
                                            errorsVerifyPin.pin &&
                                                'border-destructive focus-visible:ring-destructive',
                                        )}
                                        maxLength={6}
                                        {...registerVerifyPin('pin')}
                                    />
                                    {errorsVerifyPin.pin && (
                                        <p className="text-xs text-destructive mt-3 flex items-center gap-1">
                                            <AlertCircle className="w-3 h-3" />{' '}
                                            {errorsVerifyPin.pin.message}
                                        </p>
                                    )}
                                    <FieldDescription className="text-center mt-4 max-w-xs">
                                        Please re-enter your PIN to verify
                                        before accessing your dashboard.
                                    </FieldDescription>
                                </Field>

                                <div className="pt-2 flex flex-col gap-3">
                                    <Button
                                        type="submit"
                                        disabled={isLoading}
                                        className="w-full text-md h-11 nova-gradient border-0"
                                    >
                                        {isLoading
                                            ? 'Verifying...'
                                            : 'Verify PIN'}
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
