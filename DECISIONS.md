# Design Decisions

## 1. Sign-up identifier strategy
**Answer: A** - Email + phone (+251 prefix) + password

## 2. Amharic input method selector
**Answer: A** - Hide behind environment flag

## 3. MFA methods (SMS/Telegram)
**Answer: A** - Drop SMS and Telegram verification from scope

## 4. "Remember me" checkbox on desktop login
**Investigation:** No remember-me option found in login DTO or refresh-token code.
**Answer:** Remove the checkbox from desktop login.

## 5. Rate-limit UX
**Answer:** Use HTTP status 429; read Retry-After header first, then message timestamp, then default to 900s.

## 6. Payment method card on desktop
**Answer: A** - Modal plus "Coming soon" badge. Implementation deferred.

## 7. Additional clarifications
- **Language toggle:** Shows one language at a time via EN|አማ toggle (not dropdown).
- **"Draft saved" banner:** Dropped from login error screen.
- **Desktop sign-up:** Reuses desktop login layout with signup fields.
