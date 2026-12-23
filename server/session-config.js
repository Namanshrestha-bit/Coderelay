import { randomBytes } from 'node:crypto';

if (process.env.NODE_ENV === 'production' && !process.env.JWT_SECRET?.trim()) {
  throw new Error('Set JWT_SECRET before starting CodeRelay in production.');
}

// An unconfigured local server issues sessions for the lifetime of its process.
export const JWT_SECRET = process.env.JWT_SECRET?.trim() || randomBytes(32).toString('hex');
