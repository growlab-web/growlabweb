---
title: 'Claude and ChatGPT in your campaigns: the official Meta, Google and TikTok Ads connectors'
slug: connect-ai-meta-google-tiktok-ads-mcp
translationOf: conectar-ia-meta-google-tiktok-ads-mcp
description: 'Meta, Google and TikTok now let you connect Claude or ChatGPT to your ad accounts. What each official connector does and how to use it safely.'
date: 2026-12-16
category: ia-automatizacion
cover: /images/blog/categorias/en/ia-automatizacion.jpg
coverAlt: 'GrowLab blog cover about artificial intelligence and automation'
author: GrowLab
tags: [MCP, Meta Ads, Google Ads, TikTok Ads, artificial intelligence, automation]
---

Until recently, asking an AI to review your campaigns meant downloading reports, pasting them into the chat and copying the answers back into the ads manager by hand. In 2026 that changed: **Meta, Google and TikTok now have official connectors** that let assistants such as Claude or ChatGPT read your ad account data and, in some cases, make changes directly.

They are all built on the same standard, the **Model Context Protocol (MCP)**, but they don’t do the same things or get set up the same way. In this guide we explain what each one allows, what you need to use it and what precautions to take before giving an AI access to your budget.

## What an MCP server is, in a nutshell

An MCP server is a standardized “bridge” between an AI assistant and a platform. Instead of every tool building its own integration, the platform publishes a list of **tools** (pull a report, create an ad, pause an ad set…) and the assistant uses them when you ask in plain language.

It is the same logic we saw with the [Shopify connector for Claude](/en/blog/claude-shopify-connector): you chat, and the AI takes actions inside the platform with the permissions you have granted.

## Meta Ads: the most complete

Meta launched its **Ads AI Connectors** in **open beta on April 29, 2026**, available to eligible advertisers worldwide, according to Digiday. From launch they work with MCP-compatible assistants such as **ChatGPT and Claude**.

According to Meta’s developer documentation, the server is hosted by Meta at `https://mcp.facebook.com/ads` and groups its tools into seven areas:

- **Reporting** on campaign performance.
- **Creating and editing** campaigns, ad sets and ads.
- **Catalogs**: creating them, adding products and troubleshooting the feed.
- **Signals and datasets**: health and quality of your signals (pixel, Conversions API).
- **Help**: searching Meta’s Business Help Center.
- **A/B tests and conversion lift studies**.
- **Activity history** of the ad account.

You connect with your Facebook login (Facebook Login for Business). Meta has also added **agent rules** that define which actions an AI can take on each account or catalog: for example, you can give it read access to performance data **without letting it change budgets, campaigns or creative**.

## TikTok Ads: hundreds of tools, no code

TikTok unveiled its MCP server at **TikTok World on May 13, 2026**, so that advertisers can connect their own AI agents to create, manage and optimize campaigns.

According to the TikTok for Business Help Center, the server covers **campaign management, reporting, audience configuration and creative operations**, and **requires no developer credentials, API keys or coding**. It has two modes:

- **Full disclosure**: loads around **400 tools** when it connects (TikTok recommends it for Claude).
- **Progressive disclosure**: loads about **40 core tools** and the rest are discovered as needed, which helps assistants with a smaller context window.

## Google Ads: more technical, with clear limits

Google was first: it released its **open-source** MCP server on **October 7, 2025**, initially **read-only** and aimed at reporting and diagnostics.

Today the official documentation describes it as **“read and partial mutate.”** It can query your data with structured searches, create **assets** (text, images, YouTube videos, sitelinks, callouts) and manage **labels**. However, it **cannot create or change campaigns, ad groups, ads, budgets or bids**. Changes follow a “propose and confirm” workflow.

The difference is the setup: you need a **Google Cloud project** with the Google Ads API enabled and an approved production access level, plus an OAuth configuration. It is designed for teams with some technical background or the support of an agency.

## Quick comparison

| | Meta Ads | TikTok Ads | Google Ads |
| --- | --- | --- | --- |
| Launch | Open beta, April 2026 | May 2026 | October 2025 (open source) |
| Reporting | Yes | Yes | Yes |
| Create or edit campaigns | Yes | Yes | No |
| Setup | Facebook login | No developer credentials | Google Cloud project and OAuth |
| Permission controls | Agent rules per account | Not detailed in its help | Read-only setup possible |

## What it’s good for (and what it isn’t)

The most sensible uses for a small or mid-sized business are **analysis and housekeeping**: asking “which ad sets spent the most this week without generating sales?”, comparing periods, spotting ads with high frequency or checking the health of your conversion signals without opening five screens. If you like this approach inside Google, take a look at [Ask Advisor in Google Ads and Analytics](/en/blog/ask-advisor-google-ads-analytics-guide).

What doesn’t change: the AI **doesn’t know your business** better than you do. It can suggest raising a budget or pausing an ad with arguments that sound convincing and still be wrong, for example if your conversions aren’t measured properly.

## Checklist before connecting an AI to your ads

1. **Start in read mode**: use the AI for reports and analysis before allowing changes.
2. **Limit permissions** with Meta’s agent rules or a read-only setup in Google.
3. **Use only the official connectors** or trusted providers: a third-party connector also has access to your data.
4. **Review every proposed change** before confirming it, especially budgets and targeting.
5. **Check your measurement**: if the pixel or conversions are broken, the AI will optimize on the wrong data.
6. **Review the account change history** every week so you know what the AI did.

## In summary

The three big ad platforms have opened the door to AI: **Meta and TikTok** let you manage full campaigns from Claude or ChatGPT, while **Google** is limited for now to reporting, assets and labels, with a more technical setup. Used well, these connectors save hours of reporting; the final decision about your budget should still be yours.

**Sources:** [Meta for Developers: ads MCP server](https://developers.facebook.com/documentation/ads-commerce/ads-ai-connectors/ads-mcp-server/ads-mcp-server-overview) · [Meta for Developers: opening up the ads MCP server](https://developers.facebook.com/blog/post/2026/07/16/meta-ads-mcp-server/) · [Digiday: Meta opens its ad ecosystem to third-party AI tools](https://digiday.com/marketing/meta-opens-its-ad-ecosystem-to-third-party-ai-tools/) · [TikTok for Business Help Center: MCP server](https://ads.tiktok.com/resources/help/article/about-tiktok-for-business-mcp-server) · [Digiday: TikTok launches MCP server](https://digiday.com/media/tiktok-launches-mcp-server-to-let-ai-agents-run-campaigns/) · [Google Ads API: MCP server](https://developers.google.com/google-ads/api/docs/developer-toolkit/mcp-server) · [Google Ads Developer Blog: open-source MCP server](https://developers.google.com/ads/blog/posts/2025/10/open-source-google-ads-api-mcp-server)
