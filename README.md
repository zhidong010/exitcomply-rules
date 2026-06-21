# exitcomply-rules

> Open-source GDPR Semgrep rules from [ExitComply](https://exitcomply.com) — the compliance scanner for Micro-SaaS exits.
> Licensed under **AGPL-3.0**.

A curated set of [Semgrep](https://semgrep.dev/) rules that detect GDPR privacy & security violations in source code. Used by [ExitComply](https://exitcomply.com) to produce buyer-ready compliance scorecards for SaaS founders preparing to sell.

## Why open source?

Compliance tools must be **auditable**. Buyers (PE firms, acquirers, due-diligence teams) need to verify *exactly what was checked*, not trust a black-box score. These rules are public so anyone can inspect, challenge, and improve them.

## Rule coverage

10 rules across GDPR Articles 5, 6, 7, 17, 28, and 32:

| Rule ID | GDPR Article | Category | Detects |
|---------|-------------|----------|---------|
| `gdpr-hardcoded-secret` | Art.32 | data-protection | Hardcoded API keys / secrets |
| `gdpr-plaintext-personal-data-storage` | Art.32(1)(a) | data-security | Personal data stored without safeguards |
| `gdpr-missing-consent-analytics` | Art.6(1)(a) | consent | Analytics tracking without lawful consent basis |
| `gdpr-logging-sensitive-data` | Art.32 | data-protection | Sensitive data written to logs |
| `gdpr-missing-right-to-erasure` | Art.17 | positive-finding | No user data deletion capability |
| `gdpr-insecure-http` | Art.32(1)(a) | data-transmission | Insecure (non-HTTPS) data transfer |
| `gdpr-third-party-data-sharing` | Art.28 | data-sharing | Third-party data sharing without DPA |
| `gdpr-cookie-without-consent` | Art.7 | consent | Cookies set without consent |
| `gdpr-sql-injection-risk` | Art.32 | data-security | SQL injection vulnerabilities |
| `gdpr-pii-hardcoded-email` | Art.5(1)(f) | data-minimization | Hardcoded PII (e.g. email) in source |

> `message:` and `metadata:` for each rule are defined inline in [`semgrep-rules/privacy-rules.yaml`](./semgrep-rules/privacy-rules.yaml). The descriptions above are summaries — refer to the YAML for the authoritative wording.

## Usage

### Scan a repo

```bash
# Install semgrep
brew install semgrep   # macOS
# or: pip install semgrep

# Run the rules against a codebase
semgrep --config https://raw.githubusercontent.com/zhidong010/exitcomply-rules/main/semgrep-rules/privacy-rules.yaml ./your-codebase
```

### JSON output (for CI / tooling)

```bash
semgrep --config https://raw.githubusercontent.com/zhidong010/exitcomply-rules/main/semgrep-rules/privacy-rules.yaml --json ./your-codebase > report.json
```

## Test fixture

[`test-samples/test-auth.ts`](./test-samples/test-auth.ts) contains intentional violations to validate rule firing. Run it to confirm the rules behave as expected:

```bash
semgrep --config semgrep-rules/privacy-rules.yaml --json test-samples/test-auth.ts
```

## ⚠️ AGPL clarification (important)

**Scanning your code with these rules does NOT make your code a "derivative work" under AGPL-3.0.**

AGPL derivative-work obligations are triggered only when you **modify and redistribute these rules themselves** (e.g., fork the rule pack, change patterns, ship it in your product). Using the rules to scan your own or others' source code is ordinary tool usage — it creates no licensing obligation on the code being scanned.

If in doubt: these rules inspect code, they do not become part of it. See [AGPL-3.0 §5 / §13](./LICENSE).

## Contributing

See [CONTRIBUTING.md](./CONTRIBUTING.md). New rules covering more GDPR articles (or non-EU regimes like CCPA, LGPD) are welcome.

## License

[AGPL-3.0](./LICENSE) © ExitComply.

The **rules** in this repository are AGPL-3.0. The **ExitComply product** (scanner UI, reporting, history, hosted API at exitcomply.com) is separate and not covered by this license.
