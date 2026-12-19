# Instagram feed: setup (about 10 minutes, once)

The start page shows your latest 6 Instagram posts. A free service called Behold keeps the connection to Instagram and hands the posts to the website. Until it is connected, the section shows sample photos.

You need: the login for @modehaus_bauer, and the account must be a **Business** or **Creator** account (Instagram app → Settings → Account type and tools). Personal accounts don't work.

1. Go to **behold.so** and create a free account (Sign up). The free plan is enough.
2. In the Behold dashboard, add a source: choose **Instagram**, log in as **@modehaus_bauer** and allow access.
3. Create a new feed and choose **JSON** as the feed type. Pick @modehaus_bauer as its source.
4. In the feed's settings, leave **Domain whitelist** empty (the website reads the feed while it is being built, not from the visitor's browser).
5. Copy the **feed URL**. It looks like `https://feeds.behold.so/AbC123xyz`.
6. Send that URL to Claude. (Or paste it yourself into `src/data/site.ts` at `instagram.feedUrl`.)

That's it. You never need to renew anything: Behold keeps the Instagram connection alive. If Instagram ever asks you to log in again, Behold will email you.

How often it updates: Behold's free plan refreshes the feed once a day, and the website rebuilds itself every morning, so new posts show up within about a day.
