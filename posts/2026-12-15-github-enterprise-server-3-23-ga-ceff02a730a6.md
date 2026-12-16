GitHub Enterprise Server (GHES) 3.23 is now available and introduces new capabilities across the platform. Here are a few highlights in the 3.23 release:

-   When working in GitHub Projects, you can create more precise project views by combining filters with logical `OR`, explicit `AND`, and parentheses for grouping. For example, `(status:Done OR status:Todo) is:issue` shows issues with either status.
    
-   If your enterprise uses GitHub Secret Protection, you can detect unstructured secrets entirely within your network using AI secret detection on GHES, including in air-gapped environments. A self-contained, fine-tuned model runs on the appliance's CPU without a GPU, hosted LLM, or outbound connection. This feature is in public preview and subject to change.
    
-   As a developer, you can identify known malicious packages in PyPI, Maven, RubyGems, NuGet, Go, Rust, and Composer through the GitHub Advisory Database, in addition to npm. The database automatically ingests malware advisories from OpenSSF's malicious-packages repository to expand coverage across these ecosystems.
    
-   By default, Dependabot waits until a package version has been available on its registry for at least three days before opening a version update pull request. Dependabot opens security update pull requests immediately. This cooldown gives maintainers and the community more time to detect and report compromised or buggy releases before users merge updates.
    
-   GitHub Actions helps protect repositories from cache poisoning. Workflows triggered by untrusted events, such as `pull_request_target`, `issue_comment`, and `workflow_run` from fork pull requests, now get read-only cache access when they run from the default branch: they can restore caches but can't save them. Trusted workflows keep read-write access.
    
-   As an OAuth app developer, you can limit token lifetimes by using access tokens that expire after eight hours and refresh tokens to obtain new access tokens. Token expiration is opt-in for existing OAuth apps and the default for newly created apps. You can request expiring tokens with `scope=offline_access` during authorization for testing and gradual rollout, or require expiration in your app registration. Before requiring expiration, you must update all clients to request, store, and use refresh tokens to avoid breaking sign-in for clients that do not support them. This feature is in public preview and subject to change.
    
-   In your GHES cluster, you can now move the Redis primary from a node that also runs other services, such as MySQL, to a dedicated node. Redis then uses the dedicated node's resources and data volume rather than sharing them with those services. This procedure does not attach a new disk to an existing node or use an external Redis service.
    

To learn more about GHES 3.23, check out the [release notes](https://docs.github.com/enterprise-server@3.23/admin/release-notes), or [download it](https://enterprise.github.com/releases/3.23.0/download) now. If you have any issues upgrading to version 3.23 or experience any issues using these new features, please [contact our support team](https://help.github.com/).

Join the [community discussion](https://github.com/orgs/community/discussions/214495) to share your feedback and ask questions.
