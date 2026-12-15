GitHub package firewall now checks Python packages pulled from PyPI against your enterprise's policy, extending the protection that previously covered only npm packages.

Previously, teams installing Python dependencies from the public PyPI registry had no way to apply package firewall's security policies to those installs, even if they were already using it to protect their npm installs. Now you can point your Python package manager at your enterprise's package firewall endpoint, and every package it pulls through that endpoint is checked before installation.

With Python package support, you can:

-   Block packages with known malware advisories.
-   Block packages with vulnerabilities at or above a severity you choose.
-   Set a minimum package age before it can be installed.
-   Block attestation downgrades.

Packages that fail your policy are blocked automatically. As with npm, enterprise administrators can allow or block specific packages and review exception requests from enterprise settings.

Package firewall's Python package support is in public preview for GitHub Enterprise Cloud, including data residency, and is free during the preview period. Learn how to set it up in [Protecting endpoints with GitHub package firewall](https://docs.github.com/enterprise-cloud@latest/code-security/how-tos/secure-your-supply-chain/secure-your-dependencies/protecting-endpoints-with-package-firewall).

Join the discussion in [GitHub Community](https://github.com/orgs/community/discussions/210809).
