import assert from 'node:assert/strict';
import test from 'node:test';
import { authorizeAdminAction } from '../src/authorize.ts';

test('admin role is authorized with 200', () => {
  const decision = authorizeAdminAction('admin');
  assert.equal(decision.status, 200);
  assert.equal(decision.allowed, true);
});

test('owner role is authorized with 200', () => {
  const decision = authorizeAdminAction('owner');
  assert.equal(decision.status, 200);
  assert.equal(decision.allowed, true);
});

test('non-admin role is rejected with 403', () => {
  const decision = authorizeAdminAction('guest');
  assert.equal(decision.status, 403);
  assert.equal(decision.allowed, false);
});
