// Scene-recreation layer — the editorial depth that turns a one-line scene
// note into a visit-worthy page. Keyed by "showSlug:spotSlug".
// Editorial rules: shot tips describe where to stand and when (safe,
// verifiable on site); "now" notes describe current on-the-ground reality.
// Episode numbers appear only for scenes whose placement is widely
// documented — otherwise the scene is named, not numbered.
export interface SceneGuide {
  /** e.g. "Episode 1" — omit when placement isn't certain */
  episode?: string;
  /** where to stand, which direction, what time — the recreation recipe */
  shotTip?: string;
  /** what the place is actually like today vs. on screen */
  nowNote?: string;
}

export const SCENE_GUIDES: Record<string, SceneGuide> = {
  "goblin:jumunjin-breakwater": {
    episode: "Episode 1",
    shotTip:
      "Stand a third of the way out on the breakwater with the sea on your right and the lighthouse behind you — that's the axis of the buckwheat-bouquet summons. Late afternoon puts the sun behind the camera; bring a red scarf and a bouquet for the full re-creation.",
    nowNote:
      "A scene-replica photo frame now stands on the breakwater, and on weekends a short queue forms for it. Come before 10:00 or on a weekday for an empty walkway — and mind the wind, which is exactly as strong as it looks on screen.",
  },
  "goblin:woljeongsa-fir-forest": {
    shotTip:
      "The avenue reads best shot straight down its center line from a low angle, letting the firs converge overhead. After fresh snow it recreates the drama's winter palette almost exactly; in other seasons go within an hour of opening for mist between the trunks.",
    nowNote:
      "This is an active temple's approach path — quiet voices, no tripods blocking the lane during busy hours. The 1km walk is flat and easy; the temple itself deserves the extra half hour.",
  },
  "goblin:deoksugung-stonewall-path": {
    shotTip:
      "Walk the curve from the palace gate end — the wall's arc plus the ginkgo canopy frames exactly the walking-conversation shots. Late October afternoons, when the ginkgos turn, are the money window.",
    nowNote:
      "It's a public downtown path, busiest at lunch hour on weekdays with office workers. Early weekend mornings you can have whole stretches to yourself.",
  },
  "squid-game:ssangmun-dong-neighborhood": {
    shotTip:
      "Gi-hun's world is the ordinary alleys — corner stores, steep steps, low-rise walls. Shoot at street level down an alley with power lines converging overhead and you have the show's visual grammar without needing any specific address.",
    nowNote:
      "This is a lived-in residential district, not a set: keep voices down, don't photograph into windows or open gates, and buy something at a corner store — the shopkeepers have seen a lot of pilgrims.",
  },
  "squid-game:seoul-forest-station": {
    episode: "Episode 1",
    shotTip:
      "Netflix names Seoul Forest Station for the ddakji recruitment scene; a Seoul city article names Yangjae Citizen's Forest Station. Observe the working platform briefly rather than staging the game or occupying a bench for a shoot.",
    nowNote:
      "A working commuter station on the Suin-Bundang Line: keep clear of doors and platform edges, respect staff directions, and let passenger flow take priority.",
  },
  "when-life-gives-you-tangerines:seongsan-ilchulbong": {
    shotTip:
      "The drama's Jeju is dawn light on the tuff cone from the west approach — arrive for sunrise (the name literally means Sunrise Peak), shoot from the coastal path with canola fields in the foreground in spring.",
    nowNote:
      "The summit climb is ~50 minutes round trip on maintained stairs, busiest 10:00–15:00 with tour buses. Sunrise slots are surprisingly uncrowded outside holidays; haenyeo divers perform below the cliffs at set times.",
  },
  "when-life-gives-you-tangerines:handam-coastal-trail": {
    shotTip:
      "Walk west-to-east in late afternoon so the low sun hits the turquoise shallows the series lingers on. The boardwalk's first 500m from Handam Beach carries the strongest screen resemblance.",
    nowNote:
      "Cafes now line the trailhead and weekend afternoons get busy — mornings keep the wind-and-water soundtrack the drama used. The full walk to Gwakji Beach is an easy 40 minutes.",
  },
  "when-life-gives-you-tangerines:seopjikoji": {
    shotTip:
      "In canola season (late March–April) shoot from the path with yellow fields sweeping toward the lighthouse — that's the postcard the series painted. Off-season, the volcanic coastline from the boardwalk does the emotional work.",
    nowNote:
      "It's an open cape with no entry fee and real wind; the walk from the parking area to the lighthouse end takes ~40 minutes round trip.",
  },
  "queen-of-tears:korean-stone-art-museum": {
    shotTip:
      "The garden's stone guardians in rows — shoot along a row at waist height in soft late light and you're inside the drama's confession-scene frame. The upper garden terraces give the wide establishing look.",
    nowNote:
      "A small, quiet private museum (closed Mondays; modest admission). Staff are used to fans but it stays serene — this is the rare drama spot that's calmer in person than on screen.",
  },
  "queen-of-tears:the-hyundai-seoul": {
    shotTip:
      "Sound Forest — the indoor garden atrium under the glass roof — is the recognizable 'Queens department store' texture. Shoot from the escalator mid-level for the canopy-and-light look.",
    nowNote:
      "A working luxury department store: photography of spaces is fine, but keep staff and shoppers out of frame. Weekday mornings are near-empty; the basement food hall is a destination in itself.",
  },
  "lovely-runner:hwaseomun-pedestrian-bridge": {
    shotTip:
      "The umbrella scene reads from the bridge's center: fortress gate over one shoulder, stream below. Bring a clear umbrella at golden hour and shoot from ten paces back — every fan pair does exactly this, for good reason.",
    nowNote:
      "Fans have made this Suwon's busiest re-creation point on weekends; weekday evenings you'll likely have it to yourselves. The fortress wall walk from here is worth the extra hour.",
  },
  "vincenzo:sewoon-cheonggye": {
    shotTip: "Use a permitted public viewpoint for the building exterior. Keep the entrance clear; this guide does not identify a verified camera position or an accessible filming interior.",
    nowNote: "Visit Seoul identifies Sewoon Cheonggye at 160 Cheonggyecheon-ro as Geumga Plaza. Other Sewoon buildings and rooftop decks are separate destinations with their own access conditions.",
  },
  "crash-landing-on-you:iseltwald-pier": {
    shotTip: "Frame the lake from a permitted shore viewpoint. Follow local signs for pier entry and photography; do not sit on or climb barriers.",
    nowNote: "This is a Swiss destination, separate from a Korea itinerary. Check the local visitor authority for current access, charges and crowd restrictions before travelling.",
  },
  "crash-landing-on-you:first-cliff-walk-grindelwald": {
    shotTip: "Take photographs only from the marked visitor walkway and keep moving where space is limited.",
    nowNote: "This is a separate Swiss mountain outing. Check the operator’s current lift, walkway and weather notices; a drama connection does not guarantee the walkway is open or suitable for every visitor.",
  },
  "winter-sonata:nami-island": {
    shotTip: "For your own tree-lane photograph, use the current visitor map and keep the path clear. Visitor numbers and seasonal foliage vary; an early ferry does not guarantee an empty lane.",
    nowNote: "Plan the return ferry before the walk. Use the island’s current visitor map for Winter Sonata photo points; this guide does not claim an exact drama camera position.",
  },
  "hometown-cha-cha-cha:cheongha-market": {
    shotTip:
      "Gongjin's market lanes are Cheongha's real ones: shoot down the covered arcade with shop awnings converging. Morning market hours give you the show's working-village energy.",
    nowNote:
      "A real neighborhood market that embraced the fame — several shops mark their cameo spots. Buy snacks, greet the owners, and it opens up; treat it as a set and it stays shut.",
  },
  "hometown-cha-cha-cha:igari-anchor-observatory": {
    shotTip:
      "Walk to the anchor-shaped deck's tip and shoot back toward land to get the observatory's sweep plus the coast — or from the shore path to place the anchor against open sea, the drama's establishing angle.",
    nowNote:
      "Free, open, and windy; sunset is the local hour. The coastal path connecting nearby coves makes an easy hour's walk either side.",
  },
  "extraordinary-attorney-woo:changwon-hackberry-tree": {
    shotTip: "Photograph the tree from the designated public visitor path, respecting barriers and signs. Do not enter fields to recreate a scene.",
    nowNote: "This is a protected tree in an inhabited village. Arrange your onward journey and respect residents; the guide does not verify a particular camera position or promise access beneath the canopy.",
  },
  "itaewon-class:itaewon-street": {
    shotTip:
      "The world-food street's neon stacking is the show's identity shot — stand mid-slope at dusk when signs light against the last blue sky. The quiet side alleys give you DanBam's texture without the crowds.",
    nowNote:
      "Itaewon's energy is fully back: weekend nights are dense, weeknights easy. The neighborhood rewards eating your way down rather than photographing your way through.",
  },
  "welcome-to-samdal-ri:gwangnyeong-ri-village": {
    shotTip:
      "Samdal-ri's lanes are these lanes: low stone walls, tangerine trees, sea glimpses between houses. Shoot at walking pace, wide, in morning light — the village's rhythm is the subject.",
    nowNote:
      "A real village that hosted a production, not a theme park: quiet hours matter, gates are private, and the small cafes appreciate the business more than the photos.",
  },
  "kpop-demon-hunters:bukchon-hanok-village": {
    shotTip:
      "The film's animated Seoul rooftops are Bukchon's: shoot from the upper viewpoints across tiled roofs to the towers beyond — the exact traditional-meets-modern layering the animators painted.",
    nowNote:
      "Observe the posted visiting hours and silence rules; guards enforce them kindly but firmly. Early morning gives you both empty lanes and the light.",
  },
  "kpop-demon-hunters:naksan-park": {
    shotTip:
      "The fortress wall at night, city lights below — walk the wall section south from the park summit and shoot along the illuminated stones. It's the film's night-flight backdrop in real life.",
    nowNote:
      "One of Seoul's best free night views and a favorite date walk; safe and lively into the late evening. The Ihwa mural village sits directly below for a combined loop.",
  },

};

export function sceneGuide(showSlug: string, spotSlug: string): SceneGuide | undefined {
  return SCENE_GUIDES[`${showSlug}:${spotSlug}`];
}
