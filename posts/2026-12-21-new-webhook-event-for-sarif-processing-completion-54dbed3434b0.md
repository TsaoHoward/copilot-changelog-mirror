You can now tell when GitHub code scanning has finished processing a SARIF upload without polling the API. The `code_scanning_analysis` webhook sends a `completed` event when processing ends, whether it succeeds or fails. Your integration can wait for this event instead of reacting to individual alerts before the upload finishes.

-   If processing succeeds, the payload includes an API URL for the analyses from that upload. The resulting alerts are also available through the API.
-   If processing fails, the payload includes sanitized error messages.
-   If the upload came from GitHub Actions, the payload includes workflow run details so you can match the upload to the run that produced it.

The webhook is in public preview on GitHub.com. To get started, [set up a webhook](https://docs.github.com/webhooks/using-webhooks/creating-webhooks) and subscribe to `code_scanning_analysis`.
