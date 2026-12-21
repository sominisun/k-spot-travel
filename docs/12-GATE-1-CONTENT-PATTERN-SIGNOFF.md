# Gate 1 sign-off — Korea Lens content pattern and sources

Date: 08 Sep 2026  
Status: **COMPLETE — Gate 2 may begin**

## Gate 1 deliverables

| Representative title | Audience decision | Approved manuscript |
|---|---|---|
| *When Life Gives You Tangerines* | East Jeju cultural route vs west-coast alternative | [07-WLGYT-KOREA-LENS-EN.md](./07-WLGYT-KOREA-LENS-EN.md) |
| *Culinary Class Wars* Season 1 | Market-first vs confirmed chef-table reservation | [10-CULINARY-CLASS-WARS-KOREA-LENS-EN.md](./10-CULINARY-CLASS-WARS-KOREA-LENS-EN.md) |
| *Squid Game* | Seoul Forest transit route vs Ssangmun neighborhood route | [11-SQUID-GAME-KOREA-LENS-EN.md](./11-SQUID-GAME-KOREA-LENS-EN.md) |

All three now have an actual English editorial draft, a bounded trip decision, evidence and access labels, a free route, a reality check, source links, approved media rules and product events.

## Approved shared content structure

```text
HERO + TRUST STRIP
→ CHOOSE THE TRIP BEFORE THE PLACES
→ WHAT THIS LENS CHANGES
→ 3 TYPED CARDS
→ ONE FREE TRIP CUT (OR TWO EXCLUSIVE CUTS)
→ CULTURAL / BEHAVIOR ACTIONS
→ REALITY CHECK
→ SAVE + MY KOREA LENS
→ SOURCES + MEDIA CREDITS
```

The format is shared; the number and meaning of route choices adapt to the work. A Lens must give a decision before it gives inventory.

## Required content labels

Evidence and visitability are separate fields. The UI and CMS may not collapse them into one generic “location” badge.

| Label family | Allowed examples | Meaning |
|---|---|---|
| Evidence | `EXACT PLACE`, `EXACT AREA`, `CONFIRMED PUBLIC LOCATION` | An authoritative source confirms the stated level of connection. |
| Context | `CULTURAL CONTEXT`, `EDITOR'S PAIRING`, `VISITOR-SAFE ANCHOR` | K-SPOT explains why the place helps the trip; no filming claim is implied. |
| Venue relationship | `CAST-LINKED VENUE` | An official source connects a participant to a business; this is not a filming claim. |
| Access | `PUBLIC`, `ACTIVE TRANSIT`, `RESERVATION-DEPENDENT`, `PRIVATE`, `DISMANTLED`, `NOT VISITABLE` | What the traveler can responsibly do now. |
| Verification | `REMOTE-CHECKED`, `FIELD-CHECKED` | How K-SPOT checked the information and when. |

## Three-title pattern test

| Test | WLGYT | Culinary Class Wars | Squid Game | Result |
|---|---|---|---|---|
| A clear choice appears before the place list | East vs west | Market vs chef table | Transit vs neighborhood | Pass |
| At least one card can be useful without a screen claim | Haenyeo Museum | Gwangjang Market | Seoul Forest / Seongsu pairing | Pass |
| Evidence level is visible | Exact / context / pairing | Cast-linked / context | Exact place / exact area / confirmed public | Pass |
| Access changes the itinerary | Weather, climb, bus | Reservation and live operation | Transit, residential, private, dismantled | Pass |
| One bounded free route exists | East Jeju 5–7 h | Alternative 2–4 h cuts | Alternative 2–4 h cuts | Pass |
| Article works without unlicensed IP stills | Yes | Yes | Yes | Pass |
| Cultural reading ends in a travel action | Yes | Yes | Yes | Pass |

**Pattern decision:** approved for the Gate 2 home and information-architecture prototype.

## Source and media decisions

### When Life Gives You Tangerines

- Seongsan Ilchulbong is the confirmed filming location in the pilot.
- Jeju Haenyeo Museum is cultural context; Seopjikoji and Handam are editorial pairings unless new official evidence changes the label.
- Wikimedia Commons images with documented CC terms and an official Netflix trailer embed form the production media set.

### Culinary Class Wars

- The Lens is scoped to Season 1 and uses Netflix sources that explicitly describe the 100-chef season.
- Gwangjang Market is cultural context/editorial pairing, not a filming location.
- Trid is a currently verified example of a cast-linked venue. Operation, price, menu and availability remain dynamic and must come from the live venue or booking source.
- The CC0 Gwangjang image is approved. Restaurant cards remain photo-free without documented commercial permission.

### Squid Game

- Netflix confirms Seoul Forest Station for the recruiter/ddakji scene. The current Yangjae Citizens’ Forest mapping is wrong.
- Ssangmun-dong is a confirmed filming area; Ssangnidan-gil is the visitor-safe public anchor, not an exact scene.
- Namsan Park is a confirmed public filming location, while the cited source does not identify the exact scene or camera point.
- Daejeon sets are dismantled, Seongapdo is private/inaccessible, and no scenes were filmed on Jeju.
- The LERK Seoul Forest Station image is approved under CC BY-SA 4.0 with full attribution and change notice.

## Claims the product must not make

- Do not call a cultural context, editor's pairing or cast-linked restaurant a filming location.
- Do not publish exact private-home pins or route visitors through residential entrances.
- Do not promise chef presence, a screen menu, booking inventory, price or current opening hours.
- Do not state that Culinary Class Wars bookings “surged over 300%”; the current project claim is unsupported.
- Do not send Squid Game visitors to Yangjae Citizens’ Forest Station for the recruiter scene.
- Do not advertise dismantled sets or private islands as visitable attractions.
- Do not download or self-host Netflix stills without documented permission.

## Gate 2 implementation inputs

The home and IA prototype may now use these stable fields:

- `evidenceType`, `evidenceLabel`, `evidenceUrl`, `verifiedAt`
- `visitability`, `fieldChecked`, `dynamicInfoCheckedAt`
- `lensDecision`, `routeCut`, `placeRole`
- `mediaAuthor`, `mediaSourceUrl`, `mediaLicense`, `mediaChanges`

Two P0 corrections belong in implementation, not in this Gate 1 document edit:

1. Replace the Squid Game Yangjae Citizens’ Forest mapping with Seoul Forest Station everywhere it propagates.
2. Remove the unsupported Culinary Class Wars “over 300%” claim everywhere it propagates.

## Completion decision

Gate 1 is complete because the remaining two representative manuscripts and their source/media rules are now fixed, and the same Korea Lens format passes across a scripted island drama, an unscripted food competition and a city thriller.

Gate 2 may begin with the home and information-architecture prototype. Production deployment remains outside this sign-off.
