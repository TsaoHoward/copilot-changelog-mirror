![Menu for an automation showing the Copy and Share options](https://blog.github.com/media/changelog/copilot-automations-easier-sharing-and-new-tools/header.jpg)

You can now copy automations between repositories and share them with others using a link. Automations can also work with issue and pull request artifacts and switch between branches.

With automations, you can combine prompts, triggers, and tools to build workflows tailored to your team. Copilot runs autonomously in the cloud, using only the tools you've allowed.

<a id="archive-heading-1"></a>

## [Copy and share automations](#archive-heading-1)

Once you've built an automation, you can reuse it across repositories without recreating it from scratch.

-   **Copy** an automation directly to another repository you have write access to.
-   **Share** an automation using a link that others can use to import it into their own repositories.

Both options preserve the automation's triggers, tools, and prompt.

![Screenshot of an automation with the menu opened, showing the "Copy" and "Share" options](https://blog.github.com/media/changelog/copilot-automations-easier-sharing-and-new-tools/automations-menu@2x.png)

When you share an automation, the link captures a snapshot of your automation at the time you create it. If you make changes later, you'll need to generate a new link to share them.

<a id="archive-heading-2"></a>

## [Work with issue and pull request artifacts](#archive-heading-2)

Automations can now read, create, and manage issue and pull request artifacts. This allows Copilot to attach its outputs and findings directly to issues and pull requests.

For example, you can build an automation that:

-   **Reproduces reported bugs**: When someone opens an issue labeled `bug`, Copilot attempts to reproduce it and attaches reproduction steps and evidence to the issue as an artifact.
-   **Tests pull requests in a browser**: When a pull request is marked as ready for review, Copilot tests the changes in a browser and attaches the results, including a video, to the pull request as an artifact.

<video src="https://blog.github.com/media/changelog/copilot-automations-easier-sharing-and-new-tools/automation-issue-artifact.mp4#t=0.001" aria-label="Video of an issue with a reproduction steps issue artifact added by an automation" controls="" muted="" loop="" playsinline="" preload="metadata" data-autoplay=""></video>

To get started, add one or more of the following tools to your automation: **Read issue artifacts**, **Write issue artifacts**, **Read PR artifacts**, or **Write PR artifacts**.

<a id="archive-heading-3"></a>

## [Switch between branches](#archive-heading-3)

By default, automation runs are locked to one branch. Automations triggered from a pull request use its branch. Other automations start on a new, randomly named branch created from your repository's default branch.

You can now give your automation the **Change branch** tool to allow it to switch between branches. For example, you can have a scheduled automation update the same long-running pull request across multiple runs, or have Copilot follow your team's branch naming conventions.

<a id="archive-heading-4"></a>

## [Get started with automations](#archive-heading-4)

Automations are available in private and internal repositories on all paid Copilot plans.

You can create and manage automations from:

-   The **Agents** tab in the repository on github.com.
-   The **Automations** tab in the GitHub Copilot app.
-   The **Automations** tab in the Agents window in Visual Studio Code.

To get started, see [Creating automations with Copilot cloud agent](https://docs.github.com/enterprise-cloud@latest/copilot/how-tos/use-copilot-agents/cloud-agent/create-automations), or explore [three examples of workflows you can automate](https://docs.github.com/enterprise-cloud@latest/copilot/tutorials/automate-workflows).

If you have any questions or feedback, leave a comment in our [Community discussion](https://github.com/orgs/community/discussions/215594).
