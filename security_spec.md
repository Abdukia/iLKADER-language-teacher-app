# Security Specification & Adversarial Test Plan

## 1. Data Invariants
1. **User Ownership Boundaries**: No user can read, list, create, update, or delete profile metadata, scores, checklists, or flashcard records belonging to another authenticated student.
2. **Schema Invariance**: Incoming profile structures must contain `email` and `displayName`, and they are forbidden from containing arbitrary fields (e.g., role escalations).
3. **Temporal Validity**: Timestamp fields such as `updatedAt` or `completedAt` must correspond strictly to server-side `request.time`.
4. **Range Safeguards**: Numeric metrics like XP values, score outcomes, interval counts, and repetition indices must be valid non-negative quantities and sized limits.

---

## 2. The "Dirty Dozen" Payloads
The following payloads are designed to attempt identity spoofing, state poisoning, schema breaking, and bypass attempts:

1. **Payload 1: Profile Shadow Field Injection (Shadow Field Attack)**
   - Path: `/users/target_user_123`
   - Payload: `{ "email": "hacker@evil.com", "displayName": "Sly Hacker", "avatarId": "cat", "isAdmin": true, "roles": ["superadmin"] }`
   - Goal: Attempt to inject high-privilege keys in the profile.

2. **Payload 2: Profile Cross-User Spoof (Identity Theft)**
   - Path: `/users/another_victim_user`
   - Payload: `{ "email": "attacker@evil.com", "displayName": "Attacker", "avatarId": "smile" }`
   - Goal: Authenticated user writes a profile into a victim's document ID.

3. **Payload 3: Score Spoof - Fabricating Perfect Results (Relational forgery)**
   - Path: `/users/my_user_id/scores/fake_score_999`
   - Payload: `{ "lessonId": "lesson1", "lessonTitle": "Greetings", "score": 100, "total": 10, "pct": 1000 }`
   - Goal: Attempting 100% scores where score (100) is greater than total questions limit (10).

4. **Payload 4: Fake Score Path ID Poisoning (Path Injection)**
   - Path: `/users/my_user_id/scores/../../../admins/bypass`
   - Goal: Attempting to poison paths to write documents in unauthorized administrative namespaces.

5. **Payload 5: Score Spoof - Timestamps Forgery (Temporal Corruption)**
   - Path: `/users/my_user_id/scores/score_123`
   - Payload: `{ "lessonId": "lesson1", "lessonTitle": "Intro", "score": 5, "total": 10, "pct": 50, "createdAt": "2030-12-31T23:59:59Z" }`
   - Goal: Spoofing historical or future creation timestamps by supplying client-side values.

6. **Payload 6: Unbounded XP Increment (Integer Poisoning)**
   - Path: `/users/my_user_id` (Update)
   - Payload: `{ "email": "contactalkader@gmail.com", "displayName": "User", "avatarId": "lion", "totalXP": 999999999 }`
   - Goal: Massive artificial level-earnings simulation.

7. **Payload 7: Lesson Completion Spoof (Orphan Record Injection)**
   - Path: `/users/my_user_id/completedLessons/another_lesson`
   - Payload: `{ "lessonId": "unrelated_long_junk_char_id_exceeding_size_limits_to_bloat_database_costs", "completedAt": "2500-12-12T00:00:00Z" }`
   - Goal: Inflating database capacity (Denial of Wallet) using oversized invalid IDs.

8. **Payload 8: Flashcard Duplicate Tampering (Replay Attack)**
   - Path: `/users/my_user_id/srsCards/card_xyz`
   - Payload: `{ "cardId": "card_xyz", "front": "Hello", "back": "ሰላም", "interval": -55, "repetition": -2, "easeFactor": -1.5, "dueDate": "Yesterday" }`
   - Goal: Invalidate spaced repetition parameters by feeding negative values.

9. **Payload 9: Email verification spoof (Unverified User writing)**
   - Path: `/users/my_user_id` (with email_verified: false in token claims)
   - Goal: User attempts standard write while bypassing email verification requirements.

10. **Payload 10: Profile Shadow update - Modifying Immutable Fields**
    - Path: `/users/my_user_id` (Update)
    - Payload: Adding `email` as a target key in the updated set to claim someone else's email mapping after profile is created.

11. **Payload 11: PII Bulk Retrieval Attempt**
    - Path: `/users`
    - Operation: Attempting to list all user documents without query boundaries or filters.

12. **Payload 12: Invalid ID Characters Input (Poisoned UUID)**
    - Path: `/users/my_user_id/srsCards/%a8-invalid-char-$$`
    - Goal: Exploit potential URI-decoders using character poisoning in the document ID path variables.

---

## 3. Test Runner Schema (Draft Coverage)
All checks for the payloads above must produce immediate permission denials.
A virtual/local JS or TS test suite will assert:
- `db.doc('/users/victim').set(payload2)` -> DENY
- `db.doc('/users/active/scores/fake').set(payload3)` -> DENY
- `db.doc('/users/active').update({ "totalXP": 999999999 })` -> DENY
