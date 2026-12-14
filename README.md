# Liwa Last Sweep

[Open the guide](https://yusuf-karanib.github.io/liwa-last-sweep/) · [Watch the 30-second demonstration](demo.mp4)

**Tatweer Hackathon Edition 2 · Track 1 Environment · Tal Moreeb, Liwa, Al Dhafra, UAE**

When a group packs up camp, small items can stay hidden under gear or blow to the edge of the pitch. This guide asks the person packing to check three places. It aims to keep loose litter off the sand. The group uses its usual bags and disposal points.

Open the guide when the chairs come up. Choose **Area checked** after looking, or **Couldn’t check** to leave an area open. Review the three results before leaving. Use **Back** to correct an answer or tap an area on the summary to revisit it. **Reset** starts over.

The [festival visitor guide](https://liwainternationalfestival.ae/en/plan-your-visit) asks campers to avoid litter. [Tadweer provides waste collection and outreach](https://www.wam.ae/en/article/c3ojsv8-tadweer-group-joins-liwa-festival-national-unity). This independent project addresses the moment before departure.

## Evidence

The walkthrough shows the software in a simulated campsite. The image is an AI-generated illustration. The summary records the user’s choices. It cannot verify the ground is clean.

Two people outside the team tried the working guide and gave feedback. The next question is whether the prompts help campers leave fewer items behind. The [test sheet](TESTING.md) describes how to compare a normal pack-up reminder with the guide in a separate indoor exercise. Litter reduction has yet to be measured.

## Run and verify

Open `index.html` in a modern browser. There is no install or compilation step. For a local HTTP preview with Python 3, run `python -m http.server 8080 --bind 127.0.0.1` from this directory, then open `http://127.0.0.1:8080/`.

To check a change, open a fresh page, mark the first area checked, skip the second and check the third. The summary must identify the second area and count two checked. Revisit the second area, check it, and confirm the total becomes three. Verify Back, Reset, reload, keyboard navigation, narrow screens and a disconnected tab after load. The guide should work even if its picture fails.

## Scope and operation

- **Purpose and owner.** Yusuf Karanib owns the application, security, privacy, support, providers, repository, release, recovery and any costs. It is a free, public, noncritical pilot for small groups in the UAE. If unavailable, campers can still check the ground under seats, along the tent and around the pitch edge. Short downtime and loss of progress are acceptable.
- **Design.** GitHub Pages serves a static page, styles, script, fonts and one panorama over HTTPS. Only the browser handles the three answers. They disappear on reset or reload. There are no accounts, databases, analytics, uploads or API calls. The host receives ordinary web requests. Test notes stay outside the app. Only consented, anonymous observations belong in public proof.
- **Risks.** A skipped spot must remain visible. The guide cannot certify cleanliness or direct a person to handle hazards. Plain local text and buttons carry all instructions. The browser accepts only fixed choices. The page never renders user-supplied HTML. The assets are hosted with the app.
- **Release.** Preview locally, review the changes, then publish the verified revision from the root of `main` on GitHub Pages. Verify the live guide and demo. On failure, the owner can revert to the last working Git revision and verify again. Git history and the local copy preserve the project. There is no stored user state to restore.

## Credits

The code is available under the [MIT license](LICENSE). The campsite image was generated for this prototype. DM Sans and DM Serif Text are bundled locally via Fontsource 5.3.1 under their [DM Sans](assets/dm-sans/LICENSE) and [DM Serif Text](assets/dm-serif-text/LICENSE) font licenses.
