
import 'dotenv/config';
import { z } from 'zod';

// 1. Define the environment variable rules
const envSchema = z.object({
    NODE_ENV: z.enum(['development', 'test', 'production'])
        .default('development'),

    PORT: z.coerce.number()
        .int()
        .min(1)
        .max(65535)
        .default(5000),

    DATABASE_URL: z.string().min(1, 'DATABASE_URL is required')
});

// 2. Validate environment variables
const result = envSchema.safeParse(process.env);

// 3. Stop startup if configuration is invalid
if (!result.success) {
    console.error('Invalid environment configuration:');
    console.error(result.error.flatten().fieldErrors);
    process.exit(1);
}

// 4. Export validated configuration
export const env = result.data;
