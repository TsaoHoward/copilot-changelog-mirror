On-demand secret scanning now extends to VS Code Chat’s Copilot harness sessions, alongside existing support in Copilot CLI, the Copilot app, and supported Copilot SDK integrations. It remains opt-in until January 29, 2027, when it will run by default during on-demand security reviews across these surfaces.

<a id="archive-heading-1"></a>

### [Secret scanning in VS Code Chat](#archive-heading-1)

In the [VS Code 1.149 public preview](https://code.visualstudio.com/updates/v1_149#_detect-secrets-with-security-review-preview), `/security-review` can use GitHub’s purpose-built secret detection model to find credentials without a recognizable format, such as passwords.

To try it, enable `chat.copilot.securityReview.secretDetection.enabled` in VS Code settings, then run `/security-review` in a Copilot harness session. The setting applies to new and resumed sessions. Your organization must allow preview features.

<a id="archive-heading-2"></a>

### [Secret scanning by default in Copilot](#archive-heading-2)

Starting **January 29, 2027**, secret scanning in `security-review` becomes generally available and runs by default when you request a `security-review` in Copilot CLI, the Copilot app, VS Code Chat’s Copilot harness sessions, and supported Copilot SDK integrations authenticated with GitHub.

SDK integrations must meet the authentication requirements described in the [on-demand secret scanning announcement](https://github.blog/changelog/2026-11-17-secret-scanning-on-demand-for-developers-and-agents/#enable-secret-scanning). Secret scanning scans the changes under review—not repository history—and doesn’t run on unrelated chat requests. For current setup instructions, see the on-demand secret scanning announcement.

<a id="archive-heading-3"></a>

### [Estimated secret detection consumption](#archive-heading-3)

Secret scans use [Secret Protection AI Credits](https://docs.github.com/billing/concepts/product-billing/github-advanced-security#secret-protection-ai-credits). The following table shows the estimated AI Credit consumption of the secret detection component of a review.

<table aria-labelledby="estimated-secret-detection-consumption"><thead><tr><th scope="col">Where secret scanning runs</th><th scope="col">Typical range per scan</th></tr></thead><tbody><tr><td>On-demand <code>security-review</code> agent for VS Code Chat, Copilot CLI, Copilot app, and the Copilot SDK</td><td>2 to 10 AI Credits (&#x24;0.02 USD to &#x24;0.10 USD)</td></tr><tr><td>Copilot code review at the Balanced or Max review effort level</td><td>2 to 10 AI Credits (&#x24;0.02 USD to &#x24;0.10 USD)</td></tr><tr><td>Copilot code review at the Lite review effort level</td><td>None. Secret scanning does not run.</td></tr></tbody></table>

These figures are estimates only and cover the secret scanning component of a review. They are not a range for the total consumption of the review. The estimates assume one scan of one to five different files, each submitted once with up to 1 MiB of scanned content.

Consumption depends on the amount of content and the number of files scanned, not on the number of secrets found. Actual consumption can fall outside these ranges and can change.

Lite reviews do not run secret scanning, so they do not consume Secret Protection AI Credits. The other charges for the Copilot code review still apply.
