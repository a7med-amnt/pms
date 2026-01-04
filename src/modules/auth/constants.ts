export const SESSION = {
  MAX_SESSIONS: 3,
  HASHED_TOKEN_LENGTH: 32,
  TOKON_SID_SEPARATOR: '%',
  SESSION_TOKEN_COOKIE_NAME: 'SESSION_TOKEN',
} as const;

export const SESSION_COOKIE_OPIONS = {
  httpOnly: true,
  secure: false,
  sameSite: 'strict',
  path: '/refresh',
  maxAge: 3 * 24 * 60 * 60 * 1000,
} as const;
