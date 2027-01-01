---
title: "Unmasking XSS: Understanding Cross-Site Scripting Attacks"
date: "2024-10-05"
author: "Abhishek M L"
tags: ["xss-attack", "cyber-security", "vulnerability", "web-app-pentesting", "web-application"]
slug: "unmasking-xss-understanding-cross-site-scripting-attacks"
originalUrl: "https://abhishekml.medium.com/unmasking-xss-understanding-cross-site-scripting-attacks-fc8be6f8f289"
cover: ./cover.png
coverAlt: "Illustration on a dark background: a browser window with the text “XSS” and, in front of it, a red laptop showing lines of code, with binary digits falling between them."
readTime: "5 min read"
---

# Unmasking XSS: Understanding Cross-Site Scripting Attacks

![Illustration on a dark background: a browser window with the text “XSS” and, in front of it, a red laptop showing lines of code, with binary digits falling between them.](./cover.png)

Hope this blog helps you understand XSS vulnerability.

## Prerequisites

1. **Basic Understanding of HTML** — Tags like `<img>`, `<script>`, `<input>`.
2. **JavaScript Fundamentals** — Event handlers (`onerror`, `onclick`), the `alert()` function.
3. **How Browsers Interpret HTML/JS** — How browsers render HTML and execute JavaScript; how user input is displayed.

## What is XSS?

**Cross-Site Scripting (XSS)** is a type of **security vulnerability** in web applications where an attacker can **inject arbitrary JavaScript** to be executed in another user's browser.

## Types of XSS

### 1. Stored XSS (Persistent XSS)
Malicious scripts injected into a website's **stored content** (e.g., a comment or forum post). When other users access this content, the script runs in their browsers.

**Impact:** Session hijacking, identity theft, account takeover.

### 2. Reflected XSS (Non-Persistent XSS)
Malicious scripts sent via **URL parameters** or form inputs. When the server reflects the input without proper validation, the script executes in the victim's browser.

**Impact:** Often delivered through **phishing emails** or **maliciously crafted links**.

### 3. DOM-Based XSS
The vulnerability exists entirely in the **client-side JavaScript code**. The malicious script manipulates the DOM in the user's browser **without any server involvement**.

**Impact:** Harder to detect — does **not leave traces in server logs**.

## Demo: Finding XSS in a To-Do App

Consider a web application that allows users to add tasks to a to-do list, displaying input on the homepage without sanitization.

### Step 1: Test Normal Input


The input is displayed on the homepage. As a tester, ask: *Is this functionality properly implemented? Could I make the web application do something it's not intended to do?*

### Step 2: Test HTML Injection

Pass an HTML tag as input:

```html
<h1>You Are Hacked</h1>
```


If the application renders the tag (showing "You Are Hacked" as a large heading), it's **not sanitizing input** — vulnerable to HTML Injection. This is the first signal to escalate to XSS testing.

### Step 3: Inject the XSS Payload

```html
<img src=x onerror="alert('XSS ATTACK')">
```

**Payload breakdown:**
- `<img>` — HTML image tag
- `src=x` — Intentionally invalid image source; browser fails to load it
- `onerror` — Event handler triggered when image fails to load
- `alert('XSS ATTACK')` — JavaScript executed when the error fires


If the alert box appears — the application is **vulnerable to XSS**!

> **Note:** This is **DOM-based XSS**, not Reflected XSS, because the web application makes no request to the server — the vulnerability is entirely client-side.

## XSS Testing Checklist

1. Is your input reflected in the response?
2. Can we inject HTML?
3. Are there any weaknesses in the Content Security Policy (CSP)?
4. Can we use events (e.g. `onload`, `onerror`)?
5. Are there any filtered or escaped characters?
6. Is your input stored and then later rendered?
7. Can you inject into non-changing values (e.g. usernames)?
8. Is any input collected from a third party (e.g. account information)?
9. Is the version of the framework or dependency vulnerable?

## Learning Resources

- **PortSwigger:** https://portswigger.net/web-security/cross-site-scripting
- **OWASP:** https://owasp.org/www-project-web-security-testing-guide/v42/4-Web_Application_Security_Testing/07-Input_Validation_Testing/README

I hope this blog helped you understand XSS. Feel free to share your thoughts — what can be improved, and what topics you'd like to see covered next!
