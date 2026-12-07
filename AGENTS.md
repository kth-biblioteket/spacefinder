# Architecture rules
- Store measured display language in page-view event payloads and track language switches as views; derive language session counts from those events without schema changes.
- Store the landing link label and destination as localized UI text settings in the existing app_settings table; this preserves deployment compatibility without schema changes.
- Store image engagement as analytics event payloads rather than dedicated columns; this keeps analytics extensible without schema changes.
- Store coarse visitor context as analytics event payloads and never persist IP addresses or precise locations; this keeps traffic insights privacy-conscious without schema changes.
- Embed the small default capacity icon as a data URL, retaining its asset pointer; this avoids a startup request and works on self-hosted deployments while admin overrides load separately.
- Resolve header kiosk visibility from router URL state during SSR; when the flag is absent, wait for session resolution to avoid flashing navigation on remembered kiosk visits.
- Store per-card notice/info schedules in the existing tags.schedule JSON object; interpret wall-clock dates with Europe/Stockholm and refresh visibility at boundaries to avoid schema changes and stale kiosk displays.
- Route camera captures through the existing image processing/upload handler; use the native environment capture input to preserve upload limits and storage compatibility.
- Resolve the header logo destination locally from the display language, independently of remote navigation settings, to keep the link immediately available and avoid an unnecessary request.