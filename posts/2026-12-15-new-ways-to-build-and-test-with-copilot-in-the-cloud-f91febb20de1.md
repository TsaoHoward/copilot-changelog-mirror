You can now work more directly with GitHub Copilot agent sessions running in cloud sandboxes. With filesystem access, a terminal, port forwarding, and Tailscale connectivity, you can inspect Copilot's environment, test its work, and give it access to the internal resources it needs.

These capabilities are now generally available, giving you more of the visibility and control you'd expect when working locally with an agent.

<a id="archive-heading-1"></a>

## [Browse, upload, and download files](#archive-heading-1)

You now have full access to the filesystem in Copilot's cloud sandbox. Use the file browser to view files in the environment, upload files for Copilot to work with, and download its work to your own device.

You can inspect the state of the environment as you review a session, provide additional input files, or retrieve files Copilot produces without checking out its work locally.

The file browser is available in the GitHub Copilot App, Visual Studio Code, and github.com.

<a id="archive-heading-2"></a>

## [Open a terminal in Copilot's environment](#archive-heading-2)

<video src="https://blog.github.com/media/changelog/new-ways-to-build-and-test-with-copilot-in-the-cloud/terminalinweb.mp4#t=0.001" aria-label="Opening the workbench terminal in a Copilot cloud session on github.com" controls="" muted="" loop="" playsinline="" preload="metadata" data-autoplay=""></video>

You can now open a terminal directly in a Copilot cloud sandbox to run commands, test changes, and investigate problems in the same environment where Copilot is working.

For example, you can run a test command yourself, inspect its output, and use what you find to guide Copilot's next steps. You don't need to recreate the environment on your own machine to investigate a failure.

To get started:

-   **github.com**: From an agent session, click the **Open workbench** button, then **New workbench tab**, then **Terminal**.
-   **GitHub Mobile**: From an agent session, tap the **...** button, then tap **Terminal**.
-   **GitHub Copilot App**: From a cloud session, open the side panel with **Toggle panel**, then click **Terminal**.

<a id="archive-heading-3"></a>

## [Test running web apps from your own device](#archive-heading-3)

![A Pong game running next to the Copilot session that built it](https://blog.github.com/media/changelog/new-ways-to-build-and-test-with-copilot-in-the-cloud/port-forwarding.png)

Port forwarding lets you access web applications and APIs running in Copilot's cloud sandbox from your own device. You can try a change yourself and give Copilot feedback without deploying to a staging environment or checking out its code locally.

Ask Copilot to open a port, or use the port forwarding controls in supported clients. You'll receive a URL for the application running in the sandbox. Open it in your browser to interact with the app and check its behavior.

The URL is private. You're the only one who can open it, after signing in with your GitHub account.

Port forwarding works in cloud sessions in the Copilot App, Visual Studio Code, github.com, and GitHub Mobile. The Copilot App and github.com also provide controls to set up port forwarding and view your ports.

Port forwarding is rolling out in December in phases to all Copilot plans, including for enterprises using GitHub Enterprise Cloud with data residency.

<a id="archive-heading-4"></a>

## [Connect Copilot to your Tailscale private network](#archive-heading-4)

You can now connect Copilot cloud sessions to your Tailscale private network so your agent can access internal resources, such as private package registries and staging environments.

To configure the connection, add a `COPILOT_TAILSCALE_AUTH_KEY` Agents secret to your repository. You can also configure the secret at the organization level and apply it to selected repositories.

Use Tailscale grants to control exactly which network resources your agent sessions can access. This gives Copilot access to the services it needs for a task while keeping that access scoped to the resources you choose.

<a id="archive-heading-5"></a>

## [Get started](#archive-heading-5)

Start a Copilot agent session in a cloud sandbox to inspect its files, open a terminal, or test an application.

If you have any questions or feedback, leave a comment in our [GitHub Community discussion](https://github.com/orgs/community/discussions/215299).
