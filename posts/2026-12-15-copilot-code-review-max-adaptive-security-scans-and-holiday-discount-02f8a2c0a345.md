![The holiday offer card, 30% off automatic Adaptive Copilot reviews, beside the Security settings with Secret Protection AI Scan, License compliance, and Dependency vulnerabilities turned on](https://blog.github.com/media/changelog/copilot-code-review-max-adaptive-security-scans-and-holiday-discount/header.jpeg)

In this changelog, five features in Copilot Code Review including Adaptive review effort, Max review effort, and Secret Protection AI Scan, are now generally available. A new 30% off discount for automatic code reviews with Adaptive effort begins today until Dec 31.

Max, Adaptive, and scan settings saved during the preview now apply even in organizations that had preview features turned off. Because of this, reviews there might use more AI credits.

<a id="archive-heading-1"></a>

## [30% off automatic code reviews with Adaptive effort until Dec 31](#archive-heading-1)

Automatic GitHub Copilot code reviews that run at Adaptive effort and are dispatched from December 15 through December 31, 2026, Pacific time cost 30% less. The offer ends December 31, 2026, at 23:59 PT.

This discount applies to automatic Copilot code reviews at Adaptive effort during the offer period, regardless of how or when automatic review was enabled. Manual reviews and automatic reviews at Lite, Balanced, or Max are not eligible. The prompt to enable automatic reviews is only shown to people who already have a Copilot plan, but users who sign up after the promotion starts are still eligible.

To get the discount, [turn on automatic review](https://docs.github.com/copilot/how-tos/use-copilot-agents/request-a-code-review/configure-automatic-review) with Adaptive as your [review effort level](https://docs.github.com/copilot/how-tos/use-copilot-agents/use-code-review#choosing-a-review-effort-level).

For complete offer details, see the [terms and conditions](https://gh.io/ccr-holiday-promotion-2026).

<a id="archive-heading-2"></a>

## [Adaptive review effort is now generally available](#archive-heading-2)

Adaptive picks the review effort level for each pull request: Copilot looks at its complexity and risk, then reviews it with Lite, Balanced, or Max. Adaptive, previously in public preview, is now generally available.

-   Adaptive never selects a level above the maximum review effort set for your enterprise, organization, or repository.
-   Each review shows which effort level Adaptive picked.
-   You can still choose an effort level yourself when you request a review.

On January 14, 2027, GitHub's built-in default review effort will change from Balanced to Adaptive. It only applies when nothing else sets the level (a level chosen for the review, the level of the pull request's previous review, or a level saved in personal, repository, organization, or enterprise settings). Adaptive can choose Max where your maximum review effort allows it, and Max uses more AI credits than Lite or Balanced. To keep Balanced, choose it as your review effort level in your settings.

<a id="archive-heading-3"></a>

## [Max review effort now generally available](#archive-heading-3)

Some pull requests carry more risk than others, like a change to authentication logic or to a shared library that several services depend on. Max is the most thorough review Copilot offers. It runs independent review passes across models from different providers and reconciles their findings into a single review. Max, previously in public preview, is now generally available.

-   Because Max does more work on each review, it takes longer and uses more AI credits than Lite or Balanced. On average, a review uses an estimated $0.25 USD in AI credits with Lite, $1.50 USD with Balanced, and $10 USD with Max. For typical ranges, see [estimated consumption](https://docs.github.com/copilot/concepts/agent-capabilities/agent-powered-workflows-and-operations/code-review#estimated-consumption).
-   Each additional review, including automatic reviews of new pushes, uses credits again.
-   Select **Max** for a single pull request from the "Reviewers" bar. The maximum review effort setting for your enterprise, organization, or repository controls where Max can run.

<a id="archive-heading-4"></a>

## [Secret Protection AI Scan now generally available](#archive-heading-4)

Copilot code review flags exposed secrets on the lines a pull request adds, so you can remove them before you merge. Secret Protection AI Scan, called secret detection in its public preview, is now generally available.

Secret Protection AI Scan finds two kinds of secrets:

-   **Known formats:** GitHub collaborates with 150+ technical partners through GitHub’s secret scanning partnership program to build high-confidence secret detectors. These 500+ secret types use deterministic methods like regex to find secrets.
-   **AI/ML-detected secrets:** Copilot code review also detects secrets without a recognizable format. It uses LLMs and GitHub’s purpose-built model for secret detection to find exposed secrets.

Secret Protection AI Scan is off by default. To enable it, in your organization or repository settings, click **Copilot**, then **Code review**, and turn on **Secret Protection AI Scan**. Secret scans use [Secret Protection AI credits](https://docs.github.com/billing/concepts/product-billing/github-advanced-security?utm_source=ccr-changelog-secret-protection-ai-credits-docs&utm_medium=changelog#secret-protection-ai-credits).

<a id="archive-heading-5"></a>

## [Dependency vulnerabilities now generally available](#archive-heading-5)

Copilot code review flags a risky dependency in the pull request that adds it so you can fix it before you merge. When a pull request adds or updates a package, Copilot checks it against advisories GitHub has reviewed in the GitHub Advisory Database. Dependency vulnerabilities, previously in public preview, is now generally available.

-   Each comment names the advisories, their severity, and the first patched version when one exists. Low-severity advisories aren't reported.
-   The scan adds to the AI credits a review uses.
-   **Dependency vulnerabilities** is off by default. To enable it, in your organization or repository settings, click **Copilot**, then **Code review**, and turn on **Dependency vulnerabilities**. For more information, see [configuring dependency scans](https://docs.github.com/copilot/how-tos/copilot-on-github/set-up-copilot/configure-code-review?utm_source=ccr-changelog-dependency-scans-docs&utm_medium=changelog#configuring-dependency-scans).

<a id="archive-heading-6"></a>

## [License compliance now generally available](#archive-heading-6)

When a pull request adds or updates a package, Copilot checks the package's license against a built-in set of commonly allowed open source licenses and comments when a license is outside that set. License compliance, previously in public preview, is now generally available.

-   This scan doesn't use your enterprise's license policy. To enforce one, use [open source license compliance](https://docs.github.com/enterprise-cloud@latest/code-security/concepts/supply-chain-security/open-source-license-compliance?utm_source=ccr-changelog-license-compliance-docs&utm_medium=changelog).
-   The scan adds to the AI credits a review uses.
-   **License compliance** is off by default. To enable it, in your organization or repository settings, click **Copilot**, then **Code review**, and turn on **License compliance**. For more information, see [configuring dependency scans](https://docs.github.com/copilot/how-tos/copilot-on-github/set-up-copilot/configure-code-review?utm_source=ccr-changelog-dependency-scans-docs&utm_medium=changelog#configuring-dependency-scans).

If you have any questions or feedback, leave a comment in our [Community discussion](https://github.com/orgs/community/discussions/215301).
