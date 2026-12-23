This update expands secret scanning's detection coverage:

-   **New detector:** Secret scanning now alerts you when it detects Confluent Cloud API secrets in your repositories.
-   **Push protection by default:** Push protection now blocks commits that contain Confluent Cloud API secrets by default.

<a id="archive-heading-1"></a>

## [Detectors added](#archive-heading-1)

<table aria-labelledby="detectors-added"><thead><tr><th scope="col">Provider</th><th scope="col">Secret type</th></tr></thead><tbody><tr><td>Confluent</td><td><code>confluent_cloud_api_secret</code></td></tr></tbody></table>

`Partner` alerts notify the secret issuer when a secret is found in a public repository through the [secret scanning partnership program](https://docs.github.com/code-security/secret-scanning/secret-scanning-partnership-program/secret-scanning-partner-program). `User` alerts notify you when a secret is found in your repository.

<a id="archive-heading-2"></a>

## [Push protection defaults expanded](#archive-heading-2)

The following detector is now included in push protection by default. Repositories with secret scanning enabled, including free public repositories, will have commits containing this secret automatically blocked.

<table aria-labelledby="push-protection-defaults-expanded"><thead><tr><th scope="col">Provider</th><th scope="col">Secret type</th></tr></thead><tbody><tr><td>Confluent</td><td><code>confluent_cloud_api_secret</code></td></tr></tbody></table>

These updates are free for public repositories and available for organization-owned private and internal repositories with GitHub Secret Protection.

<a id="archive-heading-3"></a>

## [Learn more](#archive-heading-3)

Learn more about [secret scanning](https://docs.github.com/code-security/secret-scanning/introduction/about-secret-scanning) and see the [full list of supported secrets](https://docs.github.com/code-security/secret-scanning/introduction/supported-secret-scanning-patterns).
