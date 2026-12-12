We fixed a bug that counted Copilot code review as Copilot cloud agent activity. We also changed how code review sessions are counted, so each review now counts once. You may see lower cloud agent counts and code review session counts starting with reports for December 10, 2026. Your team's actual Copilot usage hasn't changed, only how it's counted has.

<a id="archive-heading-1"></a>

### [What's new](#archive-heading-1)

-   **Code review no longer counts as cloud agent activity.** Copilot code review moved onto the same platform as Copilot cloud agent earlier this year, so its activity was also counted as cloud agent usage. Cloud agent active-user counts, `used_copilot_cloud_agent`, and its alias `used_copilot_coding_agent` now include only Copilot cloud agent use.
-   **Each code review counts as one session.** A single review can run several sessions behind the scenes, and each one was counted. Now each review counts once in `session_count` for the `code_review` client.

<a id="archive-heading-2"></a>

### [Why this matters](#archive-heading-2)

Cloud agent and code review counts now reflect how your developers actually use each feature, so you can compare them with confidence.

<a id="archive-heading-3"></a>

### [Important notes](#archive-heading-3)

-   **Billing isn't affected.** Request counts, token totals, and `ai_credits_used` don't change.
-   **Previously reported days stay as is.** Corrected counts apply from December 10, 2026, onward. For a while, 28-day reports and weekly and monthly totals will mix earlier and corrected counts, until the earlier days age out. For the clearest trend comparisons, allow a full 28 days.
-   **AI adoption phases may adjust during the transition.** As earlier cloud agent activity ages out of the 28-day window, some users' phases will update to match their actual cloud agent use. This reflects more accurate attribution, not a drop in adoption. Phase definitions haven't changed.
-   **Session counts now require a usable session ID.** Requests where the client didn't send a usable session ID no longer count toward `session_count` for any client. These requests are still fully included in request and token totals.
-   **Access:** Enterprise owners, enterprise billing managers, organization owners, and anyone with a custom organization or enterprise role that grants the `View Copilot Metrics` permission can access these reports. The Copilot usage metrics policy must be enabled.

<a id="archive-heading-4"></a>

### [Coming in January](#archive-heading-4)

In January, we're updating AI adoption phases in Copilot usage metrics to better reflect how developers work with agents:

-   **Phase 1 (Code first):** Unchanged.
-   **Phase 2 (Agent use):** Using Copilot cloud agent, Copilot code review, or Copilot CLI.
-   **Phase 3 (Agent first):** Using the Copilot app or the VS Code Agents window. Phase 3 is based on which agent tools a developer uses, not how many Phase 2 tools they use.

Reports calculated with the updated phases set `ai_adoption_phase.version` to `v2`, so you can easily tell them apart. Earlier days keep `v1` and aren't recalculated, so phase counts can shift when you compare across the change.

For field definitions, see the [Copilot usage metrics API and export fields reference](https://docs.github.com/copilot/reference/copilot-usage-metrics/metrics-api-fields).
