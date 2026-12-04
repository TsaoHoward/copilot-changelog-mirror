Server-to-server authentication for GitHub Copilot is now generally available. [Introduced in public preview in October](https://github.blog/changelog/2026-10-27-github-copilot-supports-server-to-server-authentication/), this capability lets services and agents built with the Copilot SDK use short-lived GitHub App installation tokens to make requests on behalf of an organization without relying on a signed-in user’s credentials.

Usage is attributed and billed to the organization where the app is installed. Your organization’s model policies, budgets, and spending controls continue to apply. Organization owners can identify app-attributed usage in AI usage CSV reports and stop an app’s access by suspending or uninstalling it.

If you’re already using the public preview, no changes to your existing setup are required.

To get started, see [server-to-server authentication for the Copilot SDK](https://docs.github.com/copilot/how-tos/copilot-sdk/auth/server-to-server-tokens) and [managing GitHub App access to your organization’s Copilot](https://docs.github.com/copilot/how-tos/administer-copilot/manage-for-organization/manage-app-copilot-access).

![social](https://blog.github.com/media/changelog/github-copilot-server-to-server-authentication-is-now-generally-available/image-1.png)
