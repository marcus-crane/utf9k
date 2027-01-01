---
date: 2027-01-02T02:37:00+13:00
description: Listen up everyone, we're going to choose the worst implementation possible
slug: postman-search
title: Postman's search feature is a privacy nightmare
---

For those unfamiliar with [Postman](https://postman.com), it started out as a pretty simple REST client for developers to craft HTTP requests.

You can do the same with something like `curl` but if you're not quite sure what you're trying to submit, it was quite straightforward to progressively build up a query by clicking around.[^reverse]

![A screenshot of the classic Postman interface. A visual editor shows fields for populating a request URL, method, headers and so on.](https://voyager.postman.com/illustration/rest-client/rest-client-send-and-save-postman.png)

Over time, all sorts of features[^deprecation] were added in like workspaces, teams and other enterprise garbage needed to justify a *checks notes* $5,600,000,000 valuation (as of August 2021).

These days, their homepage talks about "API engineering for your agents" which is uhh hmm, I guess you can ask an LLM to craft REST queries to share with other team members who are also locked into a multi-year enterprise contract? I dunno.

Anyway, did you know that they have a [universal search](https://www.postman.com/search) feature where you can look up content all across the platform? I'm sure you can see where this is going and it's pretty bad!

I first stumbled across the "Publishers" feature where you can search for accounts. At some point, it seems that someone got into growth hacking because many users have public "teams". They all follow the same naming convention which makes me think that most of these probably weren't made intentionally.

> [!NOTE]
> You can click or tap on the images below to enlarge them

![A search showing users with @anthropics.com email addresses](https://cdn.utf9k.net/blog/postman-search/anthropics-users.png)

![A search showing users with @kpmg.com email addresses](https://cdn.utf9k.net/blog/postman-search/kpmg-users.png)

![A search showing users with @slack-corps.com email addresses](https://cdn.utf9k.net/blog/postman-search/slack-corps-users.png)

The search itself isn't super precise. Quoting doesn't seem to work and the search options don't add much but it's still cheaper than LinkedIn Premium if you're looking for users to cold email.[^email]

So far, this isn't great but it gets much worse.

You'll see that there are other filters on the left and it doesn't take much to think up some queries for things that probably should not be public.

![A search showing Postman collections referencing the execute-api AWS lambda endpoint](https://cdn.utf9k.net/blog/postman-search/lambdas.png)

![A search showing Postman collections referencing the graph.microsoft.com endpoint](https://cdn.utf9k.net/blog/postman-search/graph.png)

To give you an idea of what a Postman collection looks like, here's an official "WhatsApp Business" collection published by Meta:

![A screenshot showing a Whatsapp Business Postman collection. A visual editor on the right shows fields for populating a request URL, method, headers and so on. The left shows a tree-style folder and file structure containing Postman requests.](https://cdn.utf9k.net/blog/postman-search/whatsapp-business.png)

Each request is a single HTTP request which can have headers and a request body attached while a collection contains multiple requests which may or may not be in folders.

The "proper" way to structure a request, as seen above, is to put your secrets into variables so they can be referenced safely but plenty of people don't do that.

I'm guilty of having done it myself since it's quite a lot of effort for minimal gain when it's all just running on your computer. Back then, I don't think it was even possible to share a collection. Worse still, the response bodies can be cached as well so it's possible to find requests where secrets have been returned.

It is worth noting that in my brief exploration, most collections did seem to be quite old and I don't imagine Postman has the same sizable userbase as it would have pre-AI.

That said, let's have a look at a few things floating around.

Here was what appeared to be a complete set of service account credentials for a prototype system deployed by the [Ministry for Primary Industries](https://www.mpi.govt.nz/) here in New Zealand.

![A SOAP request showing a redacted username and password field bound for mpi.govt.nz](https://cdn.utf9k.net/blog/postman-search/mpi-govt-redactions.png)

Speaking of service accounts, I found a couple of Okta service accounts floating around as well.

![A request showing a redacted username and password field bound for an okta.com domain](https://cdn.utf9k.net/blog/postman-search/okta-login.png)

Deloitte have had a rough time lately, suffering from at least two data breaches, and they probably won't be happy to know that a few of their employees are freely publishing collections detailing some of their internal systems as well. On the upside, they seemed to be for domains that aren't resolvable from the public web thankfully.

I did mull over how best to approach all this because on one hand, it feels like it deserves a security report but on the other hand, this is an intentionally engineered system that has been running for quite some time. If I could wave a magic wand, I'd probably just shut it all down and make search restricted to those within the same domain unless you jump through some hoops but what do I know.

Just to really drive home how bad this all seems, this is probably the worst thing I came across.

![A mostly redacted request mentioning an arthroscopy procedure, seemingly suggested for a patient](https://cdn.utf9k.net/blog/postman-search/medical.png)

This request appeared to contain a real medical record originating from Peru's Ministry of Health. It had PII for both a patient and doctor, as well as recommendations around procedures and medication.

Presumably the request was crafted by a developer working on Peru's medical portal in some capacity because that collection had a lot of other Postman requests bound for localhost.

Like I said, it's about as bad as you can imagine!

Anyway, for those who I can obviously identify, I'll be sending them a heads up[^headsup] but I figure writing this post is probably the highest leverage thing I can do in the meantime to let people know they might want to ask Postman to stop indexing their email addresses.

[^reverse]: Alternatively, you could see how much of a query you could remove before it broke. This was very handy back in the day when building your own custom API clients for personal projects. Most of the random headers were just for show and didn't need to be replicated on your end.

[^deprecation]: Back when I worked at [Xero](https://www.xero.com/nz/), I had a coworker who used the Postman Chrome app. [Chrome Apps](https://en.wikipedia.org/wiki/Google_Chrome_App) were sort of like a precursor to Electron. Postman [shut their Chrome app down](https://blog.postman.com/goodbye-postman-chrome-app/) eventually but the app still worked so whenever I would see Postman on his laptop, it would have this hideous yellow bar that took up about 1/10th of his laptop screen.

[^email]: This is a joke and you shouldn't do that!

[^headsup]: Err, later today because it's already 2am... I swore I was going to fix my holiday sleep schedule and here we are again...
