// Environment configuration helpers.
// Real parsing and validation will be implemented later.

export function getEnv(key: string): string | undefined {
  return process.env[key];
}

