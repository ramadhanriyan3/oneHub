import { z } from 'zod';

export const createAuthSchema = z.object({
    email: z.email(),
    password: z.string(),
    confirmPassword: z.string().optional(),
});

export type CreateAuthDto = z.infer<typeof createAuthSchema>;
