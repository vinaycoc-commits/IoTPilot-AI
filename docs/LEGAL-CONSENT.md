# Legal acceptance and consent implementation specification
Status: proposed schema contract; not deployed. Legal review required before publication.
Use dedicated IoTPilot database only. No reuse of other product databases or paid provisioning without approval.
## Data model
- legal_documents: id, slug unique, category, jurisdiction, required_context.
- legal_document_versions: id, document_id FK, version, locale, body, sha256, effective_at, published_at; unique(document_id,version,locale). Published versions immutable.
- legal_acceptances: id, user_id FK, organization_id nullable FK, version_id FK, context, accepted_at server timestamp, unique acceptance idempotency key.
- consent_purposes: id, slug unique, description, notice_version, retention policy.
- consent_events: id, user_id FK, organization_id nullable FK, purpose_id FK, notice_version_id FK, action grant/withdraw, server timestamp, idempotency key. Append-only; optional default off.
- device_authorizations: device_id FK, principal_id, organization_id, scope, granted_by, granted_at, expires_at, revoked_at. Enforce ownership and membership on server.
- safety_acknowledgements: user_id, device_id, policy_version_id, accepted_at, installation context.
- privacy_requests: requester_id, organization_id, request_type, status, timestamps, restricted resolution.
- legal_audit_events: actor, organization, event_type, object reference, server timestamp, minimized metadata.
- incident_reports: reporter, organization, device reference, severity, restricted details, status.
## Enforcement
RLS on all exposed tables; deny by default. Public read only published policy versions. Authenticated users read own acceptance/consent records; server validates identity and active tenant membership before writes. No client mutation/deletion of history. Restricted legal administrators; service credentials server-only. No trust in user-editable JWT metadata. Server-side policy version validation, idempotency, consent withdrawal propagation, authorization revocation, retention/deletion workflow and legal hold review. No unnecessary IP/device fingerprint collection. No blanket consent for unrelated processing. Do not enable hardware commands merely on terms acceptance.
## Placement
Registration: terms and privacy notice; optional analytics/marketing separate unchecked. Device pairing: ownership and scoped authorization. Installation: model-specific safety and qualified technician requirements. Automation: preview, risk checks, explicit activation. CCTV/location: purpose-specific access and privacy. Footer/settings: terms, privacy, safety, contact, rights, withdrawal, export/deletion. Checkout: pricing/refund/warranty before purchase. Partner onboarding: agreements.
## Safety
Manual override, independent interlocks, no autonomous hazardous vehicle/industrial actions, no stale command replay, no false device-state confirmation. Follow official manuals and qualified installation. Safety notices never substitute for technical controls.
## Acceptance tests
Anonymous writes denied; cross-tenant access denied; policy history immutable; outdated required version rejected; optional consent refusal does not block unrelated service; withdrawal disables optional processing; revoked/expired device grants deny commands; duplicate submissions idempotent; privacy request access scoped; no secrets in logs.
## Release gate
Review applicable Indian DPDP requirements, consumer/e-commerce, GST, electrical/product certification, CERT-In and relevant sector rules with qualified counsel. Verify current applicability and effective dates. No claim of legal compliance or certification until reviewed. Database migration and UI remain pending dedicated project and auth/tenant schema verification.
