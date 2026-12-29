# Campaign measurement

## Define success before comparing posts

Pick the decision the results should inform and the primary outcome. Record the audience, channel, creative variant, destination, dates, observation window and effort. Separate the stages you can observe.

- **Exposure and attention.** Use platform impressions, views, clicks or retention to diagnose the opening and format. [X views](https://help.x.com/en/using-x/view-counts) can include repeat views. Compare similar placements, runtimes and time since publication. Avoid adding platform counts to estimate unique people.
- **Game interest and sales.** Use wishlist additions, actual demo players or purchases according to the goal. Check the promoted build matches the offer. A wishlist and a demo play can overlap without telling you which happened first. [Steam Next Fest survey](https://howtomarketagame.com/2024/06/24/do-demos-help-earn-wishlists-steam-next-fest-june-2024/)
- **Software adoption.** Separate signups from a first useful result, return use and payment. Define the result in product terms, such as a team completing its first successful import within seven days. Count each eligible team once and give all cohorts the same time to qualify. [PostHog's account of Hacker News traffic](https://posthog.com/founders/dev-marketing-for-startups) illustrates why visits alone are a poor proxy for adoption.

## Preserve attribution

Use existing reporting conventions. For supported external links, keep a stable source, medium and campaign, and distinguish variants with `utm_content`. For example, `utm_source=youtube&utm_medium=organic_video&utm_campaign=demo_launch&utm_content=cover_maneuver`. Use URL-aware editing, preserve unrelated parameters and fragments, exclude personal data and verify the final destination through any redirects. A shared profile link may identify a channel but leave the individual post unknown. [Campaign parameters](https://support.google.com/analytics/answer/10917952?hl=en)

For [Steam UTM Analytics](https://partner.steamgames.com/doc/marketing/utm_analytics), check the app ID. Divide attributed wishlist additions or purchases by **Tracked Visits** for that variant. Report total and tracked visits separately to expose tracking gaps. Eligible actions occur within 72 hours and results finalize four days after the visit. A base-game link won't count a standalone demo download as a conversion. Missing low-volume rows may be suppressed. For wider store performance, use the Steam store page workflow.

For software, confirm the campaign can be followed from landing to the chosen event in existing reports. Check whether attribution means first touch, last touch or self-report. Keep those views separate. If only aggregate totals exist, report coincident movement and what measurement is missing. Never allocate unattributed sales in proportion to views.

## Decide what to change

Show counts and denominators, including missing data. For example, 8 activations from 40 signups and 12 from 120 give different answers to “which converted better?” and “which delivered more activations?” If the goal is efficiency, compare outcomes per production hour or cost when available. Leave rates undefined for zero denominators.

Check for confounding events such as a discount, festival, large repost or onboarding change. Test whether one exceptional post drives the conclusion. With thin evidence, describe uncertainty and propose a repeat. A before-and-after difference alone cannot establish incremental impact.

- If people click and immediately leave, compare the opening with the promise.
- If viewers stay but few arrive, inspect audience fit and try the link on the viewing device.
- If relevant visitors arrive but stall, inspect the offer and first-use experience before producing more posts.

For the next test, keep the topic and change the format, or keep the format and change the angle. Name what stays fixed, the observation window and what result would justify repeating or retiring the idea. Prefer a concurrent randomized comparison when available. Check what the test actually rewards. [YouTube's title and thumbnail test](https://support.google.com/youtube/answer/13861714?hl=en) optimizes watch time.
