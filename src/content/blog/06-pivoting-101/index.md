---
title: "Pivoting 101: How Attackers Use Compromised Systems to Explore Networks"
date: "2024-11-22"
author: "Abhishek M L"
tags: ["hacking", "pivoting", "cysec", "active-directory-attack"]
slug: "pivoting-101-how-attackers-use-compromised-systems-to-explore-networks"
originalUrl: "https://abhishekml.medium.com/pivoting-101-how-attackers-use-compromised-systems-to-explore-networks-7978bf29a5f7"
cover: ./cover.jpg
coverAlt: "Photograph of a closed padlock in front of a glowing green glass globe, with blue fibre-optic light strands on the right."
readTime: "4 min read"
---

# Pivoting 101: How Attackers Use Compromised Systems to Explore Networks

![Photograph of a closed padlock in front of a glowing green glass globe, with blue fibre-optic light strands on the right.](./cover.jpg)

Hope this blog makes the topic **"PIVOTING"** easily understandable.

## What You'll Need

- **VirtualBox**
- **Kali Linux** or any preferred pentesting distribution
- **Basic Pentest 1** — https://www.vulnhub.com/entry/basic-pentesting-1,216/
- **Metasploitable 2** — https://www.vulnhub.com/entry/metasploitable-2,29/
- A computer with sufficient processing power for virtualization

> **Note:** You can use any two machines of your choice.

## What is Pivoting in Cybersecurity?

Pivoting is a **technique** used by attackers to move from one **compromised machine** to another within a **network**.

### Enterprise Network Scenario


1. The **attacker [KALI]** hacks **Machine 1** (exposed to the internet) by exploiting a vulnerability.
2. **Machine 1** is connected to **Machine 2** on an internal network.
3. The attacker uses the compromised **Machine 1** to access **Machine 2**.

We first hack **Machine 1** (e.g., a public-facing server), then use that server to reach **Machine 2** (e.g., the admin's workstation). Since the admin's computer isn't directly **exposed** to the **internet**, we **pivot** through Machine 1 to reach it. This technique helps attackers move deeper into a **network.**

## Techniques Used for Pivoting

1. **MSF Console** — Easiest approach
2. **Manual** — Harder but essential when Metasploit isn't available
   - SSH Tunneling
   - Socat

This blog demonstrates **MSF Console** pivoting.

## Demo: Setting Up the Virtual Environment

**Step 1:** In VirtualBox, create a **NAT Network**.

**Step 2:** Configure **Basic Pentest 1** (Machine 1):
- Adapter 1 → **Bridged Network** (internet-facing)
- Adapter 2 → **NAT Network** (internal network)

**Step 3:** Configure **Metasploitable 2** (Machine 2):
- Adapter 1 → **NAT Network** (internal network only)

## Hacking Machine 1 and Pivoting

Once you have a successful Metasploit session with root access on Machine 1, you're ready to pivot.

In Metasploit, the `auto-route` module adds routes to Metasploit's routing table, enabling traffic to be routed through Kali Linux to the internal network.


> **Reference:** https://docs.metasploit.com/docs/using-metasploit/intermediate/pivoting-in-metasploit.html

**Steps:**
1. Run `auto-route` to add a route through the compromised Machine 1.
2. Perform a **ping scan** to identify hosts on the internal network.
3. Conduct a **port scan** to find vulnerable services on Machine 2.

> **Note on Bind Payloads:** A **bind payload** is used when the compromised machine can't connect back to the attacker (e.g., blocked by a firewall). Instead of the target connecting *out* to you, a bind payload makes the target *listen* on a port so you can connect *in* to it through the pivot.


4. Use an exploit supporting a **bind payload** to target the vulnerable service (e.g., Samba on port 139) on Machine 2.

## Conclusion

Pivoting is a critical technique in cybersecurity, enabling attackers to move laterally through networks using compromised systems. This blog demonstrated pivoting using the **MSF Console's `auto-route` module** in a simulated lab setup.

By practicing this in controlled environments, you can enhance your penetration testing skills and better understand lateral movement tactics. Always use these techniques ethically to strengthen network defenses and improve overall security.
