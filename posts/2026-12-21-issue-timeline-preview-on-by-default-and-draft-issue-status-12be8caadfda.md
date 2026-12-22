![Draft issue on a green grid background](https://blog.github.com/media/changelog/issue-timeline-preview-on-by-default-and-draft-issue-status/header_image.png)

The focused issue timeline public preview will be enabled by default on github.com across all plans, with the change rolling out to all users over the coming week. It loads more comments and key updates up front, makes mentions from other issues and pull requests easier to find, and keeps the full issue history available in the "Activity" panel. To see all of the changes that are included in the preview, see our [previous announcement](https://blog.github.com/changelog/2026-12-03-focused-issue-timeline-in-public-preview/).

We've also shipped several improvements to the public preview of issue statuses and repository boards, including a `Draft` issue status and a new "Merge status" field.

<a id="archive-heading-1"></a>

## [Focused issue timeline public preview is on by default](#archive-heading-1)

The timeline now loads more comments and events by default, so **Load more** appears 45% less often than in the previous timeline. It shows comments alongside key updates, such as mentions and assignments, so you can follow how an issue evolves. We've also brought back issue transfers, title changes, locks and unlocks, conversions to discussions, and comment deletions to the timeline.

The "Mentioned in" block can be used to see all issues and pull requests that reference the issue.

<video src="https://blog.github.com/media/changelog/issue-timeline-preview-on-by-default-and-draft-issue-status/issue_timeline.mov#t=0.001" aria-label="Issue timeline showing mentioned in block, events, and activity panel" controls="" muted="" loop="" playsinline="" preload="metadata" data-autoplay=""></video>

<a id="archive-heading-2"></a>

### [View the full history in the "Activity" panel](#archive-heading-2)

The following events now appear only in the "Activity" panel so you can see both who changed something and when that change happened. This lets you focus on the conversation and key updates in the timeline. You can still see current values on the issue itself.

-   Issue is added to or removed from a project, or its project status changes
-   Parent issue or sub-issue is added or removed
-   Milestone is added or removed
-   Issue type or issue field is added or removed
-   Issue or comment is pinned or unpinned

<a id="archive-heading-3"></a>

### [Fixes and improvements](#archive-heading-3)

-   We’ve fixed layout and rendering issues that occurred while the timeline was loading.
-   **Unhide** is now available right after you hide a comment, so you no longer need to refresh the page.
-   Comments in the "Activity" panel now use the same header styling as comments in the timeline.

<a id="archive-heading-4"></a>

### [Share your feedback](#archive-heading-4)

To opt out, select **Turn off Issue timeline preview** from the menu at the top of an issue's conversation, or turn off **New issue timeline** in **Feature preview**.

To share feedback on the preview, join the [issue timeline community discussion](https://github.com/orgs/community/discussions/213980).

<a id="archive-heading-5"></a>

## [Issue statuses and repository boards public preview improvements](#archive-heading-5)

You can now mark an issue as a draft while you’re still refining it, so others know it isn’t ready to pick up yet. Just as draft pull requests signal work isn't ready for review, draft issues signal work isn't ready yet. Agents can create draft issues and hand them off for you to review before work begins.

On repository boards, the "Draft" column is collapsed by default, but you can expand it.

![Issue set as draft status](https://blog.github.com/media/changelog/issue-timeline-preview-on-by-default-and-draft-issue-status/draft.png)

<a id="archive-heading-6"></a>

### [View pull request merge status from the board](#archive-heading-6)

The "Merge status" field shows a pull request’s status at a glance directly from the board, such as `Merge conflicts`, `Awaiting approval`, or `Ready to merge`. It’s shown by default on new repository saved views, and you can show or hide it from the **Fields** menu.

![Pull requests on a board showing Merge status field](https://blog.github.com/media/changelog/issue-timeline-preview-on-by-default-and-draft-issue-status/merge_status.png)

<a id="archive-heading-7"></a>

### [Fixes and improvements](#archive-heading-7)

-   You can now sort repository board items by issue fields, such as "Priority", to customize the view and bring the most important work to the top.
-   Swimlane groups for items without a field value, such as `No Assignee`, now appear at the bottom of the board.
-   Board cards now show a blocked indicator when an issue is blocked by another issue.

<a id="archive-heading-8"></a>

### [Share your feedback](#archive-heading-8)

To share feedback on the preview, join the [issue statuses and repository boards community discussion](https://github.com/orgs/community/discussions/212171).
