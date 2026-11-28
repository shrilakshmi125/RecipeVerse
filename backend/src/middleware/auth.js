import { createHmac, timingSafeEqual } from 'node:crypto';

export const TOKEN_TTL_SECONDS = 60 * 60 * 24 * 7;
export const SESSION_COOKIE_NAME = 'recipeverse_session';

export function createToken(userId) {
  const secret = process.env.JWT_SECRET || 'development-secret-change-before-deploy';
  const payload = Buffer.from(JSON.stringify({ sub: userId, exp: Math.floor(Date.now() / 1000) + TOKEN_TTL_SECONDS })).toString('base64url');
  const signature = createHmac('sha256', secret).update(payload).digest('base64url');
  return `${payload}.${signature}`;
}

function getUserId(token) {
  if (typeof token !== 'string' || token.length > 4096) return null;
  const parts = token.split('.');
  if (parts.length !== 2 || !parts[0] || !parts[1]) return null;
  const [payload, signature] = parts;
  const expected = createHmac('sha256', process.env.JWT_SECRET || 'development-secret-change-before-deploy')
    .update(payload).digest();
  let actual;
  try { actual = Buffer.from(signature, 'base64url'); } catch { return null; }
  if (actual.length !== expected.length || !timingSafeEqual(actual, expected)) return null;
  try {
    const data = JSON.parse(Buffer.from(payload, 'base64url').toString());
    return typeof data.sub === 'string' && typeof data.exp === 'number' && data.exp > Math.floor(Date.now() / 1000)
      ? data.sub
      : null;
  } catch {
    return null;
  }
}

function getRequestToken(req) {
  const authorization = req.get('authorization') || '';
  if (authorization.startsWith('Bearer ')) return authorization.slice(7);
  const cookieHeader = req.get('cookie') || '';
  for (const item of cookieHeader.split(';')) {
    const separator = item.indexOf('=');
    if (separator < 0 || item.slice(0, separator).trim() !== SESSION_COOKIE_NAME) continue;
    try { return decodeURIComponent(item.slice(separator + 1).trim()); }
    catch { return null; }
  }
  return null;
}

export function optionalAuth(req, _res, next) {
  const userId = getUserId(getRequestToken(req));
  if (userId && !(process.env.NODE_ENV === 'production' && userId.startsWith('seed-'))) {
    req.userId = userId;
  }
  next();
}

export function requireAuth(req, res, next) {
  if (!req.userId) return res.status(401).json({ error: 'Please sign in to continue.' });
  next();
}
