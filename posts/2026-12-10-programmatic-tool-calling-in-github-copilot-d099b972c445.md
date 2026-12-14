You can now opt in to programmatic tool calling in GitHub Copilot CLI, the GitHub Copilot app, Visual Studio Code, and the Copilot SDK, available in public preview.

Instead of returning to the model after every individual tool call, the model can write a short JavaScript program that Copilot runs through the `run_program` tool to chain dependent calls, loop over items, filter large outputs, and return only the final result. Fewer model round trips mean faster multi-step tasks, less noise in your context window, and lower token spend on predictable workflows.

<video src="https://blog.github.com/media/changelog/programmatic-tool-calling-in-github-copilot/programmatic-tool-calling.mp4" poster="https://blog.github.com/media/changelog/programmatic-tool-calling-in-github-copilot/programmatic-tool-calling-poster.png" aria-label="Narrated walkthrough of programmatic tool calling in GitHub Copilot" controls="" playsinline="" preload="metadata"></video>

<a id="archive-heading-1"></a>

## [How it works](#archive-heading-1)

Programs run locally in a restricted JavaScript environment built into the Copilot runtime, with no direct access to your filesystem, network, or shell outside Copilot's existing tools. Every program and every tool call it invokes still goes through your normal permission prompts, hooks, and sandbox settings.

<a id="archive-heading-2"></a>

## [Opt in](#archive-heading-2)

Programmatic tool calling is off by default during public preview:

-   **GitHub Copilot CLI** (v1.0.123+): Run `/settings programmaticToolCalling on` (or toggle `programmaticToolCalling` under **Behavior** in `/settings`), then restart Copilot CLI.
-   **GitHub Copilot app** (v1.7.0+): Enable **Programmatic tool calling** under **Settings** → **Experimental** (applies to new sessions).
-   **Visual Studio Code** (v1.150.0+): Enable `chat.copilot.programmaticToolCalling.enabled` in Settings (applies to new and resumed sessions).
-   **Copilot SDK** (v2.0.11+): Set `tools.programmaticToolCalling.enabled` to `true` in your session options.

<a id="archive-heading-3"></a>

## [Availability](#archive-heading-3)

Programmatic tool calling is available in public preview for all GitHub Copilot plans, off by default. On Copilot Business and Copilot Enterprise, access follows your organization's existing Copilot policies.

For more information, see [Programmatic tool calling for GitHub Copilot](https://docs.github.com/copilot/concepts/prompting-and-context/programmatic-tool-calling).
