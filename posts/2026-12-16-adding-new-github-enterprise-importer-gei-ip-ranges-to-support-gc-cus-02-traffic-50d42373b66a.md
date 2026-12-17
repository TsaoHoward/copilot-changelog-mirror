If you've configured an allowlist for migrations to GitHub Enterprise Cloud, you'll need to add six new outbound IP ranges as part of an infrastructure transition:

-   `9.234.106.48/28`
-   `9.234.98.160/28`
-   `9.234.98.176/28`
-   `9.234.105.0/28`
-   `172.170.1.32/28`
-   `40.78.161.32/28`

If you restrict access to a source or destination organization, or to blob storage used for migrations, an outdated allowlist can block your migration. GitHub Enterprise Importer checks allowlists when a migration starts, and these ranges will be required beginning January 15, 2027.

Before your next migration:

-   Add the new ranges to the applicable allowlists. Find the comprehensive list of current ranges in the `github_enterprise_importer` field of the [Meta REST API response](https://docs.github.com/rest/meta/meta#get-github-meta-information).
-   Keep your existing migration ranges during the transition. GitHub plans to retire the older ranges after January 15, 2027.

For setup instructions, see [configuring IP allowlists for migrations](https://docs.github.com/migrations/using-github-enterprise-importer/migrating-between-github-products/managing-access-for-a-migration-between-github-products#configuring-ip-allow-lists-for-migrations).
