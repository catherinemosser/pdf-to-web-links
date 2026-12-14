# Project architecture

- Use the shared RegistrationInfoButton and registrationInfo configuration for event registration actions that previously opened email, so all entry points show the same participation conditions without invoking an external mail client.
- Submit company enquiries through the demande-information edge function, with matching client/server schemas and private service-role-only storage, to protect contact data and validate all requests.
- Notify the project owner only after an enquiry is stored, using its ID for email idempotency and a private rate-limit counter to mitigate anonymous email abuse.