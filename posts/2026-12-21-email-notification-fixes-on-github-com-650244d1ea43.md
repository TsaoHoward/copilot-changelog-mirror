We’ve fixed several issues affecting notification emails on github.com, including updating email headers and the "Pull Request pushes" email setting.

-   **Restored recipient email headers:** When you participate in a thread, your email address is again included in `Cc:` with your profile name when available. Notification emails also include the `X-GitHub-Recipient-Address` header again.
-   **Fixed the "Pull Request pushes" email setting:** Your "Pull Request pushes" email setting is honored when someone pushes commits to a pull request.
-   **Reduced bounced emails:** Some mail servers rejected issue and pull request notifications when a label, milestone, or issue type contained characters such as emoji or accented letters. These values are now encoded in email headers so affected mail servers can accept the emails.
-   **Reduced emails for issue label changes:** Manually subscribing to an issue no longer sends an email for every label added or removed.
-   **Corrected email addresses for repositories like `.github`:** We now quote addresses in the `To:` header when repository names start or end with a dot or contain consecutive dots. For example, `octo-org/.github` now appears as `"octo-org/.github" <".github"@noreply.github.com>`. Email filters that match the old address exactly may need updating.
