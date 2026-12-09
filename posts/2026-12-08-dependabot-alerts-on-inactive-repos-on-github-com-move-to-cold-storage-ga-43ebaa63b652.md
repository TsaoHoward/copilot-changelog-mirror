GitHub now turns off Dependabot alerts on most repositories with no activity in the past year. Their existing alerts are archived, not deleted, and you can restore them at any time. With vulnerability discovery and alert volume growing quickly, this keeps Dependabot fast and reliable for the repositories you’re actively developing.

<a id="archive-heading-1"></a>

## [What counts as activity](#archive-heading-1)

GitHub counts any of these as activity:

-   Pushing to any branch or tag
-   Creating the repository
-   Turning on Dependabot alerts

<a id="archive-heading-2"></a>

## [Turn alerts back on](#archive-heading-2)

Any push to the repository automatically turns Dependabot alerts back on. You can also turn them on in the repository’s settings. Either way, GitHub restores the archived alerts, and the one-year clock starts over.

<a id="archive-heading-3"></a>

## [Keep alerts on regardless of activity](#archive-heading-3)

GitHub won’t turn off alerts on repositories with an enforced security configuration that enables Dependabot alerts. It also skips repositories in enterprises whose Dependabot alerts policy doesn’t allow repository administrators to enable or disable alerts.

This change applies to all plans on github.com and to GitHub Enterprise Cloud with data residency. For data residency customers, archived alerts are stored in the same region as the rest of your enterprise’s data. It doesn’t apply to GitHub Enterprise Server. Learn more about [managing Dependabot alerts](https://docs.github.com/code-security/dependabot/dependabot-alerts/viewing-and-updating-dependabot-alerts).
