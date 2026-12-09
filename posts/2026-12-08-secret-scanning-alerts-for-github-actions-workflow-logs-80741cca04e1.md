![Secret scanning alert detected in a GitHub Actions workflow log, showing the Action log location .github/workflows/actions_logs.yml](https://blog.github.com/media/changelog/secret-scanning-alerts-for-github-actions-workflow-logs/header.png)

Secret scanning alerts for GitHub Actions workflow logs are now generally available. They flag supported secrets exposed in workflow logs, in addition to the masking that Actions already applies.

<a id="archive-heading-1"></a>

## [Alerts](#archive-heading-1)

When a workflow run completes, secret scanning checks its logs for [supported provider patterns](https://docs.github.com/code-security/reference/secret-security/supported-secret-scanning-patterns#supported-provider-patterns) and creates alerts in your repository. Filter your repository's secret scanning alerts by `location:actions-logs` to find them. Alerts don't remove credentials from logs, so rotate the credential and check other runs of the same workflow for additional exposures.

Only workflow runs that complete after you enable the feature are scanned. Previously existing logs aren't scanned. Generic patterns, custom patterns, and AI-detected secrets aren't included.

In private and internal repositories, secret scanning opens up to 10 alerts per secret type in each workflow. Closed alerts count toward the limit. This limit doesn't apply to public repositories.

<a id="archive-heading-2"></a>

## [Existing Actions masking](#archive-heading-2)

Actions masking isn't new and applies to everyone, with or without GitHub Secret Protection or GitHub Advanced Security. Before storing logs, Actions masks secrets passed to the job, `GITHUB_TOKEN`, `add-mask` values, and recognized credential formats, including:

<table aria-labelledby="existing-actions-masking"><thead><tr><th scope="col">Provider</th><th scope="col">Already masked by Actions (examples)</th></tr></thead><tbody><tr><td>GitHub</td><td>40-character classic personal access tokens; 93-character fine-grained personal access tokens</td></tr><tr><td>Azure</td><td>Identifiable Storage and Cosmos DB keys</td></tr><tr><td>npm</td><td><code>npm_</code> tokens with a 36-character suffix</td></tr><tr><td>NuGet</td><td><code>oy2</code> API keys</td></tr></tbody></table>

Masked values don't create alerts; supported provider secrets that stay visible can.

<a id="archive-heading-3"></a>

## [Enablement](#archive-heading-3)

Secret scanning alerts for GitHub Actions workflow logs are now generally available to GitHub Enterprise Cloud customers with GitHub Secret Protection or GitHub Advanced Security. Enterprise owners can enable "Secret scanning for Actions workflow logs" in enterprise settings under **Policies > Advanced Security**, by setting "All repositories" to **Enabled**. The policy is off by default and applies only to repositories with secret scanning enabled. Free secret scanning for public repositories doesn't include workflow log scanning.

<a id="archive-heading-4"></a>

## [Learn more](#archive-heading-4)

Learn more in [Secrets detected in GitHub Actions workflow logs](https://docs.github.com/enterprise-cloud@latest/code-security/concepts/secret-security/secret-scanning#secrets-detected-in-github-actions-workflow-logs).
