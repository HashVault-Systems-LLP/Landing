---
title: "API Hacking Deep Dive, Part 1: Your Starting Point in API Security"
subtitle: "Welcome to the API pen testing Series!"
date: "2024-10-25"
author: "Abhishek M L"
tags: ["api", "cybersecurity", "pentesting", "hacking"]
slug: "api-hacking-deep-dive-part-1-your-starting-point-in-api-security"
originalUrl: "https://abhishekml.medium.com/api-hacking-deep-dive-part-1-your-starting-point-in-api-security-25502b80a5d0"
cover: ./cover.jpg
coverAlt: "Black line icon on a white background: a box labelled “API” connected to two computer monitors."
readTime: "3 min read"
---

# API Hacking Deep Dive, Part 1: Your Starting Point in API Security

![Black line icon on a white background: a box labelled “API” connected to two computer monitors.](./cover.jpg)

Welcome to the API pen testing Series! 😎

## What is an API?

API stands for **"Application Programming Interface."** In simple words, an API helps two devices **connect** — it sets the rules by which two **entities** can share information. Think of it as a **mediator** between one application and another.

### The Restaurant Analogy


Imagine you're in a restaurant ordering food:
- **You** = the app or user that needs something
- **The waiter** = the **API**, passing your request to the kitchen and bringing the response back
- **The kitchen** = the **server** that fulfills the order

## What is an Endpoint?

In APIs, **endpoints** are specific addresses where information or services are provided. Each endpoint represents a specific action or set of data you can interact with.

Examples: `/posts`, `/posts/{id}/comments`, `/users/{id}/profile`

> **Note:** Don't worry if these look unfamiliar — as this series progresses, you'll get very comfortable with them.

## Types of API

### REST APIs

**Representational State Transfer (REST)** APIs use standard HTTP methods for communication and are **stateless** — each request contains all the information the server needs.

HTTP Methods:
- `GET` — Retrieve data
- `POST` — Create data
- `PUT` — Update data
- `DELETE` — Remove data

**Example:** GitHub REST API

> **Resource:** https://www.geeksforgeeks.org/rest-api-introduction/

### GraphQL APIs

A query language for APIs that allows clients to request **only the data they need**. More flexible and efficient than REST for complex data fetching.

**Example:** GitHub GraphQL API

> **Resource:** https://www.geeksforgeeks.org/what-is-graphql/

### Open APIs (Public APIs)

Publicly available APIs that developers can use without restrictions. Provided by companies to allow third-party developers to build on top of their services.

**Examples:** Twitter API, Google Maps API

### Internal APIs (Private APIs)

Used within an organization and **not exposed to external users**. Enable different teams or systems to communicate and share data internally.

**Example:** A company's HR system API pulling data from a finance system.

### Partner APIs

Shared with **specific business partners** only. Access is granted based on a partnership agreement.

**Example:** A travel agency using an airline's API to integrate flight booking into their platform.

---

That wraps up **Part 1** of our deep dive into **API hacking!** We covered what APIs are and how they function.

Stay tuned for the next part in the series where we dive deeper into API security testing!
