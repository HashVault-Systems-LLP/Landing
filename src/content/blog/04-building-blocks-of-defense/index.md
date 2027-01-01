---
title: "Building Blocks of Defense: Key Frameworks for Threat Intelligence"
date: "2025-06-18"
author: "Abhishek M L"
tags: ["threat-intelligence", "framework"]
slug: "building-blocks-of-defense-key-frameworks-for-threat-intelligence"
originalUrl: "https://abhishekml.medium.com/building-blocks-of-defense-key-frameworks-for-threat-intelligence-d6ca49fd619f"
cover: ./cover.jpg
coverAlt: "Digital illustration of a human head in profile, half a glowing blue wire mesh and half circuit traces, next to the words “Cyber Threat Intelligence”."
readTime: "11 min read"
---

# Building Blocks of Defense: Key Frameworks for Threat Intelligence

![Digital illustration of a human head in profile, half a glowing blue wire mesh and half circuit traces, next to the words “Cyber Threat Intelligence”.](./cover.jpg)

In today's complex cyber threat landscape, reacting to incidents is not enough. **Threat Intelligence (TI)** empowers **Security Operations Centers (SOCs)** to detect threats faster, prioritize responses, and develop proactive defenses based on real-world attacker behavior.

## Types of Threat Intelligence

| Type | Focus | Audience |
|---|---|---|
| **Strategic** | Long-term threat trends, attacker motives | Executives, CISO |
| **Tactical** | TTPs used by threat actors | Security architects, detection engineers |
| **Operational** | Imminent threats, active adversaries | SOC analysts |
| **Technical** | IoCs, malware signatures, tools | SIEM, firewalls, EDR systems |

## The Threat Intelligence Cycle


### Planning
Define what intelligence is needed. Determine goals, objectives, and key questions.

### Collection

**Internal Sources:** Logs from firewalls, IDSs/IPSs, endpoints. Continuously available and tailored to your environment.

**External Sources (OSINT):** Websites, social media, forums, Telegram groups, malware databases (e.g., Malware Bazaar), public repositories like MISP.

**Commercial Threat Intelligence:** Proprietary, subscription-based threat feeds. Includes IoCs, malware signatures, attack patterns, vendor reports, and ISACs.

### Analysis
Process and analyze raw data using recognition and statistical models, event correlation, and comparison with existing threat intelligence.

### Dissemination
Communicate refined intelligence to relevant stakeholders through briefings or detailed reports.

### Feedback
Evaluate the effectiveness of all intelligence and actions taken. Measure relevance, accuracy, and timeliness to continually improve the cycle.

## The Diamond Model of Intrusion Analysis


The **Diamond Model** provides a structured way to analyze cyber incidents through four core features:

**1. Adversary** — The people responsible for the intrusion.
- What is the origin of the attack? Who is behind it? What is their motivation?

**2. Capability** — The adversary's TTPs (Tactics, Techniques, and Procedures).
- Quality of their tools, malware, exploit capabilities, and zero-day exceptions.

**3. Infrastructure** — Systems and resources leveraged by the adversary.
- **Type 1:** Owned and controlled by the APT (their own IPs, domains).
- **Type 2:** Compromised or intermediate systems used as relays.

**4. Victim** — The target of the APT.
- **Victim Persona:** Organizations, individuals, or industry sectors.
- **Victim Assets:** Systems, networks, email addresses, servers, endpoints.

## The Cyber Kill Chain


Developed by Lockheed Martin, the Cyber Kill Chain breaks down the stages of an attack:

| Stage | Description |
|---|---|
| **1. Reconnaissance** | Gathering information about the target; often involves OSINT |
| **2. Weaponization** | Creating malicious payloads; combining malware with an exploit |
| **3. Delivery** | Delivering the weaponized payload (email attachments, malicious websites) |
| **4. Exploitation** | Executing the delivered payload on the target machine |
| **5. Installation** | Establishing persistence via backdoors, malware, rootkits |
| **6. C2** | Establishing communication channel (HTTPS, DNS, etc.) |
| **7. Actions on Objectives** | Completing the attacker's goal (exfiltration, ransomware, destruction) |

## The Pyramid of Pain


The Pyramid of Pain illustrates how much difficulty each indicator type causes adversaries when blocked:

| Indicator | Level of Pain | Why |
|---|---|---|
| **Hash Values** | Trivial | A tiny file change completely alters the hash |
| **IP Addresses** | Easy | VPNs, Tor, compromised systems make IP changes trivial |
| **Domain Names** | Simple | Registering new domains is cheap and fast |
| **Network/Host Artifacts** | Annoying | Requires modifying actual tools or operational procedures |
| **Tools** | Challenging | Forces APTs to develop or acquire new tools; significant time investment |
| **TTPs** | Tough | Requires completely re-evaluating and rebuilding their operational playbook |

## MITRE ATT&CK

MITRE ATT&CK is a globally accessible knowledge base of adversary tactics and techniques based on real-world observations.

### Matrices

- **Enterprise Matrix** — Windows, Linux, macOS, Azure AD, Office 365.
- **PRE-ATT&CK Matrix** — Attacker activities before gaining initial access.
- **ICS Matrix** — Behaviors in Industrial Control Systems.

### Core Tactics (Enterprise Matrix)

1. Reconnaissance
2. Resource Development
3. Initial Access
4. Execution
5. Persistence
6. Privilege Escalation
7. Defense Evasion
8. Credential Access
9. Discovery
10. Lateral Movement
11. Collection
12. Command and Control (C2)
13. Exfiltration
14. Impact

### Techniques, Sub-Techniques, and Procedures

- **Techniques** — *How* a tactic is achieved. E.g., *Credential Dumping* (T1003).
- **Sub-Techniques** — More granular. E.g., *LSASS Memory* (T1003.001).
- **Procedures** — Real-world implementations. E.g., using *Mimikatz* to dump LSASS credentials.

### Supporting Elements

- **Mitigations** — Actions to reduce or eliminate specific techniques.
- **Detection** — Guidance on identifying technique usage.
- **Software** — Tools and malware used by adversaries (Cobalt Strike, Empire).
- **Groups** — Threat actor collections (APT29, FIN7) with associated TTPs.
- **Campaigns** — Detailed real-world attack operations.

## Conclusion

These frameworks — the **Threat Intelligence Cycle**, **Diamond Model**, **Cyber Kill Chain**, **Pyramid of Pain**, and **MITRE ATT&CK** — are your essential building blocks for understanding, analyzing, and disrupting adversary operations.

Stay tuned for the next blog where we'll explore tools like **YARA** for pattern matching and **MISP** for intelligence sharing.
