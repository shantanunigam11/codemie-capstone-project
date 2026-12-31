# Testing
- Unit tests for all calculator logic
- CI runs tests on push/PR
- Manual a1ly checks (keyboard, screen reader)
- Visual tests for responsive design
- Scientific ops tested via unit tests

# Risks
- CI config errors block PRs
- Missing ARIA attributes reduce a11y
- Responsive CSS may break desktop layout
- Scientific ops may introduce regressions

# Definition of Done
- Phase 1: All tests pass, CI badge visible
- Phase 2: a11y checks pass, docs updated
- Phase 3: Scientific ops work. tests pass
- Phase 4: Mobile layout verified, docs updated

-- END OF FILE --