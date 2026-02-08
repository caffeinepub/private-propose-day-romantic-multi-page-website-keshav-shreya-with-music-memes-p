# Specification

## Summary
**Goal:** Make the `/admin/responses` page and response-reading APIs publicly accessible so logged-out users can view the responses list and count without any admin-only restriction.

**Planned changes:**
- Remove the admin/Keshav-only authorization checks from backend response-reading methods so `listResponses()` and `countResponses()` work for non-admin callers, and ensure `getResponse(...)` no longer traps with Unauthorized for public readers.
- Update the `/admin/responses` frontend page to remove any authentication gate and delete private-area messaging, replacing it with standard public loading and generic error states (in English).

**User-visible outcome:** Anyone (including logged-out visitors) can open `/admin/responses` and see the responses list and total count without a login prompt or “Access Denied” messaging.
