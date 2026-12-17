You can now schedule AI Scan for repositories to run weekly on the default branch, so you can keep scans running without manually starting each one. Weekly scans can be enabled in repository settings or through the REST API.

<a id="archive-heading-1"></a>

## [Schedule weekly scans](#archive-heading-1)

After AI Scan for repositories is enabled, repository administrators and security managers can turn on a weekly schedule in repository settings.

![Repository settings showing AI Scan for repositories and Weekly scan both turned on.](https://blog.github.com/media/changelog/code-scanning-automatic-triggers-for-full-repo-ai-scans-public-preview/weekly-scan-settings.png)

Weekly scans are spread across the week, so your first scan may not run immediately. After the first scheduled scan is completed, the repository is scanned at the same day and time each week. If you want results sooner, you can manually start a scan for a single repository from its code scanning alerts list page, or select up to 20 repositories from the organization-level code scanning alert list. Starting an on-demand scan does not change the weekly schedule. If an on-demand scan is already running when a weekly scan is due, the weekly scan is skipped.

The code scanning page shows when the last scan ran, whether it was part of the weekly schedule or triggered on demand. You can also see when the next weekly scan is scheduled.

To manage the weekly schedule through the repository-level AI Scan REST API, set `scheduled_repository_scan` to `enabled` or `disabled` when updating AI Scan enablement for a repository.

<a id="archive-heading-2"></a>

## [Who can use it](#archive-heading-2)

Weekly scheduled AI Scan for repositories is in public preview for GitHub Team and GitHub Enterprise Cloud. It is not available on GitHub Enterprise Server.

Each scan, whether scheduled or started on demand, consumes Code Security AI credits and GitHub Actions minutes on GitHub-hosted runners.

<a id="archive-heading-3"></a>

## [Learn more](#archive-heading-3)

Read the [AI Scan for repositories documentation](https://docs.github.com/code-security/concepts/code-scanning/ai-scan-for-repositories) and the [REST API reference for AI Scan enablement](https://docs.github.com/rest/code-scanning/code-scanning?apiVersion=2026-03-10#update-ai-scan-enablement-for-a-repository).
