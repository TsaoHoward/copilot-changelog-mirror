You can now programmatically use decision models in public preview across the Copilot SDK and all clients.

Agents and automation workflows often need fast classification or routing calls (e.g., checking whether an issue needs escalation, picking a tool or workflow, scoring an output) without spending a full chat turn. Decision models answer structured yes-no, multiple-choice, and scoring questions with probabilities for each answer in a single pass.

<a id="archive-heading-1"></a>

## [How to use decision models](#archive-heading-1)

-   **Copilot SDK:** Use the `decisions.ask` RPC across any Copilot SDK to ask up to 32 structured questions over shared context in one request, and discover available decision models (including `gpt-6-luna-decisions` and `microsoft-decision-1-1`) with `models.list`.
-   **Any Copilot client or workflow:** Invoke decision models headlessly through `copilot -p` using the `--decision` option (boolean or multiple-choice) with piped standard input as shared context, returning concise text or JSONL output for scripts, skills, and workflows.

<a id="archive-heading-2"></a>

## [Availability](#archive-heading-2)

Decision models are available in public preview across all GitHub Copilot plans for programmatic and headless use. They do not appear in interactive model pickers.

Get started with the [Copilot SDK documentation](https://github.com/microsoft/copilot-sdk).
