You can now start, monitor, and request cancellation of secret scanning custom pattern dry runs with the REST API.

<a id="archive-heading-1"></a>

## [What's new](#archive-heading-1)

A single request dry runs up to 100 unpublished custom patterns. If any pattern fails validation, the batch doesn't start.

Organization dry runs scan all eligible repositories or up to 10 that you select. Enterprise dry runs require 1 to 10 selected eligible repositories. Repositories must have secret scanning enabled.

Per-pattern results include status, match counts, and an indication when the result limit is reached.

The following endpoints are generally available:

-   `POST .../secret-scanning/custom-patterns/dry-runs` starts a dry run.
-   `GET .../secret-scanning/custom-patterns/dry-runs/{dry_run_id}` gets the run status and per-pattern match counts.
-   `DELETE .../secret-scanning/custom-patterns/dry-runs/{dry_run_id}` requests cancellation of an active dry run.

The custom pattern list endpoints include each pattern's latest dry-run metadata when available and support the `dry_run_status` filter.

Completion emails summarize the run for the user who started it. To receive completion notifications, subscribe to the `secret_scanning_custom_pattern` webhook event and handle the `bulk_dry_run_completed` action.

<a id="archive-heading-2"></a>

## [Access and availability](#archive-heading-2)

Repository administrators, organization owners, and organization security managers can manage dry runs at their respective scopes. Enterprise endpoints are available to enterprise owners or enterprise security managers who also have permission to manage secret scanning in the organizations that own the selected repositories.

Custom patterns are available for organization-owned repositories on GitHub Team or GitHub Enterprise with GitHub Secret Protection enabled. Enterprise-level endpoints require a personal access token (classic) with the `admin:enterprise` scope and don't support fine-grained tokens or GitHub Apps. Publishing a custom pattern is still completed in the UI.

<a id="archive-heading-3"></a>

## [Learn more](#archive-heading-3)

Learn more in the [REST API documentation for secret scanning custom patterns](https://docs.github.com/rest/secret-scanning/custom-patterns) and [about defining custom patterns](https://docs.github.com/code-security/how-tos/secure-your-secrets/customize-leak-detection/define-custom-patterns).
