import { z } from 'zod';

export const createUserSchema = z.object({
    name: z.string(),
    email: z.email(),
    password: z.string(),
    phone: z.string(),
    photo: z.string(),
});

export const updateUserSchema = createUserSchema.partial();
export type UpdateUserDto = z.infer<typeof updateUserSchema>;

export type CreateUserDto = z.infer<typeof createUserSchema>;
