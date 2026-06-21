# Contributing to exitcomply-rules

Thanks for improving open-source GDPR compliance! This guide covers how to add or modify Semgrep rules.

## Rule format

Every rule **must** include these fields for the ExitComply report pipeline to parse it correctly:

```yaml
rules:
  - id: gdpr-<short-kebab-name>          # required, unique, gdpr- prefix
    patterns:                              # or `pattern` / `pattern-either` / `pattern-regex`
      - <semgrep pattern>
    message: "<One-line finding description. GDPR Art.X requires ...>"
    languages: [javascript, typescript]    # or other semgrep languages
    severity: WARNING                      # ERROR | WARNING | INFO
    metadata:
      gdpr_article: "Art.32(1)(a)"         # required — cite the specific article/sub-clause
      category: "data-security"            # required — see category list below
```

### Required metadata fields

| Field | Purpose | Example |
|-------|---------|---------|
| `gdpr_article` | Cited GDPR article (with sub-clause if applicable) | `"Art.32(1)(a)"`, `"Art.6(1)(a)"` |
| `category` | Grouping label used in the report UI | `"data-protection"`, `"data-security"` |

### Existing categories

`data-protection`, `data-security`, `data-transmission`, `data-sharing`, `data-minimization`, `consent`, `positive-finding`

Reuse an existing category when possible. Introduce a new one only if the finding doesn't fit any.

## Adding a rule

1. Add the rule to [`semgrep-rules/privacy-rules.yaml`](./semgrep-rules/privacy-rules.yaml).
2. Add an intentional violation to [`test-samples/test-auth.ts`](./test-samples/test-auth.ts) that the new rule should catch.
3. Verify locally:

   ```bash
   semgrep --config semgrep-rules/privacy-rules.yaml --json test-samples/test-auth.ts
   ```

   Confirm your new rule fires on its intended violation.
4. Update the rule coverage table in [`README.md`](./README.md).
5. Open a PR with both the rule and the fixture change.

## Quality bar

- **Cite the article.** Every rule maps to a specific GDPR article — no generic "best practice" rules.
- **Low false positives.** Patterns should match real violations, not common safe code. If a rule fires on `bcrypt.hash(password)`, it's wrong.
- **One concern per rule.** Don't bundle multiple unrelated checks into one rule.
- **Test the negative case.** Make sure the rule does NOT fire on the corrected/safe version of the pattern.

## Scope

- **In scope**: GDPR Articles 5–32 privacy & security code patterns. Future: CCPA, LGPD, PIPL.
- **Out of scope**: Infrastructure-as-code, dependency CVEs (use other tools), policy/notice text (ExitComply scans code, not legal docs).

## License

By contributing, you agree your contributions are licensed under [AGPL-3.0](./LICENSE).
