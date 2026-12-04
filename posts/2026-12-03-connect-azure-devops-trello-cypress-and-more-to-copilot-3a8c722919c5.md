You can now connect 17 more services to GitHub Copilot using connectors, which are GitHub-verified MCP servers. The new connectors are available in public preview and join more than 30 services you can already connect, like Slack, Figma, and Sentry. To see the full list, open **Customize** in the Copilot app or browse the [Copilot customization page](https://github.com/copilot/customize?utm_source=connectors-changelog-intro&utm_medium=changelog&utm_campaign=connectors-new-services-dec-2026).

<a id="archive-heading-1"></a>

## [New services you can connect](#archive-heading-1)

-   **Algolia**: Search and analyze your indices.
-   **Attio**: Work with CRM records, tasks, and notes.
-   **Azure DevOps**: Access work items, boards, repositories, and pipelines.
-   **BrowserStack**: Access your test information.
-   **ClickHouse**: Explore schemas and query your ClickHouse Cloud services.
-   **Cypress**: Inspect Cypress Cloud test results and failures.
-   **Evernote**: Read and search your notes.
-   **Fathom**: Access your meeting data.
-   **Fireflies**: Access your meeting transcripts and insights.
-   **Granola**: Search and explore your meeting notes.
-   **Klaviyo**: Work with your campaigns and customer segments.
-   **Plaid**: Explore Plaid Dashboard diagnostics and analytics.
-   **PlanetScale**: Work with your databases and Insights.
-   **Sanity**: Query and manage content in your projects.
-   **Semgrep**: Scan your code for security issues.
-   **Todoist**: Read and manage tasks and projects.
-   **Trello**: Read and manage boards and cards.

For example, you can ask Copilot to implement an Azure DevOps work item, or have it find out why a test failed in Cypress Cloud and fix the code in the same session.

Connect these services once, and you can use them across Copilot.

<a id="archive-heading-2"></a>

## [Connect a service](#archive-heading-2)

You connect these services the same way as any other connector:

-   **Copilot app**: Open **Customize** and select **Connect** on the service you want.
-   **Copilot CLI**: Run `/mcp`, switch to the **Connectors** tab, and select **Connect** on the service you want.
-   **VS Code**: Open the Agents window, go to **Customizations**, and connect the service you want.
-   **github.com**: Browse services on the [Copilot customization page](https://github.com/copilot/customize?utm_source=connectors-changelog-customize-tab&utm_medium=changelog&utm_campaign=connectors-new-services-dec-2026) and select the service you want.

For setup details, see [Copilot connectors](https://docs.github.com/copilot/concepts/customizations/copilot-connectors#where-you-can-use-connectors).

<a id="archive-heading-3"></a>

## [Availability](#archive-heading-3)

Connectors are in public preview for all Copilot plans. With Copilot Business or Copilot Enterprise, an admin needs to enable the **Editor preview features** policy. If your enterprise's MCP allowlist lists connectors individually rather than with a wildcard, an admin also needs to [add the new connectors](https://docs.github.com/enterprise-cloud@latest/copilot/how-tos/administer-copilot/manage-mcp-usage/configure-enterprise-allowlist#allowing-copilot-connectors) to it.

Some services have their own requirements. For example, Azure DevOps needs a Microsoft Entra ID account, and a Cypress Cloud admin needs to turn on the Cloud MCP integration.

See all services in [Supported Copilot connectors](https://docs.github.com/copilot/reference/supported-connectors), and share feedback in our [Community discussion](https://github.com/orgs/community/discussions/211002?utm_source=connectors-changelog-community-discussion&utm_medium=changelog&utm_campaign=connectors-new-services-dec-2026).

Happy coding! 💙
