# Liwa Last Sweep

**Tatweer Hackathon Edition 2 · Track 1 Environment · Tal Moreeb, Liwa, Al Dhafra, UAE**

Clip a reusable tag to the rubbish bag roll. When a group packs up, the person who takes a bag sees where to look for loose litter and what to do with the whole bag. The printed reminder works with the phone packed away. Its QR code opens a three-step guide.

[Watch the demo and see the evidence](https://yusuf-karanib.github.io/liwa-last-sweep/evidence.html) · [Play the MP4](demo.mp4) · [Try the guide](https://yusuf-karanib.github.io/liwa-last-sweep/)

[Print six tags and a tally](field-kit.pdf) · [Count litter](https://yusuf-karanib.github.io/liwa-last-sweep/count.html) · [Print the test sheets](pack-up-test.pdf)

## What I want to protect

I want to keep discarded bags and loose plastic off the desert ground where animals can eat them. [UAE researchers found bags and rope in fatal blockages in camels](https://www.sciencedirect.com/science/article/pii/S0140196320302731). [A separate study in Al Ain documented plastic bottle tops on land](https://www.mdpi.com/2071-1050/18/12/6074). The studies give a reason to check for these items. Their frequency at Tal Moreeb is unknown.

The [festival visitor guide](https://liwainternationalfestival.ae/en/plan-your-visit) already asks campers to avoid litter. [Tadweer provides waste collection and outreach](https://www.wam.ae/en/article/c3ojsv8-tadweer-group-joins-liwa-festival-national-unity). My independent project targets the moment when lifting a chair exposes a wrapper, pulling a peg reveals a tie or wind carries a bag to the pitch edge.

## How to use it

Open the guide when the chairs come up. Choose **Area checked** after looking, or **Couldn’t check** to leave an area open. Review the three results before leaving. Use **Back** to correct an answer or tap an area on the summary to revisit it. **Reset** starts over.

Tie the bag shut. Use a designated bin or take it home. Take the tag home for reuse. Load the page while connected and it keeps working in the open tab if signal drops.

## Evidence

| Evidence | What it supports |
| --- | --- |
| Tried by two people | Two relatives outside the project each tried the guide. One thought the simple checklist could help in other settings. The other saw value for people who forget things. These are paraphrases of feedback on the original guide. |
| Verified in the browser | All eight checked/skipped combinations produced the expected totals. A skipped spot can be revisited. A checkmark records the camper’s choice. |
| Simulated | The demo uses an AI campsite illustration and example counts. A separate software check saved zero and one item in the same group and confirmed a mean of 0.5 and two exported rows. |
| Still to measure | Whether people read a physical tag, which items remain on empty pitches and whether the guide or tag reduces what people leave behind. |

### Would a prompt change behaviour?

[A study at six Norwegian campsites](https://www.sciencedirect.com/science/article/pii/S2213078025000763) recorded 59% less litter during periods with signs than during a control period. In [a Maryland campsite study](https://www.usgs.gov/publications/leave-no-trace-communication-effectiveness-based-assessments-resource-conditions), direct conversation helped with litter while printed information alone did not. I cannot transfer either result to Liwa. My [test plan](TESTING.md) compares the tag with a usual reminder outdoors and tests the phone guide separately using indoor pack-ups. The fixed indoor layouts include two scraps outside the suggested areas to check whether people overlook other ground.

## How to record a count

An observer can count litter on an empty pitch after pack-up and before a cleanup crew arrives. Use the paper sheet or open **Count & print tags**. Choose Tal Moreeb or indoor simulation, select the group, count each item once and enter how many seconds you spent looking. Save even clean pitches. For a tagged group, ask if they read the tag without prompting after they finish. Keep the group in the tag results regardless of the answer.

The tool shows group totals, category counts and items per pitch. Select a saved row to correct it. Download a CSV for each setting before closing the tab. Reopen the same setting in that tab to see its saved rows. Avoid counting one pitch on both paper and phone. See the [field protocol](TESTING.md#observing-the-ground-at-tal-moreeb) for comparison limits.

## Run and verify

Open `index.html` in a modern browser. There is no install or compilation step. For a local HTTP preview with Python 3, run `python -m http.server 8080 --bind 127.0.0.1` from this directory, then open `http://127.0.0.1:8080/`.

To check a change, open a fresh page, mark the first area checked, skip the second and check the third. The summary must identify the second area and count two checked. Revisit the second area, check it, and confirm the total becomes three. Verify Back, Reset, reload, keyboard navigation, narrow screens and a disconnected tab after load. The guide should work even if its picture fails.

On the count screen, use indoor simulation to save one zero and one nonzero for the same group. Verify that both pitches are included in the mean. Edit the nonzero count and check the downloaded CSV. Switch to Tal Moreeb and check that no simulation rows appear. Test locally with a fresh browser tab. Remove practice records before collecting evidence.

## Scope and operation

- **Purpose and owner.** Yusuf Karanib owns the application, security, privacy, support, providers, repository, release, recovery and any costs. It is a free, public, noncritical pilot for small groups in the UAE. If unavailable, campers can still check the ground under seats, along the tent and around the pitch edge. Short downtime and loss of progress are acceptable.
- **Design.** GitHub Pages serves static files over HTTPS. The guide holds answers in memory until reset or reload. The separate observer tool uses browser session storage for anonymous counts, setting, group, tag response, search duration and UAE time of entry. It asks for no names, photos or device location. The host receives ordinary web requests. Entries stay in the tab and any CSV the observer saves. If storage is unavailable, download before leaving or reloading. Clear the sheet after export and delete local copies when the trial is over. Only consented, anonymous observations belong in public proof.
- **Risks.** A skipped spot must remain visible. The guide cannot certify cleanliness or direct a person to handle hazards. Plain local text and buttons carry all instructions. The browser accepts only fixed choices. The page never renders user-supplied HTML. The assets are hosted with the app.
- **Release.** Preview locally, review the changes, then publish the verified revision from the root of `main` on GitHub Pages. Verify the live guide and demo. On failure, the owner can revert to the last working Git revision and verify again. Git history and the local copy preserve the project. There is no stored user state to restore.

## Credits

The code is available under the [MIT license](LICENSE). The campsite image was generated for this prototype. DM Sans and DM Serif Text are bundled locally via Fontsource 5.3.1 under their [DM Sans](assets/dm-sans/LICENSE) and [DM Serif Text](assets/dm-serif-text/LICENSE) font licenses.
