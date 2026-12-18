You can now see the latest Copilot app version recorded for each user in per-user Copilot usage metrics reports.

<a id="archive-heading-1"></a>

### [What's new](#archive-heading-1)

-   **`totals_by_copilot_app.last_known_app_version`**: The most recent Copilot app version seen for the user that day, with `app_version` and a `sampled_at` UTC timestamp.

<a id="archive-heading-2"></a>

### [Why this matters](#archive-heading-2)

Use it to track app rollouts, find users on older versions, and check versions when troubleshooting.

<a id="archive-heading-3"></a>

### [Important notes](#archive-heading-3)

-   **Scope:** Enterprise and organization per-user 1-day reports, as well as the daily records in 28-day per-user reports. Aggregate reports don't include it.
-   **Missing versions:** The field is null or omitted when no app version was seen for the user that day. There is no backfill.
-   **Access:** Available to enterprise owners, enterprise billing managers, organization owners and users with a custom organization or enterprise role that grants `View Copilot Metrics`. The Copilot usage metrics policy must be enabled.

Visit the [Copilot usage metrics API documentation](https://docs.github.com/rest/copilot/copilot-usage-metrics) to get started.
