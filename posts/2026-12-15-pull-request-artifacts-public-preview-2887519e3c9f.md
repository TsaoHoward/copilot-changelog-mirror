![The Artifacts tab on a GitHub pull request, showing an example matrix that highlights potential conflicts between open pull requests.](https://blog.github.com/media/changelog/pull-request-artifacts-public-preview/header.png)

Pull requests now have an **Artifacts** tab, a dedicated place for people, apps, and agents to attach analysis, demos, and other kinds of interactive evidence about a change. Pull request artifacts are now available in public preview.

Artifacts are Markdown or HTML attachments that live on a pull request. Markdown artifacts can include images and videos. HTML artifacts can also be richly interactive. Each artifact can be tied to a specific commit, so you know which version it describes.

Artifacts help developers understand a change and are not tied to a fixed set of reports. You can build the analysis and interactions you need, from short Markdown summaries to rich, self-contained HTML reports. Agents can also read artifacts to investigate regressions, suggest improvements, or confirm fixes.

<a id="archive-heading-1"></a>

## [What you can share](#archive-heading-1)

Use agents and workflows to create artifacts such as:

1.  **Visual comparisons:** Generate before-and-after screenshots showing how code changes alter a website's UI, with side-by-side comparisons of desktop and mobile layouts.
    
    ![A visual diff artifact comparing the website before and after a UI change](https://blog.github.com/media/changelog/pull-request-artifacts-public-preview/visual-diff-dark.png)
    
2.  **Performance analysis:** Analyze how code changes impact performance metrics like page load times and show the results visually.
    
    ![A performance analysis artifact presenting the impact of code changes on website performance](https://blog.github.com/media/changelog/pull-request-artifacts-public-preview/performance-analysis-dark.png)
    
3.  **Architecture diagrams:** Visualize how code changes alter the system design, saving reviewers from piecing these details together from line-by-line diffs.
    
    ![An architecture artifact diagramming the flow of album metadata through a music server](https://blog.github.com/media/changelog/pull-request-artifacts-public-preview/architecture-diagram-dark.png)
    
4.  **Code tours:** Write a high-level summary of a pull request including what a change does, key issues for reviewers, and visuals showing how new fields flow in the system.
    
    ![A code tour artifact explaining a change and visualizing how new fields flow through the system](https://blog.github.com/media/changelog/pull-request-artifacts-public-preview/code-tour-dark.png)
    
5.  **Code review summaries:** Copilot code review publishes its overview as an artifact summarizing its findings.
    
    ![A Copilot code review artifact summarizing six findings and where reviewers should focus](https://blog.github.com/media/changelog/pull-request-artifacts-public-preview/code-review-summary-dark.png)
    

<a id="archive-heading-2"></a>

## [Why it matters](#archive-heading-2)

As agents write and review more code, reviewers can spend more time understanding what a change does and how it affects a product and less time reading diffs. Today, that evidence is often in detailed conversations on the pull request, mixed in with comments and follow-ups. Artifacts enable a consistent, rich, and interactive home for this context.

This means:

-   **Faster reviews:** Reviewers can focus on evidence like images, videos, and visualizations and the most important issues in pull requests.
-   **One place for evidence:** People and agents manage all the assets for a change in the same place, without losing important information in a long timeline.
-   **More confidence in agent-written code:** When an agent attaches proof of what it checked, reviewers can verify its work and focus on the issues that matter most.
-   **New types of interactivity**: Combining artifacts and agents enables new types of interactivity and insights on pull requests.

<a id="archive-heading-3"></a>

## [Get Started](#archive-heading-3)

Pull request artifacts are available to everyone in public preview on github.com. Enable artifacts by opening the **Feature Preview** tab and enabling "Pull Request Artifacts".

After enabling pull request artifacts for your account, open a pull request and select the **Artifacts** tab to view what's been shared. You can publish artifacts several ways:

-   **[REST API](https://docs.github.com/en/rest):** Use `PUT /repos/{owner}/{repo}/pulls/{pr_number}/artifacts/{name}` to create or update an artifact.
-   **[GitHub CLI](https://cli.github.com/):** Use the `gh-pr-artifact` extension (`gh pr-artifact`) to publish from your terminal or have an agent publish for you.
-   **[GitHub MCP Server](https://github.com/github/github-mcp-server):** Turn on the `pull_request_artifacts` feature in [GitHub MCP Server v2.3.0 or later](https://github.com/github/github-mcp-server/blob/v2.3.0/docs/feature-flags.md) so agents can read and write artifacts.

You can create automations to publish artifacts using GitHub Actions, Agentic Workflows, and Copilot automations.

Explore the [sample repository](https://github.com/github/pr-artifacts-getting-started) and the [artifacts on a pull request](https://github.com/github/pr-artifacts-getting-started/pull/1/artifacts/4) for examples of visual comparisons, performance reports, and code tours. Use these as a starting point for building your own Markdown or self-contained HTML artifacts with agents and workflows.

Learn more in [our documentation on adding artifacts to a pull request](https://docs.github.com/pull-requests/how-tos/review-pull-requests/adding-artifacts-to-a-pull-request).

<a id="archive-heading-4"></a>

## [Share your feedback](#archive-heading-4)

Join the [GitHub Community](https://github.com/orgs/community/discussions/214960) to tell us what you think and help shape the public preview.
