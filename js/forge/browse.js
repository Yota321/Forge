/* =========================================================================
   FORGE BROWSE (js/forge/browse.js): how the library is grouped for browsing. DATA ONLY plus three tiny lookups.

   Characters, worlds, teams, organizations and situations are listed far too flatly, so each is put into a few clear categories
   (a title, a one-line summary and an icon name; the icons are drawn by js/browse-ui.js). Nothing here changes a score or a
   ranking: it only decides which shelf an entry stands on. An entry that is not listed falls back to its franchise / medium
   rule, so a library addition never disappears from the page (a test makes sure every shipped entry is listed on purpose).

   Add a new shelf: add a category to the kind below and put ids in it.
   ========================================================================= */
(function(F){
  "use strict";
  const B = F.browse = {};
  const cat = (id, title, blurb, icon) => ({ id, title, blurb, icon });

  /* ------------------------------------------------------------ the questions each section answers (the page's own voice) */
  B.labels = {
    characters: { eyebrow: "Characters", title: "Who are your fictional twins?", lead: "Everyone Forge matched you with, shelved by where they come from." },
    worlds: { eyebrow: "Worlds", title: "What happens if you are thrown into this world?", lead: "A few worlds first, then every other one, shelved by kind." },
    teams: { eyebrow: "Teams", title: "What team fits you?", lead: "A few teams first, then every other one, shelved by kind." },
    orgs: { eyebrow: "Belonging", title: "Where would you belong?", lead: "Academies, factions, guilds and agencies, and the part you would hold in each." },
    situations: { eyebrow: "Situations", title: "What situations suit you?", lead: "How the two of you would handle each one, shelved by the kind of trouble." },
    stories: { eyebrow: "Stories", title: "What story do you become?", lead: "" },
    thrive: { eyebrow: "Where you thrive", title: "Where do you thrive?", lead: "" }
  };

  /* ------------------------------------------------------------ characters: by where they come from (Forge.characters medium) */
  B.media = [
    cat("movie", "Movie characters", "Heroes, villains and ensemble casts from the big screen.", "film"),
    cat("anime", "Anime characters", "Fighters, dreamers and strategists from anime and manga.", "anime"),
    cat("game", "Game characters", "Protagonists, companions and rivals from video games.", "gamepad"),
    cat("tv", "TV characters", "People from long-running series and sitcoms.", "tv"),
    cat("comic", "Comic characters", "Superheroes, antiheroes and everything in the margins.", "comic"),
    cat("book", "Book characters", "Detectives, rebels and narrators from novels and plays.", "book"),
    cat("myth", "Mythology characters", "Gods, heroes and tricksters from the old stories.", "myth"),
    cat("original", "Original Forge characters", "Characters written for Forge itself.", "spark")
  ];
  const MEDIUM = { movie: "movie", film: "movie", anime: "anime", manga: "anime", game: "game", show: "tv", tv: "tv", series: "tv", comic: "comic", book: "book", novel: "book", play: "book", myth: "myth", mythology: "myth", legend: "myth", original: "original", forge: "original" };
  B.isKnownMedium = medium => Object.prototype.hasOwnProperty.call(MEDIUM, String(medium || "").toLowerCase());
  B.mediumOf = medium => MEDIUM[String(medium || "").toLowerCase()] || "book";

  /* ------------------------------------------------------------ worlds */
  B.worlds = [
    cat("fantasy", "Fantasy worlds", "Kingdoms, quests and old roads where swords still matter.", "castle"),
    cat("scifi", "Sci-fi worlds", "Starships, stations and futures that went somewhere strange.", "rocket"),
    cat("superhero", "Superhero worlds", "Cities with capes, secret identities and team-ups.", "bolt"),
    cat("postapoc", "Post-apocalyptic worlds", "What is left after the world ended, and who rebuilds it.", "ruins"),
    cat("magic", "Magic worlds", "Places where magic has rules, schools and costs.", "wand"),
    cat("horror", "Horror worlds", "Places that are wrong in ways you notice too late.", "ghost"),
    cat("anime", "Anime worlds", "Hidden villages, pirate seas and cities built on powers.", "anime"),
    cat("game", "Game worlds", "Open maps, boss arenas and long journeys you can play.", "gamepad"),
    cat("book", "Book worlds", "Streets, estates and cities you first walked on paper.", "book"),
    cat("myth", "Mythology worlds", "The realms of the gods and the heroes who visited them.", "myth"),
    cat("survival", "Survival worlds", "Places that test whether you last the week.", "campfire"),
    cat("modern", "Everyday worlds", "Offices, precincts and hospitals, where the stakes are people.", "building")
  ];
  const WORLD_IDS = {
    superhero: "marvel dc gotham marvel-cosmic wakanda xavier-school metropolis themyscira oa vought earth-invincible",
    postapoc: "wasteland alexandria no-mans-land death-stranding",
    survival: "island panem paradis",
    horror: "resident-evil raccoon-city silent-hill yharnam gothic hawkins",
    scifi: "starship deep-space-station multiverse frontier-space mass-effect star-wars clone-wars imperial-era old-republic halo destiny warhammer no-mans-sky outer-wilds rapture columbia oldest-house portal half-life arrakis doctor-who winden night-city",
    magic: "hogwarts diagon-alley wonderland fairy-tale earthsea scadrial randland roshar",
    myth: "olympus norse egyptian arthurian hindu camp-half-blood underworld god-of-war",
    fantasy: "middle-earth shire rivendell gondor moria westeros tavern witcher pirates",
    game: "pokemon metal-gear persona persona-tokyo persona-palaces red-dead hyrule hallownest lordran ashina teyvat fodlan midgar courtroom kamurocho arcadia-bay revachol stardew-valley tamriel runeterra lands-between forgotten-realms thedas monster-hunter",
    anime: "grand-line hidden-leaf bleach hxh demon-slayer jjk chainsaw frieren vinland fma death-note piltover four-nations republic-city occult-tokyo fiore clover-kingdom kabuki-district tokyo-3 seasoning-city ostania shimokitazawa rear-palace leiden morioh britannia naoetsu dragon-world holy-grail-war dungeon",
    book: "baker-street regency paris american-south mystery-town noir-city ankh-morpork dokkaebi-scenarios",
    modern: "sitcom house friends b99 office greendale good-place albuquerque"
  };

  /* ------------------------------------------------------------ teams */
  B.teams = [
    cat("superhero", "Superhero teams", "Capes, codenames and a team-up that somehow works.", "bolt"),
    cat("anime", "Anime teams", "Crews, squads and guilds bound by a dream or a debt.", "anime"),
    cat("fantasy", "Fantasy teams", "Fellowships, courts and companies on a long road.", "castle"),
    cat("game", "Game squads", "Parties and crews you assemble one mission at a time.", "gamepad"),
    cat("real", "Real-world style organizations", "Offices, precincts and departments where the work is the plot.", "building"),
    cat("crew", "Story crews", "Families, survivors and misfits the story gathers around.", "crew")
  ];
  const TEAM_GROUP = { DC: "superhero", Marvel: "superhero", Anime: "anime", Games: "game", Movies: "crew", "Books & Myth": "crew", TV: "crew" };
  const TEAM_IDS = {
    fantasy: "fellowship ring-bearers rangers-and-wizards dumbledores-army golden-trio order-of-the-phoenix slytherin-house ravenclaw-circle round-table olympians asgardians seven-of-prophecy kelsiers-crew bridge-four two-rivers-party ankh-morpork-power company-of-scenarios stark-allies stark-children lannister-court dragon-queens-court",
    real: "office-staff brooklyn-99 nine-nine-full study-group diagnostics-department fring-operation wexler-and-mcgill albuquerque precinct-41 baker-street sherlock-rivals ghostbusters"
  };

  /* ------------------------------------------------------------ organizations and factions */
  B.orgs = [
    cat("academy", "Academies", "Schools of magic, curses and craft, and the people they train.", "school"),
    cat("faction", "Factions", "Powers with a flag, an agenda and something to prove.", "flag"),
    cat("guild", "Guilds", "Groups of professionals who take the jobs nobody else will.", "guild"),
    cat("house", "Houses", "A name, a set of values and the people who live by it.", "house"),
    cat("corp", "Corporations", "Companies that build, sell and sometimes overreach.", "building"),
    cat("order", "Orders", "Codes, vows and the people who keep them.", "order"),
    cat("military", "Military groups", "Units, corps and fleets with a chain of command.", "shield"),
    cat("agency", "Agencies", "Bureaus and divisions that handle what the public must not see.", "badge"),
    cat("crew", "Crews and teams", "Heroes, pirates and adventurers who answer to each other.", "crew"),
    cat("institution", "Workplaces and institutions", "Everyday places run by people with a shared job.", "institution")
  ];
  const ORG_IDS = {
    academy: "hogwarts-school jujutsu-high wolf-school circle-of-magi university",
    house: "gryffindor ravenclaw hufflepuff slytherin bat-family-org",
    faction: "hydra hellfire-club death-eaters sith-order galactic-empire first-order cerberus court-of-owls legion-of-doom-org rebel-alliance-org mandalorians night-raid phantom-troupe-org akatsuki-org the-institute minutemen aldecaldos brotherhood-of-steel tevinter-magisters assassins-brotherhood x-force midnight-sons blue-umbrella galactic-republic hidden-leaf-village",
    guild: "fairy-tail-guild-org hunter-association monster-hunters-guild lodge-of-sorceresses-org",
    corp: "umbrella-corporation arasaka militech trauma-team vault-tec aperture-science black-mesa shinra aim startup film-studio indie-game-studio law-firm architecture-firm restaurant-kitchen",
    order: "jedi-order-org templar-order grey-wardens white-council rangers-of-the-north monastery demon-slayer-corps-org order-of-the-phoenix-org justice-society",
    military: "bsaa stars-unit unsc spartans n7 helldivers survey-corps gotei-13-org military-state-alchemists coast-guard",
    agency: "shield sword checkmate ministry-of-magic spectres maxtac federal-bureau-of-control scp-foundation wise-agency public-safety-devil-hunters nerv detective-bureau intelligence-agency space-agency search-and-rescue fire-department",
    crew: "avengers-org x-men-org fantastic-four-org guardians-org defenders-org justice-league-org teen-titans-org titans young-justice suicide-squad-org birds-of-prey-org green-lantern-corps-org the-fellowship normandy-crew phantom-thieves-org sees investigation-team-org straw-hat-pirates black-bulls-org inquisition expedition-team pit-crew circus orchestra theatre-company sports-team",
    institution: "hospital research-institute newsroom courthouse city-council ngo library farm-cooperative"
  };

  /* ------------------------------------------------------------ situations */
  B.situations = [
    cat("survival", "Survival", "Cold, hunger and a very long night.", "campfire"),
    cat("adventure", "Adventure", "Maps, heists and plans with a few holes in them.", "compass"),
    cat("horror", "Horror", "Things that go bump, and the two of you deciding who goes first.", "ghost"),
    cat("romance", "Romance", "What it is like when the two of you are the plot.", "heart"),
    cat("teamwork", "Teamwork", "Projects, stalls and deadlines that need both of you.", "puzzle"),
    cat("school", "School", "Festivals, plays and exams, with a bell at the end.", "school"),
    cat("travel", "Travel", "Trips where the plan does not survive the first day.", "suitcase"),
    cat("comedy", "Comedy", "Low stakes, high chaos and a story for later.", "mask"),
    cat("fantasy", "Fantasy", "Dragons, potions and quests with unreasonable rules.", "castle"),
    cat("scifi", "Sci-fi", "Space, time and first contact, and keeping calm through all of it.", "rocket"),
    cat("conflict", "Conflict", "Disagreements, negotiations and the art of not losing.", "scales"),
    cat("domestic", "Domestic life", "Homes, families and the small jobs that run them.", "house"),
    cat("leadership", "Leadership", "Who steps up, and who steps back.", "flag"),
    cat("crisis", "Crisis", "Things going wrong fast, and what each of you does next.", "alert")
  ];
  const SIT_IDS = {
    survival: "resident-evil zombies-partners zombie-apocalypse disaster-together desert-island snowed-in wilderness-survival-week stranded-desert survival-reality-show arctic-research-station mountain-climb camping-trip power-cut sailing-across-the-ocean",
    adventure: "minecraft treasure-hunt pirate-treasure-map desert-caravan jungle-expedition scientific-expedition archaeological-dig heist-plan-b museum-heist prison-escape undercover-operation escape-room murder-mystery investigative-journalism marvel-mission dc-mission superhero-academy museum-night ninja-infiltration",
    horror: "haunted-house haunted-hotel-night-shift haunted-library vampire-roommate werewolf-pack-meeting",
    romance: "road-romance slow-burn future-plan goals balance-test wedding-planning wedding-toast dance-class hard-times",
    teamwork: "group-project new-skill deadline small-stall hackathon pop-up-shop lemonade-stand running-a-startup business-partners film-production hosting-a-podcast writing-a-book esports-team forming-band community-garden volunteering-event convention-booth summer-festival-booth running-a-restaurant ramen-shop-rush farm-summer olympics pottery-throwdown art-exhibition manga-deadline idol-group-debut open-mic-night lighthouse-keepers marathon-training",
    school: "school-festival school-science-fair school-play debate-tournament teaching-a-class wizard-school-exam talent-show club-recruitment-day",
    travel: "road-trip lost-abroad backpacking sailing-trip dog-road-trip airport-delay moving-abroad theme-park ski-trip-gone-wrong music-festival vacations",
    comedy: "ikea long-meeting pub-quiz karaoke surprise-party bake-off board-game-night magic-show tavern-brawl big-presentation",
    fantasy: "dnd hogwarts dragon-negotiation potion-shop fairy-market royal-wedding knight-tournament ruling-a-kingdom monster-hunting-trip",
    scifi: "space-mission alien-invasion time-travel star-wars time-loop alien-diplomacy first-contact-signal robot-negotiation space-station-repair cyberpunk-data-heist mech-pilot-training submarine-malfunction",
    conflict: "disagreement neighbour-dispute political-debate court-trial contract-negotiation martial-arts-tournament cooking-contest",
    domestic: "pet build-home peaceful-home raising-a-child raising-siblings family-event moving first-flat-hunt overnight-toddler caring-for-someone roommates garden-makeover home-repair-emergency",
    leadership: "political-campaign startup-pitch first-day-new-job charity-gala",
    crisis: "emergency-triage hospital-night-shift crisis-pr-team"
  };

  /* ------------------------------------------------------------ lookups */
  const invert = tbl => { const m = {}; Object.keys(tbl).forEach(c => String(tbl[c]).split(/\s+/).filter(Boolean).forEach(id => { m[id] = c; })); return m; };
  const MAPS = { worlds: invert(WORLD_IDS), teams: invert(TEAM_IDS), orgs: invert(ORG_IDS), situations: invert(SIT_IDS) };
  const CATS = { media: B.media, worlds: B.worlds, teams: B.teams, orgs: B.orgs, situations: B.situations };
  B.kinds = Object.keys(CATS);
  B.categories = kind => (CATS[kind] || []).slice();
  B.category = (kind, id) => (CATS[kind] || []).find(c => c.id === id) || null;
  /* the shelf an entry stands on. `entry` is optional extra information for the fallback rule (a team's group, a world's franchise, a lens). */
  B.categoryOf = function(kind, id, entry){
    if (kind === "media") return B.mediumOf(id);
    const m = MAPS[kind] && MAPS[kind][id]; if (m) return m;
    entry = entry || {};
    if (kind === "teams") return TEAM_GROUP[entry.group] || "crew";
    if (kind === "worlds") return entry.scope === "universe" ? "fantasy" : "book";
    if (kind === "orgs") return entry.group === "Real world" ? "institution" : "faction";
    if (kind === "situations"){ const l = entry.lens || []; return l.indexOf("romance") >= 0 && l.length === 1 ? "romance" : l.indexOf("companionship") >= 0 && l.length === 1 ? "domestic" : "adventure"; }
    return null;
  };
  /* is this id listed on purpose (not by the fallback)? the content test uses this */
  B.isListed = (kind, id) => kind === "media" ? true : !!(MAPS[kind] && MAPS[kind][id]);
  /* rows -> [{ cat, rows }] in category order, empty shelves left out. idOf(row) gives the entry id, entryOf(row) the fallback hints. */
  B.group = function(kind, rows, idOf, entryOf){
    const by = {}; (rows || []).forEach(r => { const c = B.categoryOf(kind, idOf(r), entryOf ? entryOf(r) : null); (by[c] = by[c] || []).push(r); });
    return (CATS[kind] || []).filter(c => by[c.id] && by[c.id].length).map(c => ({ cat: c, rows: by[c.id] }));
  };
})(typeof Forge !== "undefined" ? Forge : (globalThis.Forge = globalThis.Forge || {}));
if (typeof module !== "undefined" && module.exports) module.exports = Forge;
