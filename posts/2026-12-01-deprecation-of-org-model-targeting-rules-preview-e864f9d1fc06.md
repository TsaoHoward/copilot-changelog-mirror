We are closing down the preview of targeted organization model rules for Copilot Business and Copilot Enterprise on github.com and GHE.com. Support for Copilot targeted model rules ends on January 12, 2027.

<a id="archive-heading-1"></a>

### [Key dates](#archive-heading-1)

-   December 1, 2026: Enterprises that do not use targeted model rules cannot start using them.
-   January 12, 2027: GitHub migrates any remaining rules and removes the feature.

<a id="archive-heading-2"></a>

### [What GitHub will do on January 12, 2027](#archive-heading-2)

We have designed a migration so that your users keep access to the same models without disruption.

-   For each rule that enables a model, GitHub sets that model to Enabled in each organization that the rule names.
-   If your enterprise disables that model, GitHub also sets the enterprise setting to "Let organizations decide" and sets the model to Disabled in all other organizations.
-   GitHub then removes all rules, including rules that make a model optional.

To migrate yourself before January 12, 2027, set the model in each organization's model settings or change your enterprise model settings. Then delete your rules.

If your enterprise uses enterprise teams mode preview for model policy, your targeted model rules have no effect today. You do not need to take any action. You can migrate previously existing rules yourself only if you turn off enterprise teams mode before January 12, 2027. On that date, GitHub removes these rules. If you turn off enterprise teams mode after that date, we make a best-effort restoration of model access for your users.

Learn more about [Copilot model policy](https://docs.github.com/enterprise-cloud@latest/copilot/how-tos/administer-copilot/manage-for-enterprise/manage-availability-of-default-models#granting-access-to-enterprise-teams-opt-in-preview).
