# The weekly AI News Radar

The radar's scoring runs on your own Claude, as a scheduled task in the Claude desktop
app on this Mac. No API key is involved. When it finishes, the digest goes to you on
Telegram through a bot of its own (not the one that sends lead notifications).

## The scheduled task

- Name: AI News Radar
- Schedule: every Monday at 6:43 AM (cron `43 6 * * 1`, local time)
- Folder: /Users/devize/Documents/Devize/DevizeWeb
- Where: Claude app, Scheduled

It runs while the Claude app is open and the Mac is awake. If the Mac is asleep or the
app is closed on Monday morning, it runs the next time the app opens (a run more than
7 days late is skipped). To run it now, open it under Scheduled and press Run now.

## The Telegram bot for the digest (one-time setup)

1. In Telegram, open @BotFather, send /newbot, and give it a name (for example
   Devize Radar). BotFather replies with the bot's token.
2. In this folder, open the file `.env.local` (create it if it isn't there) and add:
   `RADAR_TELEGRAM_BOT_TOKEN=<the token>`
   The file never goes to GitHub (.gitignore covers it). Don't paste the token into a
   chat with Claude.
3. In Telegram, open your new bot and send it any message, such as hi.
4. In Terminal, in this folder, run `npm run radar:telegram`. It finds your chat, saves
   it to `.env.local` as `RADAR_TELEGRAM_CHAT_ID`, and asks you to run it once more,
   which sends you the latest digest.

From then on every Monday run sends the digest by itself. `npm run radar:telegram`
sends the latest one again whenever you want.

## The feed snapshot (runs on its own, twice a day)

Some feeds only hold a day or two of items: AlphaSignal keeps its latest 50 (about two
days), Small Business Trends keeps 10 (about half a day), The Verge and TechCrunch a few
days. So a launchd job on this Mac saves every feed's current items at 7am and 7pm to
`radar/snapshots/feeds.json`, and Monday's `npm run radar:collect` reads the whole week
from those saved copies plus the live feeds. Items older than about nine days are pruned
on every save. The snapshot only fetches the feeds: no Claude, no tokens, nothing sent.

Stories from the snapshot are ranked like any other, and the ones that don't make the
cut are dropped in the normal run. The feed health table on /admin/radar shows how many
of each feed's stories came from snapshots. If the Mac is asleep at 7am or 7pm, the job
runs once when it wakes. If a feed still comes up short, the digest notes say so.

- Job file: `~/Library/LaunchAgents/ai.devize.radar-snapshot.plist`
- Log: `~/Library/Logs/devize-radar-snapshot.log` (one line per run)
- Run it by hand: `npm run radar:snapshot`
- Run the job now: `launchctl kickstart gui/$(id -u)/ai.devize.radar-snapshot`
- Turn it off: `launchctl bootout gui/$(id -u)/ai.devize.radar-snapshot`
- Turn it back on: `launchctl bootstrap gui/$(id -u) ~/Library/LaunchAgents/ai.devize.radar-snapshot.plist`

## Prompt

```
You are running the weekly AI News Radar for Devize (Blake McGuire's company). It finds this week's AI news that small and mid-sized businesses can act on, saves a digest, and sends it to Blake on Telegram.

Work only in the folder /Users/devize/Documents/Devize/DevizeWeb.

Steps:

1. Run: npm run radar:collect -- --scheduled
   It reads the news feeds and prints two paths: a "Read" file (radar/work/<date>.to-score.json) and a "Write" file (radar/work/<date>.scores.json). If the command fails, stop and report its error message in plain words.

2. Read the "Read" file. It contains "instructions", "writeScoresTo", "example" and "stories". Follow the instructions exactly: for every story give an actionable score from 0 to 10, a 2 to 3 sentence factual summary, and a short story key. Base each summary only on that story's title and excerpt. Do not browse the web or open the story links. Return every story id exactly once, copied exactly.

3. Write the result as JSON to the path in "writeScoresTo", in the shape of "example", with "model" set to your model id. Write nothing else in that file.

4. Run: npm run radar:finish
   It saves the digest to radar/digests/<date>.md, sends it to Blake on Telegram, and prints it along with a line that starts with "Telegram:".

5. Reply with a short line saying how many stories made the digest, the "Telegram:" line, the digest exactly as printed, then any "Notes" lines it printed (for example feeds that failed). Plain text, no emojis.

Rules: change no files other than the scores file. Do not commit, push, publish or deploy anything. Do not edit the radar settings (radar/sources.yaml, radar/mission.yaml), .env.local, or the site's code. Do not send any other messages. If anything looks wrong, say so in the reply instead of fixing it.
```
