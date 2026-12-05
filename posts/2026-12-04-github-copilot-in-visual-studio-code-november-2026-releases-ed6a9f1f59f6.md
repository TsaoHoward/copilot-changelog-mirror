![GitHub Copilot in VS Code November 2026 releases announcement with a new release badge.](https://blog.github.com/media/changelog/github-copilot-in-visual-studio-code-november-2026-releases/social.jpg)

This changelog highlights key updates from VS Code [v1.145](https://code.visualstudio.com/updates/v1_145), [v1.146](https://code.visualstudio.com/updates/v1_146), [v1.147](https://code.visualstudio.com/updates/v1_147), and [v1.148](https://code.visualstudio.com/updates/v1_148), shipped throughout November 2026.

These releases expand how agents work with browsers and remote environments, while Inbox mode and chat windows make it easier to manage parallel tasks. Improvements to sandbox permissions and shell authentication help keep agent work moving while maintaining control over access and execution.

<a id="archive-heading-1"></a>

## [Let agents use your browser and preview remote HTML](#archive-heading-1)

The integrated browser in VS Code makes it possible to preview and test applications without leaving the development environment. It now supports HTML files from remote workspaces, while Browser Use lets agents interact with external browsers.

Browser Use, now in preview, lets Copilot interact directly with the default Chrome or Edge browser, including existing signed-in sessions. For example, ask an agent to check an application's navigation or capture a screenshot.

To get started, install the [GitHub Copilot browser extension](https://chromewebstore.google.com/detail/github-copilot/hblomdgalaelcilcdepgohfcogjiijhe), make sure Node.js 22 or later is on `PATH`, enable `chat.agentHost.browserUse.enabled`, and restart VS Code. In a local Copilot harness session, enter `/plugin enable browser-use`. Approve site access when prompted and complete sign-in and sensitive steps manually.

<video loop="" controls="" autoplay="" muted="" width="100%" aria-label="Demo of Copilot interacting with Chrome or Edge using Browser Use." src="https://blog.github.com/media/changelog/github-copilot-in-visual-studio-code-november-2026-releases/browser-use.mp4"></video>

For remote development, the integrated browser can now preview applications running on remote agent hosts and open HTML files from remote workspaces, including SSH, WSL, and Dev Containers, without copying files locally.

To try these preview capabilities, enable `workbench.browser.enableRemoteProxy`. Right-click a remote HTML file in the Explorer and select **Open in Integrated Browser**. The page and its resources load directly from trusted remote folders.

<a id="archive-heading-2"></a>

## [Prioritize agent sessions with Inbox mode](#archive-heading-2)

The Agents window brings agent sessions across projects and environments into a single workspace. When multiple tasks run in parallel, keeping track of which sessions need input, are still running, or are ready to wrap up becomes increasingly important.

Inbox mode organizes agent sessions much like an email inbox, bringing those that need attention to the top. Workspace and environment filters make it easier to focus on specific projects.

Use **Acknowledge** to set aside sessions that no longer need attention, or **Put on Hold** and **Snooze** to follow up later. New activity or a new notification clears the acknowledgement. Acknowledging a session doesn't stop its agent or archive it.

To try this experimental experience, enable `sessions.list.inboxEnabled` in Settings to expose the **Inbox** toggle, then turn it on in the sessions list.

![Screenshot showing agent sessions organized in Inbox mode in the VS Code Agents window.](https://blog.github.com/media/changelog/github-copilot-in-visual-studio-code-november-2026-releases/inbox-mode-newsletter-image.png)

<a id="archive-heading-3"></a>

## [Give chats their own windows](#archive-heading-3)

Running multiple agent sessions in the Agents window makes it possible to work on several tasks in parallel. With chat windows, now in preview, chats can open in separate windows, making it easier to follow their progress and review changes alongside the relevant editors and terminals.

Each window can contain multiple chats from one or more sessions, with a customizable layout that fits the task. Windows restore with their chats and editors after restarting VS Code.

To get started in Stable, enable `sessions.chatWindows.enabled`, then right-click a chat or session and select **Open in > New Window**. Drag chats, editors, and terminals to rearrange the layout, or use **Move to Main Window** to bring a chat back to the Agents window.

<video loop="" controls="" autoplay="" muted="" width="100%" aria-label="Demo of opening chats in separate windows from the VS Code Agents window." src="https://blog.github.com/media/changelog/github-copilot-in-visual-studio-code-november-2026-releases/chat-windows.mp4"></video>

<a id="archive-heading-4"></a>

## [Manage remote environments and create Dev Containers](#archive-heading-4)

Agent sessions in VS Code can run locally or in connected environments, such as SSH hosts, WSL distributions, and Dev Containers. The redesigned Remote Environments editor in the Agents window makes it easier to manage these environments, with connection status, last activity, and operating system visible at a glance.

Open **Manage Remote Environments** from the Environment picker in chat. If a connection fails, select **Troubleshoot** to identify the issue, retry the connection, or collect a diagnostic report.

To continue agent work across devices, select **Share as GitHub Environment** on a connected SSH host, WSL distribution, or Dev Tunnel. This makes its agent sessions accessible from another device or supported Copilot client.

![Screenshot showing the Remote Environments editor with a connected SSH host being shared as a GitHub Environment.](https://blog.github.com/media/changelog/github-copilot-in-visual-studio-code-november-2026-releases/remote-environments-share-github-environment.webp)

For tasks that benefit from an isolated development environment, such as testing a new runtime or dependency, experimental support for creating Dev Containers for agent sessions makes it possible to run agents in separate Linux workspaces without writing a container configuration.

Enable `chat.agentHost.devContainer.environments.enabled`, then select **More Actions > Create Dev Container** on a connected host with Docker. The new container becomes available in the Environment picker for agent sessions.

![Screenshot showing the Remote Environments editor grouped by type, with Dev Containers on This Computer and on a WSL distribution, and the Create Dev Container action on the Dev Containers group.](https://blog.github.com/media/changelog/github-copilot-in-visual-studio-code-november-2026-releases/dev-container.png)

<a id="archive-heading-5"></a>

## [Grant sandbox access and answer password prompts in chat](#archive-heading-5)

Agent sandboxing limits what terminal commands can access, including files and network resources. Improvements to sandbox permissions and shell authentication help agents continue their work when additional access or user input is required.

When a command is blocked by file or folder restrictions, Copilot can now retry it inside the sandbox with updated permissions. With sandbox bypass enabled, use the approval dropdown to grant access for the session, workspace, or user without allowing the command to run outside the sandbox.

Commands that require interactive authentication, which previously could fail in Copilot harness sessions, can now prompt for input directly in chat. When `sudo -A`, `ssh`, or `git` requests a password, passphrase, or confirmation, the response goes only to the requesting program, not to the model, when the connection can send it privately. In some relayed sessions, VS Code can't send an answer, so you can only cancel the prompt.

![Screenshot showing the Copilot chat password prompt with a masked input field and a note that the response isn't sent to the model.](https://blog.github.com/media/changelog/github-copilot-in-visual-studio-code-november-2026-releases/sandbox.png)

There's more in November, including inline HTML previews, model comparison updates, MCP skills, and Markdown editor enhancements. Browse the full release notes for VS Code [v1.145](https://code.visualstudio.com/updates/v1_145), [v1.146](https://code.visualstudio.com/updates/v1_146), [v1.147](https://code.visualstudio.com/updates/v1_147), and [v1.148](https://code.visualstudio.com/updates/v1_148) to explore everything that's new.

Download the latest version of [VS Code](https://code.visualstudio.com/) and, as always, happy coding!
