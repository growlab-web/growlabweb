---
title: 'GA4 Data Manager and other Google Analytics updates: what to check in your account'
slug: ga4-data-manager-updates
translationOf: ga4-gestor-de-datos-novedades
description: 'GA4 launches Data Manager (beta), conversion suggestions and new diagnostics. What each update does and what to check so you don’t count sales twice.'
date: 2026-12-09
category: tracking-analitica
cover: /images/blog/categorias/en/tracking-analitica.jpg
coverAlt: 'GrowLab blog cover about tracking and analytics'
author: GrowLab
tags: [GA4, Google Analytics, Data Manager, Google Ads, measurement]
---

Between November and December 2026, Google Analytics 4 added several updates that change how you manage your website data: a new panel to see all your connections, automatic suggestions to create Google Ads conversions, alerts when your customer data arrives in bad shape and a new label in acquisition reports.

None of them forces you to rebuild your measurement, but several can move your numbers or duplicate conversions if you don’t know what is going on. Here is what each one does and what to check.

## Data Manager: all your connections in one place

On **November 6, 2026** Google launched **Data Manager in Google Analytics**, in **open beta**. You will find it under **Admin**, in the left-hand menu, below “My preferences.” Google describes it as a unified hub to connect and control **product links, data streams and first-party data**, and to address diagnostic alerts and monitor the health of each connection.

The most useful part for a small business is the **data connection map**: a diagram that shows where your data comes from (tags, app SDKs, imports), how it flows through the property and where it is exported. If a source has problems, it shows up in red and the error card includes an option to **fix it**.

### What to know before you use it

- **It is a beta and may change.** Google says so in its help center, and it does not appear in every account yet.
- **It does not work in subproperties or roll-up properties.**
- **Data flows one way**: what you set up in Data Manager in Analytics flows to your linked Google Ads accounts, but not the other way around.
- **Risk of double counting**: Google warns against activating the same data pipeline in both Data Manager in Analytics and Google Ads, because **conversions can be logged twice**.

## Conversion suggestions for Google Ads

Since **November 18**, if your property has **active key events but no conversions**, Analytics will recommend creating them. Suggestions appear on the Home page, in the reports of the Advertising section and when you link a Google Ads account.

If you accept, **secondary conversions** are created in your linked Google Ads account. Google explains that this unlocks Advertising tools such as cross-channel budgeting and scenario planning. The fact that they are secondary matters: in Google Ads, secondary conversions appear in the “All conversions” column but are not used for bidding, unless they are part of a custom goal. Before accepting, confirm that the key event really is a business goal (a purchase, a submitted form) and not something like a random click.

## Alerts when your customer data arrives in bad shape

**User-provided data collection** lets you send consented data such as email, phone number or address to GA4, which is hashed (SHA-256) before it reaches Google. It powers Google Ads enhanced conversions, Customer Match and demographic reports. It requires linking the property to Google Ads and Editor access or higher.

Since **November 11**, GA4 shows a **diagnostic** in Admin and in the data streams panel when this feature receives no data or low-quality data. The most common alerts according to Google’s help center:

| Alert | What it usually means | What to do |
| --- | --- | --- |
| Not yet receiving data | The feature is on but nothing arrives | Change the method: automatic detection, CSS selectors or manual code |
| Low share of personal data | Automatic detection captures too little | Switch to manual code with Tag Manager or the Google tag |
| Empty or invalid values | Data missing on some pages or badly formatted | Test with Tag Assistant; email with “@”, phone in international format (+1…) |
| Missing address fields | An incomplete address is sent | Use at least email or phone; if you use an address, include first name, last name, country and postal code |

## The new “(unassigned imported)” source

Since **December 7**, GA4 labels as **“(unassigned imported)”** the offline-imported key events (for example, sales uploaded from your CRM, a spreadsheet or BigQuery) that cannot be tied to an active session on your website. They appear separately in the traffic and user acquisition reports.

According to Google, an increase in this value **means your imports are working**: these are transactions your website tags had missed. Note that even if those sales carry a GCLID or a User-ID, GA4 treats them separately from regular sessions. It is not an error, but it is worth explaining in your reports.

## Checklist for this week

1. Go to **Admin → Data Manager** (if you already see it) and review the map: look for connections in red.
2. List your **conversion imports** and confirm each one is set up in only one place.
3. Before accepting a **conversion suggestion**, check that the key event is a real goal.
4. If you use user-provided data, look for any **diagnostic** and fix the email and phone formats.
5. Tell your team that **“(unassigned imported)”** is expected traffic if you import sales.

If you also use the Google tag or Tag Manager, read our guide on [the Google tag and Tag Manager unification](/en/blog/google-tag-tag-manager-unification), and if your numbers don’t match Meta or Google Ads, read [why attribution windows differ](/en/blog/attribution-windows-ga4-meta-google-ads).

## In summary

GA4’s late-2026 updates point in the same direction: seeing more clearly where your data comes from and putting it to work in Google Ads. Data Manager makes administration simpler, but it brings a clear risk of duplicated conversions if you set up the same thing in two places. Spend an hour reviewing your connections and imports, and your reports will be more reliable when deciding where to invest.

**Sources:** [Google Analytics Help: what’s new](https://support.google.com/analytics/answer/9164320?hl=en) · [Google Analytics Help: Data Manager (beta)](https://support.google.com/analytics/answer/18107176?hl=en) · [Google Analytics Help: user-provided data collection](https://support.google.com/analytics/answer/14077171?hl=en) · [Google Analytics Help: user-provided data diagnostics](https://support.google.com/analytics/answer/17141398?hl=en) · [Google Analytics Help: purchase imports and “(unassigned imported)”](https://support.google.com/analytics/answer/16391665?hl=en) · [Google Ads Help: primary and secondary conversion actions](https://support.google.com/google-ads/answer/11461796?hl=en) · [Search Engine Roundtable: new Data Manager in Google Analytics](https://www.seroundtable.com/data-manager-in-google-analytics-42480.html)
