# API Implementation TODOs

## Rate Limiting Improvements

### 1. 429 Response Headers and Fields
**Current:** Rate-limit responses return HTTP 429 but lack structured retry guidance.

**Required:**
- Add `Retry-After` header (seconds until next allowed attempt)
- Add `retryAfterSeconds` field in response body for programmatic access
- Example response:
  ```json
  {
    "statusCode": 429,
    "error": "TOO_MANY_REQUESTS",
    "message": "Too many login attempts. Try again in 15 minutes.",
    "retryAfterSeconds": 900
  }
  ```
- Example headers:
  ```
  HTTP/1.1 429 Too Many Requests
  Retry-After: 900
  ```

### 2. Login Rate Limit Strategy
**Current:** Login rate limiting is IP-only.

**Problem:** Mobile carriers share IPs, causing false positives where one user's failed attempts block an entire carrier's subnet.

**Recommendation:** Consider composite key `IP+email` for login attempts:
- Track attempts per `(IP, email)` tuple
- Maintains protection against distributed attacks
- Reduces carrier-wide collateral damage
- Falls back to IP-only for empty/malformed email submissions

### 3. Ethiopian Phone Number Validation
**Current:** Phone number validation may accept invalid formats.

**Required:**
- Enforce Ethiopian phone number format: `+251` country code prefix
- Validate against Ethiopian mobile operator prefixes (e.g., `+2519`, `+2517`)
- Normalize input: strip spaces, dashes, parentheses before storage
- Example valid formats to accept:
  - `+251912345678`
  - `+251 91 234 5678`
  - `0912345678` (normalize to `+251912345678`)
- Reject invalid formats with clear error message
