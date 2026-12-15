You can now trigger Dependabot version updates using the REST API, including:

-   Triggering one entry from your `dependabot.yml` file, identified by its package ecosystem, a directory it covers, and optionally its target branch.
-   Triggering a multi-ecosystem group, so all of its entries run together and update the group's combined pull request.
-   Checking each job's status, and the pull requests it opened, until it finishes.

Please note that requests are rate limited per account and per repository. For request details and responses, see the [REST API endpoints for Dependabot updates](https://docs.github.com/rest/dependabot/updates).

Triggering version updates through the REST API is generally available on github.com for all GitHub plans and will be available in GitHub Enterprise Server 3.25.

Share your feedback in the [Dependabot community discussion about triggering updates through the API](https://github.com/dependabot/dependabot-core/issues/2201).
