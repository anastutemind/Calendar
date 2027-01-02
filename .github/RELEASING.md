# Releasing Celestial Calendar from GitHub

Raise `versionCode` and `versionName` in `android/app/build.gradle.kts`, merge to `main`, then start **Release to Google
Play** under Actions:

| Action | What happens |
|---|---|
| `check` | Tests, builds and signs. Reads the app's tracks on Google Play if access is set up. Uploads nothing. |
| `upload` | The same, then sends the new version to the chosen track. |
| `promote` | Moves the version already on Google Play to another track, without building again. |

For testers first and everyone later, use `upload` to a testing track, then `promote` to `production`.

If Google is still reviewing an earlier change, the run stops and sends nothing, unless `replace_review` is ticked.

To change lines of the store page's text, put them in `store/page-changes.json` and tick `store_page`. They go out in the
same step as the version, so the page and the app never disagree. Each line must stand on the page exactly once, or the run
stops and sends nothing. With `check`, the run only shows what would change.

## What it needs

| Name | Kind | Where |
|---|---|---|
| `UPLOAD_KEYSTORE_BASE64`, `UPLOAD_KEYSTORE_PASSWORD`, `UPLOAD_KEY_PASSWORD` | secret | the repository's Actions secrets |
| `UPLOAD_KEY_ALIAS`, `UPLOAD_CERT_SHA256` | variable | repository |
| `GCP_WORKLOAD_IDENTITY_PROVIDER`, `PLAY_SERVICE_ACCOUNT` | variable | repository |

The first five are set in one go, on the computer that has the key:

```bash
.github/scripts/load_upload_key.sh anastutemind/Calendar android/keystore.properties "<SHA-256 of the upload key certificate in Play Console>"
```

## How the key is kept safe

- `build.yml` runs the app's own code and outside libraries, and never sees a secret. `release.yml` signs in a separate job
  that runs none of that code.
- This repository is public since January 2027, so its code, its history and the logs of its runs can be read by anyone.
  Put no secret, private detail or unlicensed file in any of them. A pull request from a fork gets no secret and can't
  start a release.
- The workflow refuses any branch but `main`, and Google accepts uploads only from `release.yml` on `main`. But anyone who
  can push a branch here could write a workflow that reads the signing key, so give write access to nobody you would not
  hand the key to.
- There is no Google key to steal. GitHub signs in to Google for each run with a pass that lasts an hour at most.
- Signing stops unless the key's certificate is the one Google Play expects. The signed bundle is never kept as an artifact.
- Actions are pinned to exact commits.
