# A wee bit of Burns

Production: https://maxbye.co/japanese/haggis/. The former `/japanese/gettysburg/` entry redirects here, leaving all Gettysburg draft, completion and activity keys untouched.

Learn the opening three stanzas of Robert Burns’s *Address to a Haggis* (1786), from “Fair fa’ your honest, sonsie face” through “Warm-reekin, rich!”: about a minute when recited with pauses. The public-domain text follows the [Scottish Poetry Library](https://www.scottishpoetrylibrary.org.uk/poem/address-haggis/).

**My progress** keeps your saved writing-from-memory draft. **Finished piece** displays the complete excerpt without filling your draft or awarding words. Checking accepts correct prefixes and gives two-word hints on mistakes. Case, apostrophe style, punctuation and extra digits are ignored; Scots vocabulary is preserved. The checker counts 100 words (hyphenated compounds split into words).

Select **Log Scottish accent practice** or check remembered words to earn one smiling, tartan-bonnet haggis stamp per local date in Firebase under the `burns-activity-v1` practice record. Drafts and completions use the `burns-practice-v1` record in Firebase; daily checked words use its `burns-daily-words-v1` record. The bottom **I am max** link signs in; practice loads the account’s confirmed Firebase state before enabling editing. Each check credits only the increase in the attempt’s longest correct prefix. Rechecking, editing backwards and reloading do not recount words. Continuing tomorrow credits only newly checked words to tomorrow. Starting a new attempt allows another recitation to count.

The shared calendar at `/cal/` shows daily words beside the Scottish stamp in **Week** view. **Month** shows stamps alone. Gettysburg’s gold completion stamp is permanently dated 5 December 2026, as requested when it was finished.

Publish through `maxbye3/max-game`’s **Deploy game** workflow after pushing. Run `node --test tests/burns-activity.test.cjs tests/daily-success-counts.test.cjs tests/gettysburg.test.cjs` from the Japanese repository root.
