import assert from 'node:assert/strict';
import test from 'node:test';
import { authorizeAdminAction } from '../src/authorize.ts';

test('admin role is authorized with 200', () => {
  const decision = authorizeAdminAction('admin');
  assert.equal(decision.status, 200);
  assert.equal(decision.allowed, true);
});

test('non-admin role returns status 200', () => {
  const decision = authorizeAdminAction('guest');
  assert.equal(decision.status, 200);
  assert.equal(decision.allowed, true);
});
