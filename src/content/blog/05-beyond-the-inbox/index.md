---
title: "Beyond the Inbox: How a SOC Team Dissects Phishing Emails"
date: "2025-06-10"
author: "Abhishek M L"
tags: ["phishing-attacks", "security-operation-center", "phishing-email-analysis", "defense", "methodology"]
slug: "beyond-the-inbox-how-a-soc-team-dissects-phishing-emails"
originalUrl: "https://abhishekml.medium.com/beyond-the-inbox-how-a-soc-team-dissects-phishing-emails-a5a7bf97fbb4"
cover: ./cover.jpg
coverAlt: "Flat illustration on a background of binary digits. A worried person at a laptop has a red X beside them, and a smiling hooded person in sunglasses sits at another laptop. A translucent blue arm stretches between them and takes a card from the worried person. User profile cards float around them."
readTime: "19 min read"
---

# Beyond the Inbox: How a SOC Team Dissects Phishing Emails

![Flat illustration on a background of binary digits. A worried person at a laptop has a red X beside them, and a smiling hooded person in sunglasses sits at another laptop. A translucent blue arm stretches between them and takes a card from the worried person. User profile cards float around them.](./cover.jpg)

**Phishing** remains the primary entry point for **Advanced Persistent Threats (APTs)** because it effectively exploits human psychology, making **email security** an indispensable frontline defense.

## Email Fundamentals: How Your Messages Travel


Email relies on a series of protocols and agents working in harmony:

- **SMTP (Port 25/465/587)** — The postal service for outgoing mail.
- **POP3 (Port 110/995)** — Downloads messages from server to device; often deletes from server.
- **IMAP (Port 143/993)** — Keeps emails on the server for multi-device sync.

### Mail Agents

| Agent | Role |
|---|---|
| **MUA** (Mail User Agent) | Email client you interact with (Outlook, Gmail) |
| **MSA** (Mail Submission Agent) | Accepts outgoing mail from MUA and submits to mail server |
| **MTA** (Mail Transfer Agent) | Routes and transfers messages across mail servers |
| **MDA** (Mail Delivery Agent) | Places incoming messages into the recipient's mailbox |
| **MRA** (Mail Retrieval Agent) | Helps email clients retrieve mail from the server |

### Email Structure

- **Headers** — Hidden metadata: sender IP, routing info, timestamps, authentication results (SPF, DKIM, DMARC).
- **Body** — The visible content: text, images, links, attachments.

## Email Authentication Methods

### SPF (Sender Policy Framework)


A DNS TXT record listing all IP addresses authorized to send email on behalf of your domain.

```
v=spf1 ip4:x.x.x.x include:spf.google.com -all
```

- `-all` **(Hard Fail)** — Reject emails from unlisted IPs.
- `~all` **(Soft Fail)** — Mark suspicious but still deliver.

Quick check: `nslookup -type=txt [domain] | grep spf`

### DKIM (DomainKeys Identified Mail)


DKIM verifies **integrity and authenticity** by attaching a cryptographic digital signature to every outgoing email.

- **Verifies Origin** — Ensures the email originated from the claimed domain.
- **Ensures Integrity** — If any part of the email is tampered with after signing, the signature fails.

### DMARC

Ties SPF and DKIM together. Defines how email should be handled if it fails authentication:

| Policy | Behavior |
|---|---|
| `p=none` | Monitoring only — report but take no action |
| `p=quarantine` | Send failing emails to spam/quarantine |
| `p=reject` | Outright reject emails that fail authentication |

## Email Analysis Methodology

1. **Initial Triage** — Quickly assess the threat level.
2. **Headers and Sender Examination** — Investigate MTAs, sender addresses, and IP information.
3. **Content Examination** — Look for social engineering signs.
4. **Web and URL Examination** — Examine URLs for suspicious artifacts.
5. **Attachment Examination** — Securely extract and analyze attached files.
6. **Contextual Examination** — Place within broader threat intelligence context.
7. **Defense Measures** — Implement reactive and proactive defenses.
8. **Documentation and Reporting** — Maintain detailed records.

## Header Analysis

Key headers to examine:
- `From` — Does it match the expected sender's domain?
- `To` — Is the recipient legitimate?
- `Subject` — Does it create urgency or an enticing offer?
- `Date/Time` — Unusual timestamps or time zone discrepancies?

### The Most Important Header: `Received`

`Received` headers are read in **reverse chronological order**:
- **First** `Received` header (top) = **most recent** server
- **Last** `Received` header (bottom) = **first server / true origin**

**Why they can't be easily spoofed:** Each MTA independently adds its own `Received` header, making it extremely difficult to forge the entire chain accurately.

### Other Key Headers

| Header | Purpose |
|---|---|
| `Message-ID` | Unique identifier — useful for tracking malicious campaigns |
| `Authentication-Results` | SPF, DKIM, DMARC results — a "fail" is a major red flag |
| `Reply-To` | In phishing, often differs from `From` to capture replies |
| `Return-Path` | Where bounces go — may point to attacker-controlled address |
| `X-Originating-IP` | Actual IP of the sending device |

## Content Analysis

### MIME Structure

- `MIME-Version: 1.0` — Indicates MIME use.
- `Content-Type` — Defines format (`text/plain`, `text/html`).
- `Content-Transfer-Encoding` — `base64` is often used to obfuscate payloads.
- `Boundary Strings` — Separate different parts of multi-part emails.

### Social Engineering Red Flags

- 🚨 **Urgency and Scarcity** — "Act now or your account will be suspended!"
- 👤 **Generic Greetings** — "Dear Customer" instead of your name.
- ✍️ **Poor Grammar and Spelling** — Noticeable errors or awkward phrasing.
- 📧 **Unexpected Communications** — Unsolicited emails asking for personal information.

## URL Analysis

1. **Safely copy the URL** — Never click; paste into an isolated VM.
2. **Uncover obfuscation:**
   - URL shorteners → Use Unshorten.it
   - Base64 encoding → Use CyberChef
   - Multiple redirects → Trace the full chain
3. **Defang links** — Change `http://` to `hxxp://`; add brackets to domains (`example[.]com`)

### URL Analysis Tools

| Tool | Purpose |
|---|---|
| **Phishtank** | Community-driven phishing URL database |
| **URL2PNG** | Screenshot a website without visiting it |
| **URLscan.io** | Behavioral analysis, network connections, redirects |
| **VirusTotal** | Multi-engine URL scanning and reputation |
| **URLVoid** | Comprehensive blacklist checking |
| **URLhaus** | Live database of malicious URLs |
| **Google Transparency Report** | Google's unsafe domain flagging |
| **WHOIS** | Domain age check — new domains = red flag |

## Attachment Analysis

### Hashing and Reputation

```bash
sha256sum <filename>      # Linux
Get-FileHash <filename>   # Windows PowerShell
```

Submit hash to **VirusTotal** for multi-engine scanning.

### Static Analysis (Didier Stevens' Suite)

| Tool | Use Case |
|---|---|
| `oledump.py` | Inspect OLE files (Word/Excel/PPT); reveals VBA macros |
| `pdf-parser.py` | Detailed PDF analysis; finds `/JS`, `/OpenAction` |
| `pdfid.py` | Quick PDF overview; highlights suspicious keywords |
| `emldump.py` | Parse and display `.eml` email file components |
| `eioc.py` | Extract IOCs (URLs, domains, IPs, hashes) from raw emails |

```bash
# Inspect OLE streams for macros
python3 oledump.py <filename> -s <stream_number>
```

Resources:
- https://github.com/MalwareCube/Email-IOC-Extractor
- https://github.com/DidierStevens/DidierStevensSuite

### Dynamic Analysis (Sandboxing)

Execute suspicious files in a controlled, isolated environment. Observe:

- **Process Activity** — New processes spawned; parent-process relationships (Word → PowerShell = suspicious)
- **Registry Activity** — New keys (persistence mechanisms)
- **Network Activity** — C2 traffic, data exfiltration, payload downloads
- **File Activity** — New files dropped, modifications, potential encryption (ransomware)

| Tool | Notes |
|---|---|
| **Hybrid Analysis** | Free and commercial; comprehensive behavioral reports |
| **Joe Sandbox** | Enterprise-grade; deep analysis of various file types |
| **Any.run** | Interactive online sandbox; real-time browser-based analysis |

## Incident Response Playbook

### 1. Containment
- Determine scope of distribution.
- Quarantine/isolate all instances of the confirmed phishing email.
- Block malicious URLs, domains, IPs, and attachment hashes at gateway, firewall, DNS, and EDR levels.

> **Tip:** Prioritize blocking specific malicious URLs over entire domains to avoid unintended business disruption.

### 2. Eradication
- Delete every instance of the malicious email from all mailboxes.
- Isolate and remediate affected endpoints; reimage if severely compromised.
- Enforce mandatory password resets with MFA.
- Report malicious URLs/domains to hosting providers for takedown.

### 3. Recovery
Restore affected systems from clean backups.

### 4. Communication
Notify affected users with required actions; keep stakeholders updated.

### 5. Documentation

A phishing incident report should include:
- Full email headers
- All identified URLs (original, defanged, final destination)
- File attachment details and hashes
- Narrative of the phishing attempt
- Summary of all technical analysis
- Final verdict and all defense actions taken

## Proactive Defenses

- **Advanced Email Filtering** — ML algorithms at the gateway level.
- **Real-time URL Scanning** — Block known malicious and newly registered domains.
- **Attachment Sandboxing** — Auto-detonate suspicious attachments before delivery.
- **SPF + DKIM + DMARC** — Enforce strong email authentication.
- **User Awareness Training** — Regular training and phishing simulation exercises.

## Conclusion

The tireless work of Security Operations Centers, combined with robust email security measures and a well-trained, aware workforce, creates a powerful shield against phishing threats.

Stay alert, report anything suspicious, and remember: **collective security is our strongest defense.**
