![GitHub App credentials settings showing the Workload federation tab in preview, with no workload federation policies yet and a New policy button.](https://blog.github.com/media/changelog/github-apps-now-trust-actions-workflows-as-credentials/hero.png)

As part of our continued efforts to strengthen GitHub Actions security, GitHub Apps introduced workload federation support for GitHub Actions workflows, now in public preview. A trusted workflow can use its OpenID Connect (OIDC) token as a federated credential to authenticate as an app, reducing the need to store and rotate static GitHub credentials in Actions secrets.

Previously, if your workflows used a GitHub App to access organization resources or other repositories, you had to store and rotate the app's private key. With federated credentials, a workflow's OpenID Connect (OIDC) token is exchanged at runtime to obtain an installation access token without the overhead of secret management around GitHub App private keys.

<a id="archive-heading-1"></a>

### [Get started](#archive-heading-1)

1.  Ask an organization owner or app manager to create a workload federation policy on your GitHub App that has access to the resources your workflow needs. Policy configuration needs to include the repository, workflow file, branch, and event types of your trusted action workflow.
2.  Update your workflow to use `actions/create-github-app-token` v3.5.0 or later. Provide the app’s `client-id`, omit the `private-key` input, and grant `id-token: write` alongside any other permissions the job requires.
3.  When a workflow run matches the policy, the action exchanges its OpenID Connect (OIDC) token for a short-lived installation access token. Use the action’s `token` output in subsequent steps. The token’s access is limited to the permissions and repositories granted to the app installation.
4.  Define up to 10 policies for each GitHub App. Each policy trusts just one workflow file in one repository, running on one branch. To trust more workflows or branches, you'll need to create a policy for each one.
5.  After migrating every workflow that uses the key, remove the static secret from Actions secrets.

![New workload federation policy form with fields for the repository, workflow file, branch, trigger events, audience, and additional claims.](https://blog.github.com/media/changelog/github-apps-now-trust-actions-workflows-as-credentials/workload-federation-policy.png)

This preview supports private GitHub Apps installable only on their owning organization, and workflows in that same organization. GitHub Actions is the first supported issuer, with more flexible policy configurations and trusted issuers planned for upcoming releases.

Learn more about [configuring workload federation for GitHub Apps](https://docs.github.com/apps/creating-github-apps/registering-a-github-app/creating-a-workload-federation-policy-for-a-github-app) and [Security hardening your Actions workflows using workload federation support in GitHub Apps](https://docs.github.com/actions/how-tos/secure-your-work/security-harden-deployments/workload-federation-in-github-apps).

Share your feedback on the public preview in the [GitHub Community discussion](https://github.com/orgs/community/discussions/215931).
