# Proposal Pages

Each proposal should be isolated so it does not affect the main site or other proposals.

## Add a new proposal

1. Create a folder: `src/proposals/<proposal-id>/`.
2. Keep proposal-specific styles in `src/proposals/<proposal-id>/styles.css`.
3. Wrap the proposal page with a unique scope class (example: `proposal-<proposal-id>`).
4. Import that proposal stylesheet only in that proposal page.
5. Register it in `src/proposals/registry.ts` with a lowercase slug.

## URL format

All proposals are served through:

- `/proposal/:proposalSlug`

Example:

- `/proposal/Silhouette` resolves to slug `silhouette` via case-insensitive lookup.
