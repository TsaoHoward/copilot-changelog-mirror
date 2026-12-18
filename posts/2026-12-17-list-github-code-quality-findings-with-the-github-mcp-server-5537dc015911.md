The GitHub MCP server now includes a `list_code_quality_findings` tool, so your AI agents can find and triage GitHub Code Quality findings in a repository without you looking up finding numbers first.

With the new tool, agents can:

-   List a repository's open or dismissed code quality findings.
-   Sort findings from newest or oldest and page through the results.
-   Pass a finding to the existing `get_code_quality_finding` tool for more detail, then work on a fix.

For example, you can ask your agent, "What open code quality findings are there in this repository?" or "Show me the 10 most recent code quality findings and fix the first one."

To use the tool, enable the `code_quality` toolset in your GitHub MCP server configuration. You also need GitHub Code Quality enabled for your repository and access to view its findings.

GitHub Code Quality is available on GitHub Team and GitHub Enterprise Cloud, but not on GitHub Enterprise Server. Learn more about [the `code_quality` toolset](https://github.com/github/github-mcp-server#tools) and [GitHub Code Quality](https://docs.github.com/code-security/concepts/code-quality/code-quality).

![social](https://blog.github.com/media/changelog/list-github-code-quality-findings-with-the-github-mcp-server/image-1.jpg)
