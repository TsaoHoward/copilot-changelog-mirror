Billing email verification is now available as an additional guardrail for organizations and enterprise accounts. It helps confirm access to billing contact email addresses and gives admins visibility into each contact's verification status. Billing emails continue to be delivered regardless of verification status.

Previously, GitHub didn't allow verification for billing contact emails, so anyone could list another company's address as a billing contact, creating a potential brand-impersonation risk.

With this release:

-   If you add your personal email on GitHub.com or an EMU admin email that matches a verified email on an owner's account for that organization or enterprise, it's verified immediately with no extra steps.
-   Billing contacts that haven't been verified, including shared aliases like `ap@company.com`, show an **Unverified** badge and continue receiving billing emails.
-   The billing contacts page shows a banner when any contact is unverified, and admins can resend the verification email from there.
-   For billing contacts you added before this release, select **Resend verification**. If the address matches a verified email on an owner's account for that organization or enterprise, it's verified right away without sending an email. Otherwise, the contact needs to verify through the email link.

This new verification experience applies to enterprise accounts at `{enterprise}/billing/contacts` and organizations at `settings/billing/subscriptions`. If your billing contact is unverified, check the billing contacts page for the verification banner and resend the verification email from there.

This is available now on GitHub.com and GitHub Enterprise Cloud.

To learn more, see [Managing your payment and billing information](https://docs.github.com/enterprise-cloud@latest/billing/how-tos/set-up-payment/manage-payment-info#verifying-a-billing-contact).
