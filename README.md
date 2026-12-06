# Trackinghaus alpha

A weekly reading report for independent writers.

Trackinghaus gives you one useful observation about how your writing was read, with the numbers available when you want them. It is meant to be checked once a week, without keeping a live dashboard open.

**[See a weekly reading](https://trackinghaus-alpha.vercel.app/)** · **[See the page-by-page view](https://trackinghaus-alpha.vercel.app/?view=pieces)**

## What the report tells you

The weekly reading compares the latest seven days with the seven before them. When something clear stands out, it offers a short observation and the counts behind it. On a quiet week, it simply gives the totals.

The chart shows daily reads. **Reading by piece** shows the change for individual pages with reads in the current period. You can also receive the weekly reading by email on Mondays.

A "read" means a page load that the tracker accepts and counts. It does not establish that someone read the whole piece or tell you how much attention they gave it. Repeat loads of the same page in the same browser session and day are skipped when the browser can remember that session.

## Privacy

Trackinghaus keeps daily totals for pages and broad source categories, such as search or social links. It also counts a browser's locally determined returning status, without assigning a visitor ID.

It does not keep IP addresses, individual reading histories, full referring addresses or extra information added to a page's address. It respects the browser's Global Privacy Control and Do Not Track settings. **No external source recorded** includes visits for which the browser supplied no outside source, including clicks within the publication.

No individual visitors are identified. Trackinghaus alpha stores only aggregate counters.

## Use it for your publication

Each installation tracks one publication. Its weekly report is public, so you can share it from your blog.

You run your own copy using Vercel to host it and a Neon database to store the totals. Email is optional and uses Resend. These are separate services that you configure for your publication; this repository is not a hosted analytics account.

The [setup and technical reference](TECHNICAL.md) walks through those services, the small tracking script added to your website and the checks to run before relying on the results. There is also a local demonstration that needs no database or email account.

## About this version

This is an alpha: an early version that can change. The written observations follow fixed rules; the service does not need an AI model to generate them.

The code is available under the [MIT License](LICENSE).
