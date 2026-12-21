export type EmailTemplate = { subject: string; html: string; text: string };

export function welcomeEmail(): EmailTemplate;

export function betaLaunchEmail(options?: {
  ctaUrl?: string;
  version?: string;
}): EmailTemplate;

export function devUpdateEmail(options?: {
  headline?: string;
  intro?: string;
  bullets?: string[];
  ctaLabel?: string;
  ctaUrl?: string;
}): EmailTemplate;
