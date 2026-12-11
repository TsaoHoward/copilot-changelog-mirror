![The GitHub Desktop Changes panel in dark mode, centered on a dark green glow, where the Copilot icon animates above "Let Copilot write your commits" and the Commit to main button](https://blog.github.com/media/changelog/github-desktop-4-0-account-aware-authorship-and-copilot-assisted-commits-ga-ga/header.png)

GitHub Desktop 4.0 is here, with two big changes to how you commit: each account gets its own commit identity, and GitHub Copilot groups your changes into focused commits for you.

<a id="archive-heading-1"></a>

## [Account-aware commit authorship](#archive-heading-1)

Earlier releases added multi-domain support, and GitHub Desktop 3.7.0 let you sign in with personal and work accounts side by side, including multiple accounts on the same host. Until now, a repository's assigned account decided how Desktop signed in, but your commits still used the name and email from your Git configuration, so a commit in a work repository could carry your personal email, or the reverse. In this release, each repository also commits as its assigned account. In GitHub Desktop 4.0, you can:

-   **Set a commit name and email for each account.** Repositories assigned to that account use it automatically, without changing the identity other Git applications use.
-   **Choose which repositories use an account** directly from Accounts settings.
-   **Pick an account when you create a new repository.**
-   **Opt in to sharing these identities with external Git applications.** If you want your terminal or editor to use the same authorship defaults, you can turn this on. It's off unless you choose it.

<video src="https://blog.github.com/media/changelog/github-desktop-4-0-account-aware-authorship-and-copilot-assisted-commits-ga-ga/account-aware-authorship.mp4" poster="https://blog.github.com/media/changelog/github-desktop-4-0-account-aware-authorship-and-copilot-assisted-commits-ga-ga/account-aware-authorship.png" aria-label="Promo video for multi-account support in GitHub Desktop, with music and on-screen text. It shows GitHub.com and GitHub Enterprise accounts signed in together, a clone dialog that groups repositories by account and host, assigning repositories to an account, and committing with a separate name and email for each account. It ends with &quot;Work. Personal. Enterprise. One Desktop.&quot;" controls="" playsinline="" preload="metadata"></video>

<a id="archive-heading-2"></a>

## [Copilot-assisted commits](#archive-heading-2)

Copilot has been able to write a commit message for one commit at a time. With Copilot-assisted commits, you select the changes you want to include and Copilot plans, splits, and creates the commits for you, each focused and with its own generated message. You stay in control of the Git operations, and you can recover if something goes wrong.

Copilot-assisted commits are available to users on all [GitHub Copilot plans](https://docs.github.com/copilot/get-started/plans).

<video src="https://blog.github.com/media/changelog/github-desktop-4-0-account-aware-authorship-and-copilot-assisted-commits-ga-ga/copilot-assisted-commits.mp4" poster="https://blog.github.com/media/changelog/github-desktop-4-0-account-aware-authorship-and-copilot-assisted-commits-ga-ga/copilot-assisted-commits.png" aria-label="Promo video for Copilot-assisted commits in GitHub Desktop, with music and on-screen text. Mona selects changes and chooses Commit with Copilot, Copilot groups search, export, and archive changes from a shared file into three proposed commits, and the Desktop history shows the three focused commits. It ends with &quot;You pick the changes. Copilot finds the commits.&quot;" controls="" playsinline="" preload="metadata"></video>

<a id="archive-heading-3"></a>

### [The road to 4.0](#archive-heading-3)

GitHub Desktop 4.0 builds on a run of releases that changed how you commit, review and work with Copilot.

-   **Copilot in your workflow:** Copilot began by generating single commit messages, then added Copilot as a co-author and resolved merge conflicts with Copilot. Git worktrees support using Copilot to run multiple workstreams in parallel.
-   **History and pull requests:** reset to a previous commit, check out any commit, preview your pull request before you open it, and get notified of pull request comments.
-   **Commit workflow and safeguards:** add a Signed-off-by trailer, create empty commits, run Git hooks with the option to bypass them, see repository rule violations and secret scanning push protection blocks, use custom editors and shells, and sign in with short-lived tokens.

<a id="archive-heading-4"></a>

## [Getting started](#archive-heading-4)

[Download or update to GitHub Desktop 4.0](https://github.com/apps/desktop) to get started. GitHub Desktop is free to download and use, and Copilot-powered features require access to GitHub Copilot.

To learn more about these workflows, see the [GitHub Desktop documentation](https://docs.github.com/desktop). Have feedback or found an issue? [Open an issue in the desktop/desktop repository](https://github.com/desktop/desktop/issues/new/choose).
