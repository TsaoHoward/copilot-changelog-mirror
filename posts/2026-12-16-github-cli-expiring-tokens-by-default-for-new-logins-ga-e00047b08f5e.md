Starting with GitHub CLI 2.108, when you sign in with `gh auth login` through the OAuth device flow in your browser, GitHub CLI will request short-lived OAuth access tokens by default. Since October, you've been able to [opt in to expiring tokens](https://blog.github.com/changelog/2026-10-21-github-cli-opt-in-to-expiring-auto-refreshing-oauth-tokens/). GitHub CLI automatically refreshes them when needed, so you can stay signed in while limiting how long a leaked access token can be used.

<a id="archive-heading-1"></a>

## [Sign in again to switch](#archive-heading-1)

Your existing credentials won't automatically change. We strongly recommend that you sign out with `gh auth logout`, then sign in again with `gh auth login` to switch to expiring tokens. You no longer need the `--expiring` flag.

<a id="archive-heading-2"></a>

## [Using expiring tokens with Git](#archive-heading-2)

If you use Git over HTTPS, use `gh auth setup-git` to configure GitHub CLI as your credential helper so it can refresh tokens for Git. We recommend Git 2.46 or later so GitHub CLI can tell credential caching helpers not to store expiring tokens. See [using expiring tokens with Git](https://docs.github.com/github-cli/github-cli/authenticating-with-github-cli#using-expiring-tokens-with-git) for details.

<a id="archive-heading-3"></a>

## [Things to watch out for](#archive-heading-3)

If a script or extension needs your CLI access token, retrieve it with `gh auth token` when needed instead of caching it. GitHub CLI refreshes the token it manages, but it can't update a copy your script has already saved.

<a id="archive-heading-4"></a>

## [Who can use it](#archive-heading-4)

Expiring tokens are available on github.com, ghe.com, and GitHub Enterprise Server 3.23 and later. On earlier versions of GitHub Enterprise Server, GitHub CLI falls back to a non-expiring token.

The new default applies to new OAuth sign-ins. Tokens you supply yourself aren't affected.

<a id="archive-heading-5"></a>

## [Opting out](#archive-heading-5)

If you need a non-expiring token, use `gh auth login --no-expiring`, or set `expiring_credentials` to `disabled` in your GitHub CLI configuration. The `--expiring` flag of `gh auth login` is now deprecated.

For troubleshooting or to share feedback, see the [pinned expiring tokens issue in the `cli/cli` repository](https://gh.io/cli-expiring-tokens).
