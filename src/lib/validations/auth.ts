import { z } from 'zod';

const passwordSchema = z
    .string()
    .min(8, { message: 'Password must be at least 8 characters long.' })
    .regex(/[A-Z]/, {
        message: 'Password must contain at least one uppercase letter.',
    })
    .regex(/[a-z]/, {
        message: 'Password must contain at least one lowercase letter.',
    })
    .regex(/[0-9]/, { message: 'Password must contain at least one number.' });

export const loginSchema = z.object({
    email: z
        .string()
        .min(1, { message: 'Email is required.' })
        .email({ message: 'Invalid email address.' }),
    password: z.string().min(1, { message: 'Password is required.' }),
});

export const loginOtpSchema = z.object({
    otp: z
        .string()
        .length(6, { message: 'OTP must be exactly 6 digits.' })
        .regex(/^[0-9]+$/, { message: 'Invalid OTP format.' }),
});

export const signupStartSchema = z
    .object({
        name: z
            .string()
            .min(2, { message: 'Name must be at least 2 characters.' }),
        username: z
            .string()
            .min(3, { message: 'Username must be at least 3 characters.' })
            .regex(/^[a-zA-Z0-9_]+$/, {
                message: 'Only letters, numbers, and underscores allowed.',
            }),
        phone: z
            .string()
            .min(11, { message: 'Phone number must be at least 11 digits.' })
            .max(14, { message: 'Phone number is too long.' })
            .regex(/^[0-9]+$/, {
                message: 'Phone number must contain only numbers.',
            }),
        email: z
            .string()
            .min(1, { message: 'Email is required.' })
            .email({ message: 'Invalid email address.' }),
        password: passwordSchema,
        confirmPassword: z
            .string()
            .min(1, { message: 'Please confirm your password.' }),
    })
    .refine((data) => data.password === data.confirmPassword, {
        message: 'Passwords do not match.',
        path: ['confirmPassword'],
    });

export const signupPinSchema = z.object({
    pin: z
        .string()
        .length(6, { message: 'PIN must be exactly 6 digits.' })
        .regex(/^[0-9]+$/, { message: 'PIN can only contain digits.' }),
});
