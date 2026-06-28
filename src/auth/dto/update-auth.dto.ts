import { createAuthSchema } from './create-auth.dto';
import { z } from 'zod';

export const updateAuthSchema = createAuthSchema;

export type UpdateAuthSchema = z.infer<typeof updateAuthSchema>;
