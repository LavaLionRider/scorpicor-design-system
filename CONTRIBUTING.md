# Contributing

Discuss changes to the standard before altering shared tokens, behaviour or APIs. Submit a focused feature branch and PR with affected rule IDs, rationale, compatibility impact, screenshots with synthetic data and actual test results. Never submit private project data or keys.

## Local checks

```sh
npm test
npm pack --dry-run
```

For real browser checks, install Python 3.12+ and Node 20+:

```sh
python -m pip install -r tests/requirements.txt
python -m playwright install chromium
npm install --prefix /tmp/sds-axe --no-save --ignore-scripts axe-core@4.10.3
SDS_AXE_JS=/tmp/sds-axe/node_modules/axe-core/axe.min.js python -m unittest discover -s tests -p 'test_browser.py'
```

On Windows, set SDS_AXE_JS in PowerShell to the corresponding absolute path, then run the unittest command. Optionally set SDS_BROWSER_EXECUTABLE to a trusted compatible Chromium executable and SDS_SCREENSHOTS to an output folder. CI uses the Playwright-managed browser and short-lived screenshot artifacts.

Review the gallery and actual consumer pages visually, including keyboard, reduced motion, read-only versus disabled form values, pending and error states, and responsive navigation. Screen-reader/manual WCAG 2.2 AA review remains necessary.
