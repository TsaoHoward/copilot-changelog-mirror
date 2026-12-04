![A Copilot code review comment on a package.json line that adds node-fetch 2.6.6, flagging a high-severity advisory and naming 2.6.7 as the first patched version](https://blog.github.com/media/changelog/copilot-code-review-dependency-scans/header.jpeg)

Copilot code review can now flag a risky dependency in the pull request that adds it, so you can fix it before you merge. Both scans are in public preview and subject to change.

They're available to Copilot Pro, Pro+, Max, Business, and Enterprise plans, and add to the AI credits a review uses.

<a id="archive-heading-1"></a>

## [🛡️ Dependency vulnerabilities](#archive-heading-1)

When a pull request adds or updates a package, Copilot checks it against advisories GitHub has reviewed in the GitHub Advisory Database. Each comment names the advisories, their severity, and the first patched version when one exists. Low-severity advisories aren't reported.

<a id="archive-heading-2"></a>

## [📜 License compliance](#archive-heading-2)

Copilot checks the license of each added or updated package against a built-in set of commonly allowed open source licenses, and comments when a license is outside that set. Packages without license information aren't flagged.

This scan doesn't use your enterprise's license policy. To enforce one, use [open source license compliance](https://docs.github.com/enterprise-cloud@latest/code-security/concepts/supply-chain-security/open-source-license-compliance?utm_source=ccr-changelog-license-compliance-docs&utm_medium=changelog). On branches where a ruleset requires its results before merging, this scan doesn't run.

<a id="archive-heading-3"></a>

## [⚙️ Turn on the scans](#archive-heading-3)

Both scans are off by default. In your organization or repository **Settings**, click **Copilot**, then **Code review**, and turn on **Dependency vulnerabilities**, **License compliance**, or both. A repository's setting overrides its organization's default.

To get started, see [Configuring dependency scans](https://docs.github.com/copilot/how-tos/copilot-on-github/set-up-copilot/configure-code-review?utm_source=ccr-changelog-dependency-scans-docs&utm_medium=changelog#configuring-dependency-scans).
