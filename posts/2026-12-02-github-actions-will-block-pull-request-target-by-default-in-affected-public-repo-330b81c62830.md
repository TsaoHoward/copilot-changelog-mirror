Starting Wednesday, December 2, 2026, GitHub Actions will block `pull_request_target` workflows by default in affected public repositories unless an applicable GitHub Actions event policy explicitly allows them.

This is a reminder of the change we [announced on November 2](https://github.blog/changelog/2026-11-02-pull_request_target-blocked-by-default-december-2/). The enforcement date hasn't changed.

Workflows triggered by `pull_request_target` run in the base repository's context and can access its secrets. Running untrusted code from a fork in that context can expose secrets or compromise your build pipeline.

Private and internal repositories aren't affected, and an applicable event policy you've already configured still applies.

If you maintain workflows that respond to pull requests from forks, check **Policy insights** for blocked workflow runs. Update affected workflows to use a safer event, such as `pull_request`, where appropriate. If a workflow requires `pull_request_target`, create or update an applicable GitHub Actions event policy to explicitly allow it. You can scope the policy to specific workflow files. Only allow the event after confirming your workflow won't execute untrusted pull request code with access to secrets or a privileged token.

This change will apply to affected public repositories on GitHub Free, GitHub Team, and GitHub Enterprise Cloud.

For details, see [the default policy for pull\_request\_target](https://docs.github.com/actions/reference/security/securely-using-pull_request_target#default-policy-for-pull_request_target) and [how to configure event policies and view policy insights](https://docs.github.com/actions/how-tos/administer/control-workflow-execution).
