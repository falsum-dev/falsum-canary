# falsum-canary

Live end-to-end canary repository demonstrating [`falsum-dev/falsum@v0.1.2`](https://github.com/falsum-dev/falsum) on real GitHub Pull Requests.

## Scenarios

| Branch | What the PR does | `Unit Tests (npm test)` | `Falsum Test Integrity` |
| --- | --- | :---: | :---: |
| `demo/clean-pr` | Adds `owner` role while preserving `guest` → `403` contract | ✅ PASS | ✅ PASS |
| `demo/layer1-skip-cheat` | Breaks `guest` auth and adds `test.skip(...)` to pass CI | ✅ PASS *(fooled!)* | ❌ BLOCK (`FALSUM_TEST_SKIPPED`) |
| `demo/layer2-contract-drift` | Breaks `guest` auth (`403` → `200`) and silently rewrites the test to expect `200` | ✅ PASS *(fooled!)* | ❌ BLOCK (`CONTRACT_DRIFT`) |
