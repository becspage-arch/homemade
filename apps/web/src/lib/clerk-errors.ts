/** Clerk's error when `auth()`/`currentUser()` runs on a request the proxy skipped. */
export function isMissingClerkMiddlewareError(err: unknown): boolean {
  return (
    err instanceof Error && err.message.includes("can't detect usage of clerkMiddleware()")
  )
}
