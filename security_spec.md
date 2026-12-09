# Security Specification & Hardening Audit

## 1. Data Invariants
1. **Default Deny**: All unmatched Firestore paths are denied (`allow read, write: if false`).
2. **Admin-Only CMS & Settings**: `siteSettings` and `industries` are publicly readable (only published fields or general portfolio data, no PII secrets) and strictly writable only by verified admins (`isAdmin()` requiring `email_verified == true` and bootstrapped admin email `haohsingvietnam@gmail.com` or `/admins/{uid}`).
3. **PII Isolation on Leads**: `leads` documents contain prospective customer `phone`, `email`, and `fullName`. Public visitors may ONLY `create` a new lead with `status == 'new'` and server timestamp `createdAt == request.time`. Only `isAdmin()` can `get`, `list`, `update`, or `delete` `leads`.
4. **No Self-Assigned Admin Roles**: `/admins/{adminId}` cannot be written, updated, or deleted via client SDKs.
5. **Path Variable & Payload Boundaries**: All document IDs are checked with `isValidId(id)` (`^[a-zA-Z0-9_\-]+$`, `<= 128` chars), and every string and array enforces strict `.size()` bounds matching `firebase-blueprint.json`.

## 2. The "Dirty Dozen" Adversarial Payloads
1. **Unauthenticated CMS Write**: Anonymous request attempting `setDoc` on `/siteSettings/main` -> `PERMISSION_DENIED`.
2. **Unverified Admin Email Spoof**: Signed-in user with `email_verified: false` claiming `haohsingvietnam@gmail.com` writing `/industries/fit-house-24` -> `PERMISSION_DENIED`.
3. **Non-Admin User Updating Industry**: Signed-in standard user (`other@gmail.com`) updating `/industries/haohsing` -> `PERMISSION_DENIED`.
4. **PII Leak via Lead List**: Unauthenticated or non-admin signed-in user calling `getDocs(collection(db, 'leads'))` -> `PERMISSION_DENIED`.
5. **PII Leak via Lead Get**: Non-admin user reading `/leads/lead_123` -> `PERMISSION_DENIED`.
6. **Lead Status Spoofing on Create**: Visitor submitting a lead with `status: 'qualified'` instead of `'new'` -> `PERMISSION_DENIED`.
7. **Shadow Field Injection on Lead Create**: Visitor submitting a lead with extra ghost field `isAdminApproved: true` -> `PERMISSION_DENIED` (`hasOnly` check).
8. **Timestamp Forgery on Lead Create**: Visitor submitting `createdAt` as a backdated client timestamp instead of `request.time` -> `PERMISSION_DENIED`.
9. **Resource Exhaustion / Payload Bomb**: Visitor submitting a 50KB `message` string (`> 1000` chars) or 2KB document ID -> `PERMISSION_DENIED`.
10. **Self-Assigned Admin Escalation**: Signed-in user attempting `setDoc(/admins/{uid}, { role: 'admin' })` -> `PERMISSION_DENIED`.
11. **Shadow Field Injection on Industry Update**: Admin or attacker injecting unknown key `secretDiscount: 99` into `/industries/facebook-ads` -> `PERMISSION_DENIED`.
12. **Array Unbounded Overflow on Industry**: Writing `highlights` array with `> 8` items or non-string element `[123]` -> `PERMISSION_DENIED`.
