We fixed a bug in Copilot usage metrics that counted Copilot agent activity in Visual Studio Code twice. Your developers' actual Copilot usage hasn't changed. Only how it's counted has.

<a id="archive-heading-1"></a>

### [What you'll see](#archive-heading-1)

Before the fix, each VS Code agent edit was counted twice: once under the `agent_edit` feature and again under `chat_panel_agent_mode`. Some edits were also counted as prompts. Starting with reports for December 11, 2026, each edit counts once, under `agent_edit`.

For VS Code, you'll see these changes:

-   Under **`chat_panel_agent_mode`** in feature breakdowns, such as `totals_by_feature`:
    -   `loc_added_sum` and `loc_deleted_sum` will go down, because the duplicate lines are gone.
    -   `user_initiated_interaction_count` will go down, because edits no longer count as prompts.
-   Under **`agent_edit`** in feature breakdowns, `loc_added_sum` and `loc_deleted_sum` will stay about the same.
-   The overall totals for `loc_added_sum`, `loc_deleted_sum`, and `user_initiated_interaction_count` will go down.

<a id="archive-heading-2"></a>

### [Why it happened](#archive-heading-2)

In mid-September 2026, Visual Studio Code moved agent mode to the Copilot SDK. After that, VS Code reported each agent edit through both the SDK and its existing edit telemetry, and usage metrics counted both. We now count VS Code agent edits from the SDK only, the same way we count JetBrains IDEs and Visual Studio.

<a id="archive-heading-3"></a>

### [Important notes](#archive-heading-3)

-   The scope includes enterprise, organization, and user reports, for both 1-day and 28-day reports.
-   **Earlier days aren't corrected.** Reports from around mid-September 2026 through December 10, 2026 still include the double count. Until those days age out, 28-day reports and weekly and monthly totals will mix earlier and corrected counts.
-   **Billing isn't affected.** This only changed how usage metrics are counted.
-   Enterprise owners, enterprise billing managers, organization owners, and anyone with a custom role that grants the `View Enterprise Copilot Metrics` or `View Organization Copilot Metrics` permission can access these reports. The Copilot usage metrics policy must be enabled.

For field definitions, see the [Copilot usage metrics API and export fields reference](https://docs.github.com/copilot/reference/copilot-usage-metrics/metrics-api-fields).
