/**
 * Password gate for the whole site.
 *
 * Set the `SITE_PASSWORD` environment variable to change the password, or set it
 * to an empty string to open the site to everyone. With no variable set it falls
 * back to the default below.
 *
 * Worth being clear about what this is: a speed bump, not security. The check
 * runs server-side in middleware so the password never reaches the browser
 * bundle, but a four-digit password is guessable in seconds. It keeps a portfolio
 * off casual public view; it would not protect anything confidential.
 *
 * While the gate is on, search engines are redirected to /gate and cannot index
 * the site.
 */

export const GATE_COOKIE = "yg-access";

const DEFAULT_PASSWORD = "2026";

/** Empty string means the gate is off. */
export function sitePassword(): string {
  return (process.env.SITE_PASSWORD ?? DEFAULT_PASSWORD).trim();
}

export function gateEnabled(): boolean {
  return sitePassword().length > 0;
}
