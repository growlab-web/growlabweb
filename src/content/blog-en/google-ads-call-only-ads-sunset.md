---
title: 'Google Ads retires call-only ads in February 2027: how to switch to call assets'
slug: google-ads-call-only-ads-sunset
translationOf: fin-anuncios-solo-llamada-google-ads
description: 'In February 2027, Google Ads call-only ads stop serving. What replaces them and how to migrate without losing the calls from your customers.'
date: 2027-01-02
category: paid-media
cover: /images/blog/categorias/en/paid-media.jpg
coverAlt: 'GrowLab blog cover about paid media'
author: GrowLab
tags: [Google Ads, call ads, call assets, Search campaigns]
---

If your business runs on the phone (a clinic, a repair shop, a delivery service, a law firm), you have probably used Google Ads **call-only ads** at some point: ads that, instead of sending people to a website, show a button to call you straight from their phone. That format has an expiry date: **in February 2027 it stops receiving impressions**.

Google announced it well in advance, and since February 2026 you can no longer create new ads of this type. But the ones still running will switch off on their own next month. If you do nothing, your campaigns may be left with no ads to show right when a customer is searching for your service. Here is what changes and how to migrate step by step.

## What changes and when

In its Help Center, Google sums up the timeline like this:

| Date | What happens |
| --- | --- |
| February 2026 | All options to **create** call-only ads were removed |
| February 2027 | Existing call-only ads **stop receiving impressions** |

Google has only given the month, not an exact day, so the safe move is to have the migration done **before February begins**. Google says it “strongly” recommends replacing call-only ads with **responsive search ads with call assets**, so you keep receiving calls from your ads.

It is the same trend we saw with the [retirement of Dynamic Search Ads and the arrival of AI Max](/en/blog/google-ads-ai-max-dynamic-search-ads-sunset): Google is consolidating everything into formats its AI can combine and test.

## What call assets are

A **call asset** (formerly a “call extension”) adds your phone number to a regular search ad. According to Google Ads Help:

- **On phones** that can make calls, a call button appears below the ad. Responsive search ads can show it in a button format, similar to the old call ads.
- **On desktop** a “Call us” button appears; clicking it shows your number with a **QR code** that opens the phone’s dialer.
- They work in **Search, Performance Max and Smart** campaigns.
- You can add them at the account, campaign or ad group level: the most specific one is always used.
- You can **schedule** them so they only appear on the days and hours when someone is answering the phone.

The big difference from call-only ads is that people now have **two paths**: call you or visit your website. That requires a website that also converts, and measurement that separates both actions.

## How to migrate step by step

Google published a transition guide with these steps:

1. **Prepare your account:** add your business name in the account or campaign settings, and add all your phone numbers as call assets.
2. **Create or edit a responsive search ad** in every ad group that had a call-only ad, and add the call asset via “More asset types”.
3. **Remove the old ad** once the new one is approved and performing.

The switch is not automatic: you have to do it yourself, ad group by ad group (or in bulk with Google Ads Editor if you have many campaigns).

### Phone number requirements worth checking

- The number must be in strict international format, with no spaces (country code followed by the number).
- **That exact number must appear in your website’s source code**, or your domain must be verified in Google Search Console. If you only load it through Google Tag Manager or a dynamic number insertion tool, automatic verification may fail; Google recommends linking Search Console to Google Ads.
- Premium-rate and fax numbers are not accepted.

## How to measure calls (and a caveat by country)

Google recommends turning on **call reporting**, which uses **Google forwarding numbers** to record each call and its duration. With it, Google Ads creates a default conversion (“Calls from ads”) and, by default, counts a call lasting more than **60 seconds** as a conversion; you can lower that threshold if your calls tend to be shorter.

The important detail: according to Google Ads Help, forwarding numbers are only available in a list of countries. It includes the United States, Canada, the United Kingdom, Spain, Mexico, Colombia, Chile, Argentina and Brazil, among others, but **not every market** (Peru, for example, is not on it). If your country is missing, you won’t get call-by-call duration data, so it pays to complete measurement on your side:

- Ask every customer **how they found you** and log it in your CRM or tracking sheet.
- Use a **phone number dedicated to Google Ads**, different from the one on your social profiles, to know which calls come from there.
- Also measure actions on your website (forms, clicks on the WhatsApp or call button) with GA4 and Google Ads.
- Keep in mind that Google charges a tap on the call button as a click, even if the person never actually dials.

## Checklist before February

1. List all your active call-only ads.
2. Make sure every ad group has at least one responsive search ad.
3. Add the call asset and schedule it with your real business hours.
4. Check that the number is on your website and link Search Console.
5. Link your Google Business Profile and add images to your ads, as Google suggests.
6. Make sure your landing page loads fast and shows your phone number clearly.
7. After the switch, wait at least **two weeks** before judging results: your bid strategy needs time to adjust.

## In short

Call-only ads disappear in February 2027, and their replacement is responsive search ads with call assets. The migration is simple but manual: do it this month, check that your number meets the requirements and, if Google forwarding numbers are not available in your country, strengthen call measurement on your own side. To better understand how conversions are attributed across platforms, see our guide to [attribution windows in GA4, Meta and Google Ads](/en/blog/attribution-windows-ga4-meta-google-ads).

**Sources:** [Google Ads Help: transition from call ads to call assets](https://support.google.com/google-ads/answer/16598240?hl=en) · [Google Ads Help: call asset transition guide](https://support.google.com/google-ads/answer/16619010?hl=en) · [Google Ads Help: about call assets](https://support.google.com/google-ads/answer/2453991?hl=en) · [Google Ads Help: optimal performance from call assets](https://support.google.com/google-ads/answer/16619278?hl=en) · [Google Ads Help: about call reporting and available countries](https://support.google.com/google-ads/answer/2454052?hl=en) · [PPC Land: Google phases out call-only ads by February 2027](https://ppc.land/google-phases-out-call-only-ads-by-february-2027-in-push-toward-automation/)
