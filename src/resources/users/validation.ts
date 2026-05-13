import {z} from 'zod';

export const UserSchemav1 = z.object({
    username: z.string().trim().min(2, 'Username must be at least 2 characters long'),
    email: z.string().trim().email('Invalid email address'),
})

export const UserSchemav2 = z.object({
    name: z.string().trim().min(2, 'Name must be at least 2 characters long'),
    surname: z.string().trim().min(2, 'Surname must be at least 2 characters long'),
    email: z.string().trim().email('Invalid email address'),
})
