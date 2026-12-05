GitHub Code Quality now has a **Code coverage** view for each repository, in public preview. Code coverage measures the percentage of reported source-code lines that your tests execute. In your repository's Code Quality area, go to **Code coverage** to see your current coverage, how it's changed over time, and how it compares with a coverage target.

<a id="archive-heading-1"></a>

## [What's in the view](#archive-heading-1)

-   **Current coverage:** The line coverage percentage for your default branch, based on your latest coverage reports. If you upload more than one report, for example one per language or test suite, we combine them and count lines covered by more than one report once.
-   **Coverage history:** A line chart of default-branch line coverage for the last 30 days, with 14-day and 90-day options. History updates once a day.
-   **Coverage target:** Repository admins and maintainers can set a target for overall default-branch line coverage, and anyone who can see Code Quality results can view it. The target is for display only and doesn't block merges.

<a id="archive-heading-2"></a>

## [Get started](#archive-heading-2)

To use the view, enable GitHub Code Quality for your repository and upload Cobertura XML coverage reports from your default branch. Learn more about [viewing code coverage for your repository](https://docs.github.com/enterprise-cloud@latest/code-security/how-tos/maintain-quality-code/view-repository-coverage).

The code coverage view is available in public preview on GitHub Enterprise Cloud and GitHub Team, including GitHub Enterprise Cloud with data residency. It isn't available on GitHub Enterprise Server.

![social](https://blog.github.com/media/changelog/repository-code-coverage-view-is-now-in-public-preview/image-1.png)
