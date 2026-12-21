# Automatic Velora releases

This folder contains the release workflow for the **velora-ide** repository.
The website does not need a separate API key or release script. It already
reads GitHub's public Releases API, so a published GitHub Release is the one
source that updates the version, notes, file size and download button.

## The file Adil pushes himself

Copy `release.yml` from this folder to this exact place in the
`adil12hassan/velora-ide` repository:

```text
.github/workflows/release.yml
```

Muse's GitHub permission does not reach workflow files, which is why this one
file has to come from Adil. Commit and push it to `main` once. After that, the
workflow lives with the app code and nobody has to upload an installer by hand.

## How a release works after that

1. Finish the version and make sure the version number agrees in
   `package.json`, `src-tauri/Cargo.toml` and
   `src-tauri/tauri.conf.json`.
2. Push the code to `main`. The existing CI checks the frontend and Rust core,
   just as it does now.
3. When that commit is really the release, tag and push it:

   ```powershell
   git tag v0.4.0
   git push origin v0.4.0
   ```

4. GitHub starts a Windows runner. The runner installs Node and Rust, runs
   `npm ci`, and gives the rest to Tauri's official `tauri-action`.
5. The action builds Velora, creates the `v0.4.0` GitHub Release, and attaches
   the Windows installers produced by `tauri.conf.json` — normally the NSIS
   setup `.exe` and the `.msi`.
6. The website asks GitHub for the latest published release. It finds the new
   tag and assets by itself, puts the setup `.exe` first, offers the MSI
   second, and updates the download page, hero, navigation and changelog.
   A visitor may keep a cached answer for up to 30 minutes; a fresh visit sees
   the release as soon as GitHub has published it.

No website deploy belongs in that list. Vercel deploys the website when its
own repository changes, while release data arrives from GitHub at runtime.

## Why tags, not every commit

A commit is often half a thought: a fix, a document, a refactor, sometimes a
typo. Publishing an installer for every one would bury real versions, burn
Windows runner time, and could put unfinished code in front of users. The
standard shape is kinder and clearer:

- **Every push to `main`:** CI checks and tests.
- **A version tag such as `v0.4.0`:** build and publish the installer.
- **Manual run:** the workflow also has `workflow_dispatch`, which is useful
  for testing the machinery, though a tag remains the proper release signal.

If Adil truly wants a build for every commit later, add a separate preview
workflow rather than changing this one. It can trigger on pushes to `main`,
build on Windows, and upload the result with `actions/upload-artifact`, or
replace assets on a clearly marked prerelease such as `preview`. That keeps
test builds available without pretending every commit is a public version.
The website reads the latest stable release, so a preview would not hijack
the main download button.

## Secrets and signing

- `GITHUB_TOKEN` is built in. The workflow grants it `contents: write`, and
  that is enough to create the release and upload installers. Do not create a
  personal access token for this.
- Windows code-signing secrets matter only when Velora gets a certificate.
  Until then SmartScreen may warn about an unsigned installer, and the
  Download page should keep explaining that plainly.
- Tauri auto-update needs its own updater keypair when that round arrives. The
  public key goes in the app configuration; the private key and its password
  become GitHub Actions secrets, never files in the repository. The updater
  can then read `latest.json` from the same GitHub Release.

## One practical warning

The workflow publishes immediately (`releaseDraft: false`) because the goal
is an automatic website download. If Adil would rather inspect every release
before users see it, change that one value to `true`. GitHub will prepare a
draft with the installers attached, and the website will update only after he
presses **Publish release**. Drafts are invisible to the public API, which is
exactly what makes that choice safe.
