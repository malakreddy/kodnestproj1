// Shared logger abstraction.
// Real logger (pino, winston, etc.) will be wired later.

export function getLogger() {
  return console;
}

