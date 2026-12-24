This update expands secret scanning's detection coverage:

-   **New detectors:** Secret scanning now alerts you when it detects CrowdStrike CIDs, CrowdStrike Falcon tokens, and GoDaddy personal access tokens in your repositories.
-   **Push protection by default:** When push protection is enabled, it now blocks Buildkite, Cloudflare, Docker, Firebase, Flickr, GitLab, and Siemens secrets by default.

<a id="archive-heading-1"></a>

## [Detectors added](#archive-heading-1)

<table aria-labelledby="detectors-added"><thead><tr><th scope="col">Provider</th><th scope="col">Secret type</th></tr></thead><tbody><tr><td>CrowdStrike</td><td><code>crowdstrike_cid</code></td></tr><tr><td>CrowdStrike</td><td><code>crowdstrike_falcon</code></td></tr><tr><td>GoDaddy</td><td><code>godaddy_personal_access_token</code></td></tr></tbody></table>

`Partner` alerts notify the secret issuer when a secret is found in a public repository through the [secret scanning partnership program](https://docs.github.com/code-security/secret-scanning/secret-scanning-partnership-program/secret-scanning-partner-program). `User` alerts notify you when a secret is found in your repository.

<a id="archive-heading-2"></a>

## [Push protection defaults expanded](#archive-heading-2)

The following detectors are now included in push protection by default. When push protection is enabled, commits that contain these secrets are blocked.

<table aria-labelledby="push-protection-defaults-expanded"><thead><tr><th scope="col">Provider</th><th scope="col">Secret type</th></tr></thead><tbody><tr><td>Buildkite</td><td><code>buildkite_user_access_token</code></td></tr><tr><td>Cloudflare</td><td><code>cloudflare_access_service_token</code></td></tr><tr><td>Docker</td><td><code>docker_swarm_unlock_key</code></td></tr><tr><td>Firebase</td><td><code>firebase_cloud_messaging_server_key</code></td></tr><tr><td>Flickr</td><td><code>flickr_api_key</code></td></tr><tr><td>GitLab</td><td><code>gitlab_pipeline_trigger_token</code></td></tr><tr><td>Siemens</td><td><code>siemens_code_token</code></td></tr></tbody></table>

These updates are free for public repositories and available for organization-owned private and internal repositories with GitHub Secret Protection.

<a id="archive-heading-3"></a>

## [Learn more](#archive-heading-3)

Learn more about [secret scanning](https://docs.github.com/code-security/secret-scanning/introduction/about-secret-scanning) and see the [full list of supported secrets](https://docs.github.com/code-security/secret-scanning/introduction/supported-secret-scanning-patterns).
