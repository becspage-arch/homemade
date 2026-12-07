/**
 * Run: pnpm exec tsx src/lib/clerk-errors.test.ts
 */
import assert from 'node:assert/strict'
import { isMissingClerkMiddlewareError } from './clerk-errors'

assert.equal(
  isMissingClerkMiddlewareError(
    new Error(
      "Clerk: auth() was called but Clerk can't detect usage of clerkMiddleware(). Please ensure the following:",
    ),
  ),
  true,
)
assert.equal(isMissingClerkMiddlewareError(new Error('Clerk: network failure')), false)
assert.equal(isMissingClerkMiddlewareError("can't detect usage of clerkMiddleware()"), false)
assert.equal(isMissingClerkMiddlewareError(undefined), false)

console.log('clerk-errors: all assertions passed')
