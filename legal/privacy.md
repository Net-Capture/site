**Last Updated:** January 1, 2027

## What this policy covers

This policy covers the Napture browser and napture.xyz. Napture Sync and the Napture Extension Shop have their own policies:

- [Napture Sync Privacy Policy](https://sync.napture.xyz/privacy)
- [Napture Extension Shop Privacy Policy](https://shop.napture.xyz/privacy)

Napture is built to remove the data collection that comes with Chromium. We do not collect data from you in the Napture browser. On the Napture website, we do not collect visitor data ourselves. Some outside services receive data when they provide a feature. See **Who processes data** below.

We cannot guarantee that the browser never sends data to Google or other third parties. We work to keep that to a minimum. For more detail, see the [Chromium privacy documentation](https://www.chromium.org/Home/chromium-privacy/).

## What stays on your device

The data that makes Napture yours stays in a local database on your device and nowhere else:

- Browsing history and visited URLs
- Bookmarks and folders
- Open tabs, hibernation state, and saved sessions
- Containers, site settings, and permissions
- Appearance, search, and behavior preferences

When you clear this data in Settings, Napture deletes it from your device. We keep no copy.

Napture does not encrypt these files itself. History, sessions, settings, and bookmarks are stored in `history.db`. The download list is in `downloads.json`, and downloaded files are in your downloads folder. Your user account and its file permissions protect them. Chromium writes cookies. It uses the system store (DPAPI, Keychain, or libsecret) when one is available. When no system store is available, it uses a built-in key. See [What Napture stores on disk](https://github.com/Net-Capture/browser/blob/main/docs/DISK_DATA.md) for the full list.

## Data we collect

**Browser:** none. We do not receive data from the browser.

**Website:** none ourselves. We do not run accounts, comment boxes or our own analytics on napture.xyz.

**When the browser uses the network:** Napture connects to outside services for some features. Those services receive the data they need to provide the feature:

- **Update checks.** The updater asks the public GitHub Releases API if a newer version exists. GitHub sees this request like any other web request, including your IP address and user agent. The request contains no identifier about you or your browsing. For portable or package-manager builds, you can update by hand instead.
- **Sync, only when you turn it on.** Napture encrypts bookmarks, history, settings, and containers on your device before upload. Cookies and sign-in sessions stay on your computer. The sync server stores only encrypted data that it cannot read. To let you manage paired devices, it keeps a small set of details: device name, platform, connection times, and a device identifier. See the [Napture Sync Privacy Policy](https://sync.napture.xyz/privacy) for the full details.
- **Search suggestions, only when you turn them on.** What you type in the address bar goes to the search engine you chose so it can return suggestions. Napture matches history and bookmark suggestions locally, and they never leave your device.
- **Favicons.** Napture loads tab icons from the site itself. If a site has no icon, Napture uses Google's public favicon service, which shares the requested domain and your IP address with Google.
- **Sites you visit.** Every website you open sees your IP address and the data your browser sends, as it would in any other browser.

Depending on your platform and build, Chromium's component updater may also download parts from Google, such as the Widevine DRM module. That traffic comes from Chromium, not from Napture.

## What we do not collect

- **No usage data.** We do not use usage pings, install counters, session timers, or feature reports.
- **No crash reporting.** If something breaks, the details stay in your local logs. Nothing is uploaded to us.
- **No accounts, email, or profiling.** Napture never asks who you are. We do not build a picture of what you browse.
- **Nothing to sell.** No tracking company or data broker is attached to the browser. We do not sell data or share it with data brokers. The website does show ads through Google AdSense (see **Who processes data**).

## Who processes data

Cloudflare protects Napture services from distributed denial-of-service (DDoS) attacks and routes their traffic. Cloudflare sees standard connection data such as your IP address, the requested URL, request and response headers, browser details and timestamps. It uses that data to route requests, block abusive traffic and protect the domain from DDoS attacks. Cloudflare handles that data under the [Cloudflare Privacy Policy](https://www.cloudflare.com/privacypolicy/). We do not use Cloudflare to track you or build a profile of your browsing.

napture.xyz is a static website hosted on GitHub Pages. We do not measure visitors ourselves. We do not provide accounts, comment boxes, or our own advertising pixels. The site reads versions, downloads, and release notes directly from the public GitHub API, so GitHub sees those requests. GitHub may keep standard access logs for security. See the [GitHub Privacy Statement](https://docs.github.com/site-policy/privacy-policies/github-privacy-statement).

We show ads on napture.xyz through Google AdSense. Google and its partners may use cookies or similar identifiers to serve and measure ads. These ads may be personalized based on your visits to this and other sites. We do not receive or store any of that data ourselves. You can review the data Google uses and manage ad personalization in [Google's Ads Settings](https://adssettings.google.com/) and read [How Google uses information from sites that use its services](https://policies.google.com/technologies/partner-sites). You can also block advertising cookies in your browser or with an ad blocker.

Napture loads the AdSense script only after you select **Accept ads** in the cookie notice. Before then, the page makes no request to Google. If you reject ads, the site keeps them off. You can change your choice at any time with the **Cookie settings** link in the footer. Napture stores that choice in your browser's local storage, not on our servers.

Other providers handle data under their own policies. GitHub hosts the website and releases. Google AdSense provides the ads on napture.xyz. Our sync server handles sync only when you turn it on. The search engine you choose handles search suggestions. Google's favicon service handles missing tab icons. Chromium's component updater may contact Google. Each provider receives only the data it needs for its part of the service, as described above.

## How long we keep data

We keep no data from the browser or from visitors to napture.xyz ourselves.

Data on your device stays until you clear it in Settings or delete the files. Your ad choice stays in your browser's local storage until you change it or clear site data. GitHub, Cloudflare, Google, your search engine and site operators keep their own logs under their own policies.

## Your choices

- **Clear local data.** Use Settings to delete history, bookmarks, sessions, site settings and preferences. We keep no copy.
- **Keep sync off or unlink.** Sync is off until you turn it on. You can stop syncing and delete the server copy with Unlink in Settings. See the [Napture Sync Privacy Policy](https://sync.napture.xyz/privacy).
- **Turn off search suggestions.** If you turn suggestions off, address bar text is not sent to your search engine for suggestions.
- **Control ads.** Select **Accept ads** or reject them in the cookie notice. Use **Cookie settings** in the footer to change your choice. You can also use Google's Ads Settings, block advertising cookies or use an ad blocker.
- **Update by hand.** Portable and package-manager builds can update without the GitHub update check.

## Changes

When this policy changes, we update the date at the top. We will not quietly widen what we collect.

## Contact

If you have questions, corrections, or concerns, email [nebuff@proton.me](mailto:nebuff@proton.me).
