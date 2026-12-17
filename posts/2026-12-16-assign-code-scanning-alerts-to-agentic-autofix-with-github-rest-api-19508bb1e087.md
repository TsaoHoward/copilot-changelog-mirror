You can now use the GitHub REST API to assign up to 25 GitHub code scanning alerts from the same repository to a single agentic autofix session. This lets you automate the same workflow as selecting alerts and assigning them to Copilot in the alert list.

To get started, send a `POST` request to `/repos/{owner}/{repo}/code-scanning/agentic-autofixes` with an `alert_numbers` array containing the alerts you want to assign. You need write access to the repository, permission to manage code scanning alerts, and agentic autofix enabled for the repository. A `202 Accepted` response means the session has been queued.

Check out [our code scanning docs](https://docs.github.com/enterprise-cloud@latest/rest/code-scanning/code-scanning#send-code-scanning-alerts-to-agentic-autofix) to learn how to send code scanning alerts to agentic autofix.

Agentic autofix is available to GitHub Code Security and GitHub Advanced Security customers on GitHub Enterprise Cloud, including GitHub Enterprise Cloud with data residency. It is not available for GitHub Enterprise Server.
