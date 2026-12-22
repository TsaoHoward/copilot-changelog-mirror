![The Copilot model picker with Claude Opus 5.6 selected and Claude Sonnet 5.6 listed below it](https://blog.github.com/media/changelog/claude-opus-5-6-and-claude-sonnet-5-6-in-github-copilot/header.png)

Claude Opus 5.6 and Claude Sonnet 5.6, Anthropic's newest Opus and Sonnet models, are now generally available in GitHub Copilot.

Claude Opus 5.6 requires data retention by default to operate Anthropic's safety classifiers. Zero data retention (ZDR) is available for eligible enterprise customers. For details, see [Enabling access](#archive-heading-2).

**Claude Opus 5.6** is designed for agentic coding, long-running tasks, and complex knowledge work. In early testing, Opus 5.6 solved more terminal and multistep coding tasks than Claude Opus 5.5 while using fewer steps. In Visual Studio Code, it matched Claude Opus 5.5 while using significantly fewer tokens.

**Claude Sonnet 5.6** is designed for everyday coding, agentic work, and knowledge work. In early testing, Sonnet 5.6 solved significantly more terminal and multistep coding tasks than Claude Sonnet 5.5, and on several of those tasks it outperformed Claude Opus 5.5 while using fewer steps.

These models are billed at provider list pricing under usage-based billing. See [Models and pricing for GitHub Copilot](https://docs.github.com/copilot/reference/copilot-billing/models-and-pricing) for details.

<a id="archive-heading-1"></a>

## [Availability in GitHub Copilot](#archive-heading-1)

Claude Opus 5.6 is available to Copilot Pro+, Max, Business, and Enterprise users. Claude Sonnet 5.6 is available to Copilot Pro, Pro+, Max, Business, and Enterprise users. You can select the models in the model picker in:

-   Visual Studio Code
-   Visual Studio
-   Copilot CLI
-   Copilot cloud agent
-   GitHub Copilot app
-   github.com
-   GitHub Mobile on iOS and Android
-   JetBrains IDEs
-   Xcode
-   Eclipse

Rollout will be gradual. Check back soon if you don't see them yet.

<a id="archive-heading-2"></a>

## [Enabling access](#archive-heading-2)

Copilot Enterprise and Copilot Business plan administrators can manage access to Claude Opus 5.6 and Claude Sonnet 5.6 through [Copilot policy settings](https://docs.github.com/copilot/how-tos/administer-copilot/manage-for-organization/manage-policies).

For eligible enterprises enrolled in zero data retention (ZDR), Claude Opus 5.6 follows the enterprise’s normal default model enablement policy.

For all other organizations, Claude Opus 5.6 is off by default. To turn it on, administrators must review the data retention notice and enable the Claude Opus 5.6 policy in Copilot settings.

When Claude Opus 5.6 is used without ZDR, Anthropic retains data, including prompts and outputs, to operate safety classifiers that detect harmful use. This data isn't used to train Anthropic's models. For more information, see [Hosting of models for GitHub Copilot](https://docs.github.com/en/copilot/reference/ai-models/model-hosting#anthropic-models) and Anthropic's [data retention practices for covered models](https://support.claude.com/articles/15425996-data-retention-practices-for-covered-models).

To request ZDR, contact your GitHub account team. GitHub Support can't determine eligibility or enable access. After approval, a Copilot Business or Copilot Enterprise administrator still needs to enable the Claude Opus 5.6 policy.

Claude Sonnet 5.6 continues to follow normal default model enablement. Under default model enablement, new models are automatically enabled unless an administrator has turned off the global default or explicitly disables this model.

<a id="archive-heading-3"></a>

## [Learn more](#archive-heading-3)

To explore all models available in GitHub Copilot, see our [documentation on models](https://docs.github.com/copilot/reference/ai-models/supported-models) and get started with Copilot.

<a id="archive-heading-4"></a>

## [Share your feedback](#archive-heading-4)

Join the [GitHub Community](https://github.com/orgs/community/discussions/categories/copilot-conversations) to share your feedback.
