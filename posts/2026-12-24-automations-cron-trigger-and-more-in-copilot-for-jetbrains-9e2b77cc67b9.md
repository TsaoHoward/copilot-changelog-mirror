![GitHub logo beside JetBrains logo on a green grid background](https://blog.github.com/media/changelog/automations-cron-trigger-and-more-in-copilot-for-jetbrains/header.png)

This update brings inline chat handoff, more scheduling options for automations, and new ways to start remote sessions in GitHub Copilot for JetBrains. It also adds MCP elicitation support and lets you exclude internal hosts from the custom HTTP proxy.

<a id="archive-heading-1"></a>

## [What's new](#archive-heading-1)

<a id="archive-heading-2"></a>

### [Continue an inline chat in Copilot Chat](#archive-heading-2)

Select **Continue in Chat** to move an active conversation from inline chat to Copilot Chat. Any changes you haven't accepted move with the conversation, and inline chat sessions stay in your chat history so you can revisit them later.

![Inline chat's Continue in Chat button](https://blog.github.com/media/changelog/automations-cron-trigger-and-more-in-copilot-for-jetbrains/inline-chat-continue-in-chat.png)

<a id="archive-heading-3"></a>

### [Schedule and stop automations in preview](#archive-heading-3)

You can use a cron trigger to schedule a task at specific times, and stop an active run from its run details.

![Automations cron trigger](https://blog.github.com/media/changelog/automations-cron-trigger-and-more-in-copilot-for-jetbrains/automations-cron-trigger.png)

<a id="archive-heading-4"></a>

### [Start sessions from either side of a remote connection](#archive-heading-4)

You can start a chat session directly in a connected remote environment if the remote host permits it. With remote access enabled, other Copilot clients can also start sessions on your computer. The "Allow creating new sessions" setting is on by default, and those sessions appear as shared after the first message arrives.

![Allow creating new sessions setting](https://blog.github.com/media/changelog/automations-cron-trigger-and-more-in-copilot-for-jetbrains/remote-allow-creating-new-sessions.png)

<a id="archive-heading-5"></a>

### [Review agent requests](#archive-heading-5)

When Copilot asks to run a tool, choose **Comment** to decline the request and provide feedback, or **Copy Command** to copy the command for review.

![Comment button in tool run UI](https://blog.github.com/media/changelog/automations-cron-trigger-and-more-in-copilot-for-jetbrains/review-agent-requests-comment.png)

<a id="archive-heading-6"></a>

### [Respond to MCP elicitation requests](#archive-heading-6)

When an MCP server asks for input during a tool call, Copilot agent shows the request in the conversation. You can submit your response in a form in chat or follow a link to respond in your browser. You can also cancel or decline the request.

![MCP elicitation card](https://blog.github.com/media/changelog/automations-cron-trigger-and-more-in-copilot-for-jetbrains/mcp-elicitation-card.png)

<a id="archive-heading-7"></a>

### [Exclude internal hosts from the custom HTTP proxy](#archive-heading-7)

In **Settings > GitHub Copilot > Network**, add hosts to "No proxy for" so Copilot connects to them directly. This lets you reach internal hosts such as MCP servers while keeping the custom HTTP proxy configured for other hosts.

![No proxy for setting](https://blog.github.com/media/changelog/automations-cron-trigger-and-more-in-copilot-for-jetbrains/custom-http-proxy-no-proxy-for.png)

<a id="archive-heading-8"></a>

## [User experience enhancements](#archive-heading-8)

Chat and settings updates make common actions easier to find:

-   Find **Autopilot** in the Copilot agent mode picker. The permissions picker still offers **Manual Approvals** and **Allow All** with clearer descriptions.
-   Select **Try again** to reconnect a remote environment without losing the active conversation.
-   Use **Load Copilot Sessions** under **Tools > GitHub Copilot** to bring previously missing sessions into the current project's chat history.

<a id="archive-heading-9"></a>

## [Quality improvements](#archive-heading-9)

This release makes inline change review more reliable after repeated edits and when you reopen edited files. It also restores keyboard navigation to chat actions and makes text easier to read when your IDE theme and editor color scheme differ.

<a id="archive-heading-10"></a>

## [Changed](#archive-heading-10)

-   Assisted approvals are now generally available for Copilot agent sessions.
-   Shared remote access sessions stay available after an IDE restart and resume when another device opens them, without reopening at startup.
-   Enabling sandbox in enterprise managed settings now disables the local harness.

<a id="archive-heading-11"></a>

## [Try it out](#archive-heading-11)

We encourage you to try out the [latest version of the GitHub Copilot plugin](https://plugins.jetbrains.com/plugin/17718-github-copilot--your-ai-pair-programmer/versions) and share your feedback. Your input is invaluable in helping us refine and improve the product.

<a id="archive-heading-12"></a>

## [Share your feedback](#archive-heading-12)

Your feedback drives improvements. We’d love to hear about your experience in the following channels:

-   In-product feedback: Use the feedback options within your IDE.
-   Feedback repository: Share your thoughts in the [GitHub Copilot for JetBrains IDEs issues](https://github.com/microsoft/copilot-intellij-feedback/issues).
