# Automatic Velora installers, on every merge to main

This workflow follows how Adil actually works. Testing happens on a separate
branch. When that branch merges into `main`, GitHub tests the code, builds the
Windows installers, and puts them on the GitHub Release for the app's version,
removing the old installer of the same name and putting the newly generated
one in its place. The website reads GitHub's latest release, so its download
button finds the new file by itself. Nobody edits the site to ship an installer.

## The one file Adil pushes himself

Copy `release.yml` from this folder to this exact place in the
**velora-ide** repository — the app, not the website:

```text
.github/workflows/release.yml
```

Muse's GitHub permission doesn't reach workflow files, which is why this one
file has to come from Adil. He does it once, in about two minutes: open the
repo, create that file, paste the contents, commit to `main`. That first push
also triggers the first run, so the current version gets its installer without
anyone uploading anything by hand.

No API key is needed anywhere in this. The website reads GitHub's public
Releases API without a key, and the workflow uses `GITHUB_TOKEN`, which GitHub
creates automatically for every run. Don't create a personal access token.

## What happens on every merge after that

1. **Code lands on `main`.** If the merge only touched Markdown or docs, the
   workflow doesn't start at all. A skipped run isn't a failure, and an
   identical installer isn't worth a Windows runner.
2. **Tests run first, and they gate everything.** The interface builds, then
   formatting, clippy and the Rust tests run on Windows. If anything fails, the
   workflow stops and nothing gets published. A missing installer is better
   than a broken one wearing a version number.
3. **The workflow reads the version from the app itself**, in `package.json`,
   `src-tauri/tauri.conf.json` and `src-tauri/Cargo.toml`. If those three
   disagree, the run stops with a clear message rather than guessing.
4. **Tauri builds the installers** — the NSIS setup `.exe` and the `.msi`,
   named like `Velora_0.4.0_x64-setup.exe`, which is exactly what the website
   looks for. The setup leads, the MSI comes second.
5. **The release updates in place.** If `v<version>` doesn't exist yet, the
   workflow creates it with generated notes. Then it uploads with `--clobber`,
   which is the important word: an asset with the same name gets removed and
   the new one takes its place. Older versions keep their own releases and stay
   downloadable, so version history never disappears.
6. **The website catches up on its own.** Hero, navigation, Download page and
   changelog all read the latest release. Someone who visited in the previous
   half hour may keep a cached answer briefly; that's the price of not
   hammering GitHub's rate limit.

Two merges close together queue instead of racing, and the workflow never
cancels itself halfway through an upload. A cancelled release could leave the
download button pointing at nothing.

## The version number is Adil's job

This is the one thing that can surprise him, so the workflow says it out loud.

If a merge changes code without bumping the version, the new installer replaces
the old one **under the same number**. Sometimes that's exactly right — a
rebuilt v0.3.0 after a small fix. Sometimes it means a real version got hidden
inside an old name. The workflow doesn't fail him for it; it puts a plain
warning in the run summary so he can decide. When a merge deserves its own
version, bump all three files together before merging.

Release notes deserve the same care. The workflow generates notes for a brand
new version, but generated notes read like a commit list. Editing the release
afterwards with a real story takes two minutes and the website shows whatever
GitHub holds, so the changelog improves without a deploy.

## Next round: the update button inside Velora

VS Code's update prompt is the goal, and this pipeline is already shaped for it,
because Tauri's updater reads from the same GitHub Release. What's missing
isn't infrastructure, it's signing and app code:

1. **An updater keypair.** `npm run tauri signer generate` creates one. The
   public key goes in `tauri.conf.json`; the private key and its password become
   GitHub Actions secrets (`TAURI_SIGNING_PRIVATE_KEY` and
   `TAURI_SIGNING_PRIVATE_KEY_PASSWORD`), never files in the repository. Losing
   that private key means installed copies can never update again, so it wants
   a proper backup.
2. **`latest.json` on the release.** With signing keys present and
   `bundle.createUpdaterArtifacts` enabled, the build produces signed updater
   artifacts, and a step here can generate and clobber `latest.json` beside the
   installers. The app's updater endpoint points at
   `https://github.com/adil12hassan/velora-ide/releases/latest/download/latest.json`.
   Generating it today would be pointless: unsigned artifacts are exactly what
   the updater refuses, and a file that looks like an update feed but isn't one
   would only mislead.
3. **The plugin and its permission in the app.** `tauri-plugin-updater` plus
   `updater:default` in `src-tauri/capabilities/default.json`, in the same
   change. Velora once wouldn't close at all because `destroy()` needed a
   permission nobody had granted, and no test caught it because no test opens a
   window. The update button gets its capability on day one.
4. **The interface itself:** a quiet check on launch, a pill in the dock when a
   version exists, download with progress, then restart when Adil chooses —
   never a forced restart with unsaved work in the studio.

Windows code-signing is separate from all of this. The updater keypair is free
and proves updates came from Adil; a Windows certificate costs money and is
what removes the SmartScreen warning. The Download page should keep explaining
that warning plainly until then.
