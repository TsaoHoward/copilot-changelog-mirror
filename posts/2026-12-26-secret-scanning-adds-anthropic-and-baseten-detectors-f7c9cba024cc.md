This update expands secret scanning's detection coverage:

-   **New detectors:** Secret scanning now alerts you when it detects Anthropic OAuth tokens and client secrets, Baseten API keys, LogicMonitor SCIM tokens, and Stone Pagamentos Transactional PRD API keys in your repositories.
-   **Push protection by default:** When push protection is enabled, it now blocks Anthropic OAuth tokens and client secrets by default.

<a id="archive-heading-1"></a>

## [Secret scanning partner](#archive-heading-1)

When a Baseten API key is found in a public repository, GitHub reports it to Baseten through the [secret scanning partnership program](https://docs.github.com/code-security/secret-scanning/secret-scanning-partnership-program/secret-scanning-partner-program) so the key can be revoked or rotated.

<table aria-labelledby="secret-scanning-partner"><thead><tr><th scope="col">Provider</th><th scope="col">Secret type</th></tr></thead><tbody><tr><td>Baseten</td><td><code>baseten_api_key</code></td></tr></tbody></table>

<a id="archive-heading-2"></a>

## [Detectors added](#archive-heading-2)

<table aria-labelledby="detectors-added"><thead><tr><th scope="col">Provider</th><th scope="col">Secret type</th></tr></thead><tbody><tr><td>Anthropic</td><td><code>anthropic_oauth_access_token</code></td></tr><tr><td>Anthropic</td><td><code>anthropic_oauth_client_secret</code></td></tr><tr><td>Anthropic</td><td><code>anthropic_oauth_refresh_token</code></td></tr><tr><td>Baseten</td><td><code>baseten_api_key</code></td></tr><tr><td>LogicMonitor</td><td><code>logicmonitor_scim_token</code></td></tr><tr><td>STONE PAGAMENTOS S.A.</td><td><code>transactional_prd_api_key</code></td></tr></tbody></table>

`Partner` alerts notify the secret issuer when a secret is found in a public repository through the [secret scanning partnership program](https://docs.github.com/code-security/secret-scanning/secret-scanning-partnership-program/secret-scanning-partner-program). `User` alerts notify you when a secret is found in your repository.

<a id="archive-heading-3"></a>

## [Push protection defaults expanded](#archive-heading-3)

The following detectors are now included in push protection by default. When push protection is enabled, commits that contain these secrets are blocked.

<table aria-labelledby="push-protection-defaults-expanded"><thead><tr><th scope="col">Provider</th><th scope="col">Secret type</th></tr></thead><tbody><tr><td>Anthropic</td><td><code>anthropic_oauth_access_token</code></td></tr><tr><td>Anthropic</td><td><code>anthropic_oauth_client_secret</code></td></tr><tr><td>Anthropic</td><td><code>anthropic_oauth_refresh_token</code></td></tr></tbody></table>

These updates are free for public repositories and available for organization-owned private and internal repositories with GitHub Secret Protection.

<a id="archive-heading-4"></a>

## [Learn more](#archive-heading-4)

Learn more about [secret scanning](https://docs.github.com/code-security/secret-scanning/introduction/about-secret-scanning) and see the [full list of supported secrets](https://docs.github.com/code-security/secret-scanning/introduction/supported-secret-scanning-patterns).
