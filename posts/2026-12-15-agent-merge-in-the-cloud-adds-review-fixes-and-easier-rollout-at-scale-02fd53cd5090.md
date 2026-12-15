![Agent Merge automatically addressing pull request feedback](https://blog.github.com/media/changelog/agent-merge-in-the-cloud-adds-review-fixes-and-easier-rollout-at-scale/header.png)

With Agent Merge, Copilot watches your pull request and automatically fixes blockers that stand in the way of merging, so pull requests merge more quickly. Agent Merge is available in the cloud, and locally in the GitHub Copilot App and Visual Studio Code.

Agent Merge in the cloud can now automatically address review feedback and code scanning alerts on your pull requests. You can also enable it automatically across repositories in your organization, so developers don't have to turn it on for each pull request.

<a id="archive-heading-1"></a>

## [Automatically handle pull request feedback](#archive-heading-1)

In addition to fixing failed Actions workflows and resolving merge conflicts, Agent Merge in the cloud can now automatically address:

-   Pull request reviews from Copilot code review.
-   Pull request reviews from human reviewers.
-   Code scanning alerts from GitHub Advanced Security.

You can choose which issues Copilot addresses automatically when enabling Agent Merge. When a selected issue happens, Copilot starts working in a cloud development environment to fix it. Copilot posts an update to the pull request timeline when it starts work, and you can follow its progress in the merge box.

![Screenshot of a pull request's merge box where Agent Merge is fixing review comments](https://blog.github.com/media/changelog/agent-merge-in-the-cloud-adds-review-fixes-and-easier-rollout-at-scale/merge-box@2x.png)

<a id="archive-heading-2"></a>

## [Automatically enable Agent Merge for every pull request](#archive-heading-2)

With **pull request policies**, you can now automatically enable Agent Merge and choose which issues Copilot addresses, so developers don't have to click **Watch and fix** on every pull request.

-   **Repository administrators** can enable Agent Merge for every eligible pull request in their repository.
-   **Organization owners** can enable Agent Merge across multiple repositories with a single policy. You can select specific repositories or target repositories by name or properties, like with rulesets.

![Screenshot of the form for creating a pull request policy at the repository level](https://blog.github.com/media/changelog/agent-merge-in-the-cloud-adds-review-fixes-and-easier-rollout-at-scale/policy@2x.png)

Agent Merge usage is billed to the user who opened the pull request. Pull requests opened by users without Copilot licenses (including bots) will not be automatically enrolled for Agent Merge.

<a id="archive-heading-3"></a>

## [Getting started with Agent Merge in the cloud](#archive-heading-3)

To try Agent Merge, click **Watch and fix** in your pull request's merge box. You can choose what you want Copilot to fix. If you're happy with Agent Merge, you can enable it for every pull request you open from your user settings.

Agent Merge in the cloud is available on all paid GitHub Copilot plans. To learn more, see [getting pull requests ready to merge with Agent Merge](https://docs.github.com/copilot/how-tos/copilot-on-github/use-copilot-agents/watch-and-fix-pull-requests#enabling-agent-merge-automatically).
