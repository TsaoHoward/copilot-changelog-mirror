![Secret scanning's Secret type filter showing Google API Key and Lightfield API Key.](https://blog.github.com/media/changelog/secret-scanning-adds-lightfield-cuts-google-false-positives-ga/header.png)

This update expands secret scanning's detection coverage:

-   **New detector:** Lightfield secrets are now detected.
-   **Fewer false positives:** Google detectors include additional false-positive filtering.

<a id="archive-heading-1"></a>

## [Detectors added](#archive-heading-1)

Secret scanning now automatically detects the following new secret type in your repositories.

<table aria-labelledby="detectors-added"><thead><tr><th scope="col">Provider</th><th scope="col">Secret type</th></tr></thead><tbody><tr><td>Lightfield</td><td><code>lightfield_api_key</code></td></tr></tbody></table>

`Partner` secrets are automatically reported to the secret issuer when found in public repositories through the [secret scanning partnership program](https://docs.github.com/code-security/secret-scanning/secret-scanning-partnership-program/secret-scanning-partner-program). `User` secrets generate secret scanning alerts when found in public or private repositories.

<a id="archive-heading-2"></a>

## [False positives reduced](#archive-heading-2)

The following detector improvements reduce false-positive matches for supported secrets.

<table aria-labelledby="false-positives-reduced"><thead><tr><th scope="col">Provider</th><th scope="col">Secret type</th><th scope="col">Improvement</th></tr></thead><tbody><tr><td>Google</td><td><code>google_api_key</code></td><td>Exclude non-secret API keys published in Google Cloud SDK tooling.</td></tr></tbody></table>

![Secret scanning's Secret type filter showing Google API Key and Lightfield API Key.](https://blog.github.com/media/changelog/secret-scanning-adds-lightfield-cuts-google-false-positives-ga/lightfield-google-secret-scanning-alerts.png)

These updates are free for public repositories and available for organization-owned private and internal repositories with GitHub Secret Protection.

<a id="archive-heading-3"></a>

## [Learn more](#archive-heading-3)

Learn more about [secret scanning](https://docs.github.com/code-security/secret-scanning/introduction/about-secret-scanning) and see the [full list of supported secrets](https://docs.github.com/code-security/secret-scanning/introduction/supported-secret-scanning-patterns) in our documentation.
