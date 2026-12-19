![AI Scan flags a high-severity RSA-2048 signing key used for access tokens at line 40 of internal/auth/token_signer.go and recommends reviewing token verifiers before migration.](https://blog.github.com/media/changelog/ai-scan-support-for-cryptographic-strength-and-pqc-migration-alerts-public-previ/header.png)

You can now use AI Scan for repositories in GitHub code scanning to spot weak cryptography and prepare for a move to post-quantum cryptography (PQC).

When reviewing cryptography across repositories, searching for algorithm names shows where they appear, but not whether they are used to secure a connection, verify a signature, or run a test.

AI Scan flags selected uses of:

-   **Weak cryptography** that you may need to replace or configure more securely.
-   **Classical cryptography** that may need review as you plan your PQC migration, even if it is not considered weak today.

Each alert points to the relevant code or configuration, explains why AI Scan flagged it, and recommends what to investigate or change. Review the findings in your repository code scanning alerts to prioritize fixes and migration work. The alerts are a starting point, not a complete cryptographic inventory or a compliance assessment.

These detections are in public preview on GitHub.com and are enabled by default for repositories that use AI Scan. AI Scan is available for public repositories and for private or internal organization repositories with GitHub Code Security or GitHub Advanced Security. It is not available on GitHub Enterprise Server. A GitHub Copilot license is not required, but each scan uses Code Security AI credits and GitHub Actions minutes.

For setup, availability, and billing details, see the [AI Scan documentation](https://docs.github.com/code-security/concepts/code-scanning/ai-scan-for-repositories).
