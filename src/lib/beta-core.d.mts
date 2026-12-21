export type SignupValidation =
  | { ok: true; email: string; honeypot?: undefined }
  | { ok: true; honeypot: true; email?: undefined }
  | { ok: false; status: number; error: string };

export function validateSignup(input: unknown): SignupValidation;

export function subscribeToBeta(
  signup: { email: string },
  env: { apiKey?: string; audienceId?: string; fromEmail?: string },
  fetchFn: typeof fetch,
): Promise<{ status: number; body: Record<string, unknown> }>;
