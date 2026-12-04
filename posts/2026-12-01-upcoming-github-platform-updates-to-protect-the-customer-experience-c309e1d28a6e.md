Starting **January 5, 2027**, GitHub will introduce platform limits for key enterprise and organization capabilities. These limits are intended to help maintain platform stability, availability, and performance.

GitHub is committed to keeping our platform secure while delivering reliable experiences our customers expect. As platform usage grows, these boundaries help prevent edge cases that can impact platform reliability and scale for all our customers.

<a id="archive-heading-1"></a>

### [Limits taking effect](#archive-heading-1)

<table aria-labelledby="limits-taking-effect"><thead><tr><th scope="col">Capability</th><th align="right" scope="col">Soft limit</th><th align="right" scope="col">Hard limit</th></tr></thead><tbody><tr><td>Users per organization</td><td align="right">25,000</td><td align="right">50,000</td></tr><tr><td>Teams per organization</td><td align="right">25,000</td><td align="right">50,000</td></tr><tr><td>Organizations per enterprise (GitHub Enterprise Cloud)</td><td align="right">500</td><td align="right">1,000</td></tr><tr><td>Users per enterprise (GitHub Enterprise Cloud)</td><td align="right">50,000</td><td align="right">100,000</td></tr></tbody></table>

<a id="archive-heading-2"></a>

### [How the limits work](#archive-heading-2)

As an organization or enterprise approaches a soft limit, administrators will see in-product banners and receive email notifications with guidance. ![In-product warning banner shown when an organization reaches its soft limit](https://blog.github.com/media/changelog/upcoming-github-platform-updates-to-protect-the-customer-experience/image-1.png)

At a hard limit, existing organizations, users, teams, and resources are not deleted, but actions that would increase usage such as adding a member or creating an organization may be blocked until usage is below the applicable limit. ![In-product error banner shown when an organization reaches its hard limit](https://blog.github.com/media/changelog/upcoming-github-platform-updates-to-protect-the-customer-experience/image-2.png)

Audit logs record entries when soft and hard limits are reached, so you have a clear record of when thresholds were hit. ![Audit logs recorded when teams per organization reach their soft limit](https://blog.github.com/media/changelog/upcoming-github-platform-updates-to-protect-the-customer-experience/image-3.png)

For organizations and enterprises that are already above the standard limits when these changes take effect, GitHub may assign custom limits based on their current usage. For customers beyond these limits, your account team will work with you to ensure your usage continues undisrupted.

These changes apply to github.com across the Free, Team, and Enterprise Cloud plans as well as data resident ghe.com Enterprise Cloud plans and are not applicable to GitHub Enterprise Server.

For more information, see the documentation for [enterprise and organization team limits](https://docs.github.com/enterprise-cloud@latest/organizations/managing-organization-settings/organization-and-enterprise-account-limits).
