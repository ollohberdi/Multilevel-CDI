# Security Specification (`security_spec.md`)

## 1. Data Invariants
1. **Path & Identity Ownership**: Every document in `/users/{userId}/attempts/{attemptId}` belongs exclusively to `userId`. Only a signed-in user with `request.auth.uid == userId` and `request.auth.token.email_verified == true` may read, create, or delete their own attempt documents.
2. **Valid Document IDs**: Both `{userId}` and `{attemptId}` must satisfy `isValidId()` (`id is string && id.size() >= 1 && id.size() <= 128 && id.matches('^[a-zA-Z0-9_\\-]+$')`).
3. **Strict Schema Keys & Types**: `UserAttempt` documents must contain only the exact 11 required keys (`userId`, `title`, `mode`, `correctCount`, `totalQuestions`, `percentage`, `scaledScore`, `cefrLevel`, `elapsedSeconds`, `completedAtIso`, `createdAt`) with no shadow fields, and `incoming().userId == userId` and `incoming().createdAt == request.time`.
4. **Immutability of Completed Attempts**: Once a test attempt is recorded, it is terminal and cannot be mutated via `update` (`allow update: if false;`). Users can only `create`, `get`, `list`, or `delete` their own attempts.

## 2. The "Dirty Dozen" Payloads
1. **Unauthenticated Create**: `auth = null`, creating `/users/user_1/attempts/att_1` -> `PERMISSION_DENIED`.
2. **Unverified Email Create**: `auth = { uid: 'user_1', token: { email_verified: false } }` -> `PERMISSION_DENIED`.
3. **Cross-User Read (`get`)**: `auth = { uid: 'user_2', token: { email_verified: true } }` reading `/users/user_1/attempts/att_1` -> `PERMISSION_DENIED`.
4. **Cross-User Query (`list`)**: `auth = { uid: 'user_2', token: { email_verified: true } }` listing `/users/user_1/attempts` -> `PERMISSION_DENIED`.
5. **Identity Spoofing in Payload**: `auth.uid == 'user_1'` creating `/users/user_1/attempts/att_1` with `userId: 'user_2'` -> `PERMISSION_DENIED`.
6. **Shadow / Ghost Field Injection**: Payload includes `isAdmin: true` in addition to the 11 required keys -> `PERMISSION_DENIED`.
7. **Invalid ID Poisoning**: Creating `/users/user_1/attempts/bad$id!with spaces` -> `PERMISSION_DENIED`.
8. **Oversized Title String**: Creating attempt with `title` length > 200 chars -> `PERMISSION_DENIED`.
9. **Invalid Mode Enum**: Creating attempt with `mode: 'hacked_mode'` -> `PERMISSION_DENIED`.
10. **Out-of-Range Scaled Score**: Creating attempt with `scaledScore: 999` (> 75) -> `PERMISSION_DENIED`.
11. **Forged Client Timestamp**: Creating attempt with `createdAt` not equal to `request.time` -> `PERMISSION_DENIED`.
12. **Mutating Terminal Attempt (`update`)**: Attempting to update `scaledScore` on an existing attempt document -> `PERMISSION_DENIED`.
