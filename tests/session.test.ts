import { describe, it, expect, beforeAll } from 'vitest';
import jwt from 'jsonwebtoken';
import { signSession, verifySession } from '../src/lib/session';

beforeAll(() => {
  process.env.JWT_SECRET = 'test-only-secret';
});

describe('session tokens', () => {
  it('round-trips a valid session', () => {
    const token = signSession({ userId: 7, email: 'user@example.com', role: 'USER' });
    expect(verifySession(token)).toEqual({
      userId: 7,
      email: 'user@example.com',
      role: 'USER',
    });
  });

  it('rejects a tampered token', () => {
    const token = signSession({ userId: 1, email: 'admin@example.com', role: 'ADMIN' });
    expect(verifySession(`${token}x`)).toBeNull();
  });

  it('rejects a token signed with another secret', () => {
    const token = jwt.sign(
      { userId: 1, email: 'admin@example.com', role: 'ADMIN' },
      'another-secret'
    );
    expect(verifySession(token)).toBeNull();
  });

  it('rejects an unknown role', () => {
    const token = jwt.sign(
      { userId: 1, email: 'admin@example.com', role: 'SUPER_ADMIN' },
      'test-only-secret'
    );
    expect(verifySession(token)).toBeNull();
  });

  it('rejects a payload without a user id', () => {
    const token = jwt.sign({ email: 'admin@example.com', role: 'ADMIN' }, 'test-only-secret');
    expect(verifySession(token)).toBeNull();
  });
});
