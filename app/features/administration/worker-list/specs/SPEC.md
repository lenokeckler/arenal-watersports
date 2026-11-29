# Worker list screen

## Intent

Let administration inspect worker account access and current status.

## In scope

- Display each required worker field in a responsive list.
- Identify external temporary guides and show whether they are current or disabled.
- Show an explicit empty state for a valid empty result.
- Redirect denied access before presenting any worker rows.
- Preserve role, status, and zero-based page URL parameters for pagination.
- Let an administrator filter the list by base role and account status.
- Let an administrator search by part of the name or of the username, together with the filters.
- Open a worker's account from the list.
- Link to worker registration and to the reservations by worker report.
- Be the screen the administration navigation opens for Trabajadores.
- Apply filters before server pagination and reset the page index when applying a new filter.

## Out of scope

- Creating, editing, blocking, or deleting worker accounts.
- Database and access-policy changes.

## Requirements

- Use the worker-list service and search normalizer from ADM-11 part01.
- Keep the route thin and the feature view presentational.
- Keep all files below 150 lines.

## Edge cases

- A null service result means denied access; an empty page is valid.
- Missing expiry date and empty areas or marks have explicit labels.
- Pagination keeps supported role and status parameters.

## Acceptance criteria

- [x] Shows name, username, base role, additional areas, marks, expiry date, and status (PR #468).
- [x] Identifies external temporary guides as current or disabled (PR #468).
- [x] Filters by base role and account status (PR #469).
- [x] Applies filters before server pagination and retains them in pagination links (PR #469).
- [x] Shows a valid empty state (PR #468).
- [x] Redirects denied access before rendering rows (PR #468).
- [x] Preserves zero-based pagination and role/status URL parameters (PR #468).
- [ ] Searches name and username on the server, before pagination, and keeps the text in pagination links.
- [ ] Treats commas, parentheses, quotes and wildcards in the search text as plain text.
- [ ] Each worker opens their account screen.
- [ ] Shows the register and report links above the list.
- [ ] The list shows only name, username, base role and status; extra areas, marks and expiry
      open in a details panel that leaves out empty values and links to the account.
- [ ] The panel opens on the right from `md` and from the bottom on a phone.
- [ ] On a phone, role and status stay behind a Filtros button unless one is applied.
- [ ] The list has no instruction paragraph.
