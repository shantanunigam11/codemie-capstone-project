# Phase 1: Unit Testing
- Goal: Add unit tests for calculator logic
- Steps:
  1. Set up test framework (EPMCDMETST-38754)
  2. Write operation tests (EPMCDMETST-85312)
  3. Add error case tests (EPMCDMETST-85314)
- Affected: src/calculator.js, tests/
- Jira: EPMCDMETST-85184

# Phase 2: CI Integration
- Goal: Automate test runs on push
- Steps:
  1. Create workflow file (EPMCDMETST-85297)
  2. Integrate with tests (EPMCDMETST-85315)
- Affected: .github/workflows/ci.yml
- Jira: EPMCDMETST-85185
<!-- END OF FILE -->