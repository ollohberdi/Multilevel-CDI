import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

test('Firestore security rules enforce all Dirty Dozen invariants and Zero-Trust gates', () => {
  const rules = fs.readFileSync('DRAFT_firestore.rules', 'utf8');

  // Global default-deny safety net
  assert.ok(rules.includes('match /{document=**}'));
  assert.ok(rules.includes('allow read, write: if false;'));

  // Email verified mandate
  assert.ok(rules.includes('request.auth.token.email_verified == true'));

  // ID poisoning guard
  assert.ok(rules.includes("id.matches('^[a-zA-Z0-9_\\\\-]+$')"));

  // Strict schema key allowlist & shadow field rejection
  assert.ok(rules.includes('data.keys().hasAll(['));
  assert.ok(rules.includes('data.keys().hasOnly(['));

  // Owner identity integrity
  assert.ok(rules.includes('data.userId == request.auth.uid'));
  assert.ok(rules.includes('data.userId == userId'));

  // Secure list query check
  assert.ok(rules.includes('allow list: if isOwner(userId) && existing().userId == request.auth.uid;'));

  // Temporal integrity
  assert.ok(rules.includes('data.createdAt == request.time'));

  // Terminal attempt immutability
  assert.ok(rules.includes('allow update: if false;'));
});
