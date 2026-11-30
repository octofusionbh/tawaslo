# Tawaslo Platform Watch, 30 November 2026

## Bottom line

Three things need action, two of them carried over from 12 October and still open.

1. Graph API v21.0 is removed on 21 January 2027, and the code is in worse shape than that: 20 calls still sit on v19.0, which Meta removed on 21 May 2026, plus 8 calls on v21.0. This was recommendation one on 12 October and was not done. It now has a hard date 52 days away.
2. The LinkedIn version header still defaults to 202401. Every monthly version up to 202511 has now sunset, so LinkedIn publishing is either failing already or living entirely on the LINKEDIN_API_VERSION environment variable.
3. YouTube stopped defaulting hasPaidProductPlacement to false on 16 November. Every upload we make omits the field, so this affects all video publishing and is a ten minute fix.

Everything else is either informational or an ads side item. Instagram, Threads, TikTok, Google Business Profile, Pinterest and Snapchat had nothing material for organic publishing in the window.

## 1. What changed, by platform

**Meta, Graph API core**
* Graph API and Marketing API v27.0 shipped on 4 November 2026. Source: https://developers.facebook.com/docs/marketing-api/changelog
* Graph API v21.0 is removed on 21 January 2027; v22.0 follows on 20 May 2027. Source: https://developers.facebook.com/docs/graph-api/changelog
* Six legacy Graph features are closed to new apps on every version from 4 November and become unsupported in v28.0: ids, date_format, method, .as(), callback, asyncbatch. This is not versioned, so pinning a version does not protect us. Source: https://www.socialmediatoday.com/news/meta-adds-new-capabilities-to-graph-and-marketing-api/873951/
* total_video_consumption_rate stopped returning data on all versions in early November, with no replacement. Source: https://www.relevantaudience.com/meta/meta-marketing-api-v27-product-showcase-device-expansion-defaults/
* is_ai_generated became editable on existing Page posts in v27.0, so the AI label can be added or cleared after publishing. Source: as above.

**Instagram**
* Nothing in the window. The official changelog's last entry is 5 October 2026. Source: https://developers.facebook.com/documentation/instagram-platform/changelog/
* Still unhandled from 28 September: a publish can succeed while silently dropping the caption or the user tags, reported in a new config_issue field on media_publish (CAPTION_NOT_ATTACHED, USER_TAGGING_FAILURE). Publish errors now also distinguish caption too long, too many hashtags and too many user tags. Source: as above.
* Current documented caps are unchanged: caption 2,200 characters, 30 hashtags, 20 at mentions, 10 carousel children, 3 collaborators, alt text 1,000 characters, 400 containers and 100 published posts per 24 hours. Source: https://developers.facebook.com/documentation/instagram-platform/instagram-graph-api/reference/ig-user/media
* The hashtag cap of 5 is not a Meta rule. No help centre page, newsroom post or developer doc states it. The only primary source is a Mosseri remark in December 2025 about quality over quantity, repeated by about a dozen marketing blogs as an official limit. Source: https://help.instagram.com/351460621611097
* Unverified and not to be acted on: a third party changelog aggregator reports a Meta entry dated 18 November capping top_media at 200 results from 16 February 2027. It is not on Meta's own changelog.

**Threads**
* Nothing. Last changelog entry is 18 August 2026, no pending deprecations. Source: https://developers.facebook.com/docs/threads/changelog

**WhatsApp Cloud API**
* Busiest surface of the month. In window: OTP copy code buttons restored for text authentication on 3 November; username and BSUID fields documented across the messages webhook on 4 November; eligible numbers in some countries auto enrolled into business initiated calling on 6 November; Solution Partners renamed Technology Partners with new quality limits on 10 November; a new call_permission_mode setting to opt in or out of that calling on 12 November; more specific Embedded Signup error codes on 16 November. Source: https://developers.facebook.com/documentation/business-messaging/whatsapp/changelog
* Deadline 31 December 2026: paid_messaging_account_id must move to messaging_account_id. Source: as above.
* conversation_analytics became unavailable on 1 November 2026. Embedded Signup v2 stopped being served separately on 16 November.
* Next possible pricing change is 1 January 2027. Bahrain sits in the Rest of Middle East bucket, where marketing rates rose on 1 October. Source: https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing

**TikTok**
* Nothing. The changelog has no entry after 25 August 2026 and the Content Posting API pages were last touched in early August. Source: https://developers.tiktok.com/docs/en/changelog
* Caveat: the Marketing API What's New page would not render to the research tools, so Ads API changes in the window are unverified.

**LinkedIn**
* Version 202511 sunset on 16 November, inside the window. 202601 sunsets 15 January 2027 and 202602 on 15 February 2027. Current version is 202611. Source: https://learn.microsoft.com/en-us/linkedin/marketing/integrations/migrations?view=li-lms-2026-11
* 202512 is missing from the sunset table entirely, so treat it as unsafe to pin.
* No Community Management or Posts API changes in 202609, 202610 or 202611. Media upload, scheduling, rate limits and app review are all untouched. Source: https://learn.microsoft.com/en-us/linkedin/marketing/integrations/recent-changes?view=li-lms-2026-11
* New Boost API lets an organic Page post be pushed into paid amplification, added in 202610 and already restructured in 202611. Ads only.
* From 15 December, EU targeted campaigns created without politicalIntent are rejected. Ads only.

**X**
* From 22 November, objects returned through expansions are billed at the same pay per use rates as direct lookups, so a read with expansions now costs more than it did. Announced officially, but the public pricing page does not yet reflect it. Source: https://docs.x.com/changelog
* From 19 November the Activity API fires on deeper thread replies and on reposts of mentions, which silently raises billed event volume for anyone using it.
* New trends endpoints on 17, 18 and 19 November, including GET /2/trends/locations replacing the v1.1 endpoint.
* From 1 January 2027, /2/users/:id/sources and /2/users/:id/broadcasts are removed. Livestream only, so it does not touch us.
* Pricing reminder, unchanged: creating a post is $0.015, creating a post that contains a URL is $0.200. Source: https://docs.x.com/x-api/getting-started/pricing

**YouTube**
* 16 November: hasPaidProductPlacement no longer defaults to false. It has to be set explicitly on videos.insert and videos.update. Source: https://developers.google.com/youtube/v3/revision_history
* 16 November: public view counts now include television co viewers, so viewCount and concurrentViewers both shift and year on year comparisons in any dashboard break.
* 16 November: a new posts resource for community posts, in pilot and limited to allowlisted projects, general availability planned for 2027.
* 2 November: uploads from unverified API projects are no longer forced to private, and with no privacyStatus supplied the default is now public.
* 3 November: custom thumbnails are now supported for Shorts, with a new shortsAspectRatio field.

**Google Business Profile**
* Nothing in the window. Last release note is 2 November and the Performance API change log stops at 14 October. No sunsets scheduled for the next two quarters. Source: https://developers.google.com/my-business/content/latest-updates
* 2 November, just outside: locations.getExtended and locations.attributes.getExtended now return per field edit stage, source and policy violation rejection reasons, which is the tool for diagnosing silently rejected listing edits.
* 5 November bulletin, trade press only: halal and kosher menu tags and a dashboard toggle to switch off individual delivery providers. No API surface announced, so the API still only has gluten free and dairy free from 9 October. Source: https://www.relevantaudience.com/seo/google-maps-message-button-business-profile-bulletin-november-2026/

**Google Ads**
* 11 November: v26.2, minor. New overlay text on videos asset automation, which new v26 ads default to opted in. Source: https://developers.google.com/google-ads/api/docs/release-notes
* 9 November: Demand Gen display targeting moves from campaign level to ad group level in the week of 1 December. Setting target_content_network to false now returns an error, and the backfill pauses display only ad groups. Source: https://developers.google.com/ads/blog/posts/2026/11/display-targeting-changes-in-demand-gen
* From 4 December, Performance Max image extraction defaults to opted in for new campaigns even where dynamic image extensions are off at account level. Opting out means sending the whole assetAutomationSettings array. Source: https://developers.google.com/ads/blog/posts/2026/10/upcoming-changes-to-image-extraction-in
* Multi party approval behaviour changes in the week of 7 December. v23 sunsets in February 2027, and call only ads stop serving in February 2027.
* 10 November: the developer blog moved to developers.google.com/ads/blog and the old feed is dead, so any change monitoring pointed at it is now blind.

**Pinterest, Snapchat, other networks**
* Pinterest: nothing for organic pins or scheduling, and there is still no public scheduling endpoint. API spec v5.30.0 on 18 November made media_type read only. Ads campaigns must migrate to the simplified objectives by 1 February 2027. Source: https://developers.pinterest.com/docs/changelog/changelog/
* Snapchat: nothing dated in the window. Four new Public Profile API capabilities are listed with no dates, including attaching a link to a Spotlight post. Source: https://developers.snap.com/marketing-api/Public-Profile-API/Announcements
* Reddit is closing its public Data API. RSS feeds stopped on 13 November, unregistered apps start losing access on 12 January 2027 and public access ends in March 2027. Only relevant if Reddit was on the roadmap. Source: https://techcrunch.com/2026/09/30/reddit-is-killing-rss-feeds-ending-public-api-access-because-of-ai-bots/
* Mastodon 5.0 on 26 November bumps the API to version 12. Telegram Bot API 10.4 and 10.5 landed on 9 and 22 November. Bluesky had nothing.

**Compliance and content rules**
* EU AI Act Article 50 has applied since 2 August 2026. The four month transitional period for machine readable marking ends on 2 December 2026, two days away, but that period covers providers of generative AI systems, not deployers. Deployer duties, which is what we are when we publish AI content for a client, already apply with no transition. Source: https://eur-lex.europa.eu/eli/reg/2026/1744/oj/eng
* Bahrain: no change to the PDPL. On 20 October the data protection authority publicly warned businesses to obtain clear and specific consent before using personal data for marketing. Enforcement posture, not a new rule. Source: https://www.newsofbahrain.com/en/article/businesses-warned-over-unwanted-marketing-messages
* Saudi Arabia is the live regional item. SDAIA consulted on deleting the prior interaction exception in Article 28(1), which would make consent mandatory for every promotional message. Consultation closed 5 November; if adopted it takes effect 60 days after publication, plausibly inside the next quarter. Source: https://www.reedsmith.com/our-insights/blogs/viewpoints/102o5at/sdaia-consults-on-extensive-amendments-to-the-saudi-pdpl-implementing-regulation/
* Music: no platform rule changed, but a copyright suit filed on 24 November over music used in seven promotional videos on TikTok and Instagram is a clean illustration of the exposure. Platform music licences cover personal use; business accounts are limited to commercially cleared libraries, and a vendor indemnity is not a licence. Source: https://ppc.land/disney-faces-copyright-suit-over-music-in-7-espn-hulu-and-creator-videos/

## 2. What this means for Tawaslo

* **Graph version, critical.** 20 calls are on v19.0, removed six months ago: api/meta-oauth.js has 7, api/meta-publish.js 9, api/instagram-analytics.js 2, api/instagram-inbox.js 1, api/meta-ads.js 1. Another 8 are on v21.0, which goes on 21 January: api/meta-publish.js 3, plus one each in api/cron.js, api/generate-caption.js, api/instagram-analytics.js, api/instagram-inbox.js and api/instagram-oauth.js. Facebook and Instagram connect, publish, analytics, inbox, ads and the WhatsApp Concierge send all run through these paths. There is no shared constant, so every literal has to be found.
* **LinkedIn publishing, probably broken.** api/linkedin-oauth.js line 188 and api/meta-publish.js line 187 both read `process.env.LINKEDIN_API_VERSION || '202401'`. If that variable is unset in production, the fallback is a version that sunset long ago.
* **YouTube uploads.** api/meta-publish.js line 334 builds the status object with privacyStatus and selfDeclaredMadeForKids but not hasPaidProductPlacement, which stopped defaulting on 16 November. Setting privacyStatus explicitly does protect us from the 2 November default flip, so that part is fine.
* **Instagram silent failures.** There is no config_issue handling anywhere in the code. A post can go live without its caption and the app will report success, which is the single worst failure mode for a scheduler.
* **Hashtag cap of 5.** It is hard coded into the caption prompts at api/generate-caption.js lines 401, 497 and 625, on the strength of a claim that has no Meta source. Meanwhile api/trends.js line 315 tells clients to use 8 to 12 tags, so the product contradicts itself inside one screen.
* **X cost.** api/meta-publish.js line 302 posts to /2/tweets. Any scheduled post carrying a link costs $0.200 instead of $0.015, which is thirteen times the price, and from 22 November any read we do with expansions is billed too.
* **Meta ads.** api/meta-ads.js line 52 creates ad creatives. On v27 Meta may switch product showcase on by itself, and device expansion defaults on for new sales ad sets, so the version bump needs the opt outs written at the same time.
* **AI disclosure.** AI Studio generates captions and images and nothing sets is_ai_generated on the container. For any client publishing into the EU, the deployer labelling duty already applies.
* **Nothing to do:** no WhatsApp code references paid_messaging_account_id or conversation_analytics, so neither deadline touches us. Google Ads, Pinterest, Snapchat, Reddit and Threads need no change. TikTok publishing in api/meta-publish.js is unaffected.

## 3. Recommendations

1. **Centralise the Graph version and move to v27.0.** Add one exported constant, for example `GRAPH = 'v27.0'`, and replace all 28 literals across api/meta-oauth.js, meta-publish.js, meta-ads.js, instagram-analytics.js, instagram-inbox.js, instagram-oauth.js, cron.js and generate-caption.js. Then smoke test connect, publish on all six platforms, analytics, inbox and one Concierge send. Effort: 2 hours plus testing. Do this first; it is the third week it has been top of the list.
2. **While on that bump, add the two v27 opt outs in api/meta-ads.js.** On the adcreatives call at line 52 send `degrees_of_freedom_spec.creative_features_spec.product_extensions.enroll_status = 'OPT_OUT'`, and on any ad set create send `targeting.targeting_automation.individual_setting.device = 0`. Without these Meta may add catalog products and extra device placements to client ads by itself. Effort: 30 minutes.
3. **Fix the LinkedIn version.** Change the fallback at api/linkedin-oauth.js line 188 and api/meta-publish.js line 187 from '202401' to '202611', and confirm LINKEDIN_API_VERSION in the Vercel environment. Effort: 15 minutes plus one test post. Then set a reminder to bump it quarterly, because 202601 and 202602 expire on 15 January and 15 February.
4. **Set hasPaidProductPlacement on YouTube uploads.** api/meta-publish.js line 334, inside the status object: add `hasPaidProductPlacement: false`, or wire it to a composer toggle for clients who do paid placements. Effort: 10 minutes.
5. **Handle config_issue on Instagram publish.** After the media_publish call in api/meta-publish.js, read config_issue from the response and, when present, mark the post in the calendar as published with a warning rather than clean success, naming the cause: caption not attached or user tagging failed. Effort: 2 hours including the badge in the calendar view.
6. **Make the hashtag count a setting, not a belief.** Pull the cap into one constant used by api/generate-caption.js lines 401, 497 and 625, default it to 5 as a deliberate product opinion, and let the user raise it to 30, which is still what the API documents. Fix the contradictory advice at api/trends.js line 315 to match. Add the composer warning for manual captions that was recommended on 12 October and not built. Effort: 1 hour.
7. **Price X link posts honestly.** Audit api/meta-publish.js line 302 and any X reads for expansions usage, then either show the per post cost in the UI or default link heavy posts to a different network. Effort: 1 hour to audit, half a day if we add cost display.
8. **Add an AI assisted toggle to the composer** that sets is_ai_generated on the Instagram container, carousel parent only, and records the choice. Needed for EU clients and now editable after publishing on Facebook Pages too. Effort: half a day.
9. **Optional, carried over:** add gluten free and dairy free to the Google Business menu sync, available in the API since 9 October. Halal and kosher are dashboard only for now. Effort: 1 hour.
10. **Optional:** if Insights compares YouTube view counts over time, add a note that counts include television co viewers from 16 November, so the series has a step in it. Effort: 15 minutes.

## Dates to watch

* 2 December 2026: EU AI Act machine readable marking transition ends for gen AI providers; deployer duties already live.
* 4 December 2026: Performance Max image extraction defaults on.
* 7 December 2026: Google Ads multi party approval change.
* 15 December 2026: LinkedIn rejects EU campaigns without a political declaration.
* 31 December 2026: WhatsApp messaging_account_id migration deadline.
* 1 January 2027: WhatsApp quarterly pricing window; X livestream endpoints removed.
* 15 January 2027: LinkedIn 202601 sunset.
* 21 January 2027: Graph API v21.0 removed. Hard deadline for recommendation 1.
* 1 February 2027: Pinterest ads objective migration.
* 15 February 2027: LinkedIn 202602 sunset.
* February 2027: Google Ads v23 sunset; call only ads stop serving.

## Research notes

Verified on official pages: all LinkedIn, X, YouTube, Google Business Profile, Google Ads, Pinterest, Snapchat, Mastodon, Telegram, WhatsApp and EU AI Act items, and the conclusion that Instagram, Threads and TikTok had nothing in the window. Trade press only: the v27.0 contents, because every attempt to fetch Meta's own v27 changelog returned an error, although three independent reports agree on the field names; the Google Business bulletin; the Bahrain and Saudi regulatory items; the music suit. Not verified at all: TikTok Marketing API changes, because the page would not render. Explicitly rejected: the Instagram five hashtag rule and the claim of a 200 result cap on top_media.
