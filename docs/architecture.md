# HEY AFU STUDIO

Development only; existing production deployment remains unchanged.

## Architecture
Cloudflare static frontend; Supabase Auth and owner-scoped RLS; job queue; private output storage; external authorized compute worker. The assistant selects registered capabilities, not arbitrary shell commands. Provider credentials remain server-side. No paid requests or automatic billing. Financial research is historical simulation only.

## Acceptance gates
1. Verify authentication and cross-user isolation.
2. Validate provider eligibility and free allowance before requests.
3. Test worker claim, bounded retries and output validation.
4. Verify actual downloadable media before reporting completion.
5. Deploy a separate preview before production changes.

## Current limitations
No verified AI provider or compute worker. No generated media. Existing source has not been recovered.
