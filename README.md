# Bonk site

Website for Bonk, a game on Vortex. Live at https://bonk-site-eight.vercel.app

## Posting an update

Edit `content/changelog.md` on GitHub (the pencil icon works fine from your phone) and commit to main. The site picks it up within about a minute, and commits that only touch `content/` don't trigger a redeploy.

Newest update goes at the top:

```md
# The fair fights update
November 26, 2026
![What the image shows](img/fair-fights.webp)

An optional sentence or two about the update.

- Full charges can't one-shot fresh players anymore.
- Assists now go to whoever did the most damage.
```

The line under the title is the date. The image line is optional; upload the image into `content/img/` and point at it with `img/name.webp`. Lines starting with `-` are the changes. The homepage's "What's new" always shows the top update.
