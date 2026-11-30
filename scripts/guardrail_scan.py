#!/usr/bin/env python3
"""Repository guardrail scan (restore79 modules).

Scans git-tracked files for things that must not be committed:
  - secrets (private keys, tokens, hardcoded passwords)
  - machine-local paths and usernames (/home/<user>, /mnt/c/Users, C:\\Users, /Users/<user>)
  - compiled/cache/backup artifacts and oversized or restricted data files
  - optional organization-specific banned terms, supplied ONLY through the
    BANNED_TERMS_REGEX environment variable (a CI secret), never committed here.

Exit code 1 if any finding is not covered by .guardrail-allow.

.guardrail-allow format (one per line, '#' comments allowed):
    <glob-or-path> | <rule-id or *> | <reason>
Every allowance MUST have a reason. Keep entries as narrow as possible.
"""
import fnmatch, os, re, subprocess, sys

SELF = "scripts/guardrail_scan.py"
MAX_BYTES = int(os.environ.get("GUARDRAIL_MAX_BYTES", 5 * 1024 * 1024))

TEXT_RULES = [
    ("private-key", re.compile(r"-----BEGIN (?:RSA |EC |OPENSSH |DSA |PGP )?PRIVATE KEY-----")),
    ("token", re.compile(r"\b(?:ghp_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{30,}|AKIA[0-9A-Z]{16}|xox[baprs]-[A-Za-z0-9-]{10,}|sk-[A-Za-z0-9]{32,})\b")),
    ("hardcoded-secret", re.compile(r"""(?i)\b(?:password|passwd|secret|api[_-]?key|auth[_-]?token)\b["']?\s*[:=]\s*["'][^"'\s]{8,}["']""")),
    ("local-path", re.compile(r"(?:/home/[A-Za-z0-9._-]+/|/mnt/[a-z]/Users/|[A-Za-z]:\\+Users\\+[A-Za-z0-9._ -]+|/Users/[A-Za-z0-9._-]+/)")),
]
BAD_NAME = [
    ("artifact", re.compile(r"(?:^|/)__pycache__/|\.py[co]$|\.bak$|\.orig$|\.swp$|~$|\.js\.map$|\.DS_Store$|(?:^|/)\.coverage$")),
    ("env-file", re.compile(r"(?:^|/)\.env(?:\.(?!example$|sample$|template$).+)?$")),
    ("restricted-data", re.compile(r"\.(?:pdb|cif|mmcif|bcif|ent|pkl|pickle|npy|npz|h5|hdf5|bam|cram|vcf|vcf\.gz|fastq|fastq\.gz|pem|key)$", re.I)),
]

def tracked_files():
    out = subprocess.check_output(["git", "ls-files", "-z"]).decode("utf-8", "replace")
    return [f for f in out.split("\0") if f]

def load_allow():
    rules = []
    if os.path.exists(".guardrail-allow"):
        for n, line in enumerate(open(".guardrail-allow", encoding="utf-8"), 1):
            line = line.strip()
            if not line or line.startswith("#"):
                continue
            parts = [p.strip() for p in line.split("|")]
            if len(parts) < 3 or not parts[2]:
                print(f".guardrail-allow:{n}: entry needs 'path | rule | reason'", file=sys.stderr)
                sys.exit(2)
            rules.append((parts[0], parts[1]))
    return rules

def allowed(path, rule, allow):
    return any(fnmatch.fnmatch(path, g) and r in ("*", rule) for g, r in allow)

def main():
    allow = load_allow()
    banned = os.environ.get("BANNED_TERMS_REGEX", "").strip()
    banned_re = re.compile(banned, re.I) if banned else None
    findings = []
    for path in tracked_files():
        if path == SELF or path == ".guardrail-allow" or not os.path.isfile(path):
            continue
        for rule, rx in BAD_NAME:
            if rx.search(path) and not allowed(path, rule, allow):
                findings.append((path, 0, rule, "file type/name not allowed"))
        try:
            size = os.path.getsize(path)
        except OSError:
            continue
        if size > MAX_BYTES and not allowed(path, "large-file", allow):
            findings.append((path, 0, "large-file", f"{size} bytes"))
            continue
        with open(path, "rb") as fh:
            blob = fh.read()
        if b"\0" in blob[:8192]:
            continue  # binary
        text = blob.decode("utf-8", "replace")
        rules = list(TEXT_RULES) + ([("banned-term", banned_re)] if banned_re else [])
        for i, line in enumerate(text.splitlines(), 1):
            for rule, rx in rules:
                if rx.search(line) and not allowed(path, rule, allow):
                    findings.append((path, i, rule, "match" if rule == "banned-term" else line.strip()[:100]))
    for p, i, r, d in findings:
        print(f"{p}:{i}: [{r}] {d}")
    print(f"guardrail: {len(findings)} finding(s)")
    return 1 if findings else 0

if __name__ == "__main__":
    sys.exit(main())
