import type { Topic } from "./topics";

export type EventCategory = "conference" | "meetup" | "hackathon";
export type EventStatus = "confirmed" | "tentative";

export interface CalEvent {
  id: string;
  name: string;
  category: EventCategory;
  status: EventStatus;
  dateLabel: string;
  /** ISO date used for sorting inside a month bucket — the event's start date. */
  sortDate: string;
  /** ISO date the event ends, for multi-day events. Defaults to sortDate when omitted. */
  endDate?: string;
  /** "YYYY-MM" bucket this event is grouped under. */
  month: string;
  location: string;
  description: string;
  sourceUrl: string;
  sourceLabel: string;
  note?: string;
  /** STT / TTS / streaming / voice-agent / audio-intel relevance — AssemblyAI pitch or inspiration fit. */
  topics?: Topic[];
  topicNote?: string;
}

export interface RecurringSeries {
  id: string;
  name: string;
  category: EventCategory;
  cadence: string;
  location: string;
  description: string;
  sourceUrl: string;
  sourceLabel: string;
  watchNote?: string;
}

export interface PastEvent {
  id: string;
  name: string;
  dateLabel: string;
  location: string;
  note?: string;
}

/**
 * Confirmed research date: 2026-12-22. Dates and venues sourced from
 * organizer domains — see sourceUrl on each event.
 */
const scrapedEvents: CalEvent[] = [
  // Sourced live from Luma's San Francisco Bay Area discover feed, refreshed
  // 2026-12-22 (~08:00 PST / 16:00 UTC). (api.luma.com/discover, place
  // discplace-BDj7GNbGlsF7Cka), filtered to AI / voice-agent-relevant
  // listings. 36 discover entries across 2 pages. STATUS: Agora NYC
  // workshop Luma slug renamed mdgb703u → agora-nyc-voice-ai-workshop-jan5
  // (old slug 404; same Jan 5 2027 5:30–8:30pm ET Agent Studio + CLI room).
  // Deepgram owned cal still Voice AI in Healthcare London Feb 18 2027
  // (741jgt75). dana Collab Hub still Retro Gaming Jan 6 (r2wpqpe0 — now
  // also on Bay Area discover) + Physical AI Lab Workshop 1 Jan 12
  // (jpasko0b — skip; robotics-first; kkgr2uqe still 404) + Intro to Voice
  // Jan 13 (cd364hjg). LiveKit cal only DevDay city rooms livekit-devday-sf
  // / livekit-devday-london. Twilio Voice AI Hackathon through Jan 25 2027
  // + DuST Mar 1 2027 still tracked. AGI House still only Peptides Jan 23
  // 2027 — skip. Cartesia / Backchannel / Vapi / AssemblyAI / voiceaispace /
  // Voice Mitte / Daily / Speechmatics / Smallest owned cals empty. Rime
  // Prism / Speechmatics WiT / vapi-pjzk still 404. Year traps:
  // the-audio-layer + a05j8jv0.
  // Skipped: Agora Conversational AI & Physical AI Mixer @ CES 2027
  // (agora-conversational-ai-mixer-ces2027 — Las Vegas trade-show mixer) /
  // A Year in Voice (7o7gs096 — ended hospitality) / Bluejay × G2 × Obvious
  // Ventures Voice AI Night (harf39g6) / Mission Control Hackathon
  // (z93jj7oa Jan 9 — general build day, no voice) / Ramp AI Eng Meetup
  // Harnesses / Rime Off Mic Dinners NYC (go95p1au Jan 27) + SF (rime-ln7m
  // Feb 3 — hospitality) / Voice Researchers Poker Night (the-r68t) / Voice
  // AI Day city mixers / ElevenLabs CES/NRF 2027 booths + Store Eleven +
  // Anti Jet-Lag Club Madrid Jan 20 + personal-agents breakfast Jan 13 /
  // Physical AI Lab Workshop 1 (jpasko0b) / later Olewave placeholders
  // without a confirmed dated ASR agenda (9l4oz604 Dec 31 / 62azy38k Jan 14
  // / e1lujrgl Jan 28 — Meetup still only past Dec 3/17 ASR rooms) /
  // Postman×Anthropic Agents & APIs Hackathon Jan 29 / AgentVerse Winterhack
  // (finch-yeg0) / AgenticCon SF / PlatformCon SF / New Year New MCP
  // (mn91052a) / Evolve Manila + LF Health Agents Forum / workshops.deepgram
  // LevelUp / Evolve portal rows / OffScript + Beacon Hacks HS / HackStorm
  // Physical AI / DeepMind Physical AI Hack + AI Engineer Europe (non-speech).
  {
    id: "twilio-voice-ai-hackathon-dec2026-jan2027",
    name: "Twilio Voice AI Hackathon",
    category: "hackathon",
    status: "confirmed",
    dateLabel: "Dec 1, 2026 – Jan 25, 2027",
    sortDate: "2026-12-01",
    endDate: "2027-01-25",
    month: "2026-12",
    location: "Online (Devpost)",
    description:
      "Twilio online Voice AI hackathon — build a realtime phone voice agent people want to call back using Conversation Relay or Agent Connect (also Media Streams / Elastic SIP Trunking), bring-your-own LLM, two tracks (Voice AI Agent / Voice-First NPC), public repo + demo video + dial-in testing. NEW 2026-12-09 via twilio.devpost.com (submission window Dec 1 9am PT–Jan 25 5pm PT; winners Feb 19) — strongest near-term Twilio-owned global phone voice-agent builder contest after Speak Easy / London Conversations series.",
    sourceUrl: "https://twilio.devpost.com/",
    sourceLabel: "twilio.devpost.com",
    note: "Online Devpost contest; judging Feb 4–16 2027; winners announced Feb 19 2027",
    topics: ["voice-agents", "stt", "streaming"],
    topicNote:
      "Twilio-sponsored realtime phone voice-agent hackathon with Conversation Relay / Agent Connect requirements — direct voice-agent / streaming-STT DevRel contest, not a generic AI hackathon.",
  },
  {
    id: "agora-voice-ai-workshop-nyc-jan2027",
    name: "Agora Voice AI Workshop — NYC (Agent Studio + CLI)",
    category: "meetup",
    status: "confirmed",
    dateLabel: "Jan 5, 2027, 5:30–8:30pm ET",
    sortDate: "2027-01-05",
    month: "2027-01",
    location: "Midtown Manhattan, NYC (exact venue on RSVP)",
    description:
      "Agora-owned NYC hands-on voice-agent workshop — build and test a working agent with Agora Agent Studio plus the Agora CLI (behavior / voice / model config, starter project init, local env). NEW 2026-12-14 via Agora Luma cal-wYHDiuJD5JdAolS; SLUG UPDATE 2026-12-22 — Luma url renamed mdgb703u → agora-nyc-voice-ai-workshop-jan5 (old slug HTTP 404; event/get still Jan 5 5:30–8:30pm ET; Luma title now “Build Conversational AI Agents In Minutes: Hands-On Workshop - NYC”). Distinct from Nov 17 Agora × Google DeepMind Gemini Voice AI Workshop (voiceai-workshop-nyc-nov17 → pastEvents2026). Strongest near-term Agora-owned NYC builder-education signal after Dec Full-Duplex / Scaling rooms ended.",
    sourceUrl: "https://luma.com/agora-nyc-voice-ai-workshop-jan5",
    sourceLabel: "luma.com",
    note: "Luma body copy still says Nov 17 2026 / 5:30–8:00pm — calendar start/end from event/get are authoritative (Jan 5 2027 5:30–8:30pm ET); RSVP required for venue; prior slug mdgb703u 404 as of 2026-12-22",
    topics: ["voice-agents", "streaming"],
    topicNote:
      "Hands-on Agora Agent Studio + CLI voice-agent build workshop in NYC — direct realtime voice-agent platform DevRel room, not a generic AI mixer.",
  },
  {
    id: "deepgram-retro-gaming-voice-ai-interactive-fiction-sf-jan2027",
    name: "Retro Gaming with Voice AI: Build Your Own Interactive Fiction Game — Deepgram",
    category: "meetup",
    status: "confirmed",
    dateLabel: "Jan 6, 2027, 6–9pm PT",
    sortDate: "2027-01-06",
    month: "2027-01",
    location: "Deepgram SF Collab Hub, 505 Howard St Suite 100, San Francisco",
    description:
      "Deepgram Collab Hub hands-on night — build a Zork-style interactive fiction game you play by voice (speech-to-text + LLM game master + text-to-speech), design rooms/puzzles/characters, then demo to the room. NEW 2026-12-18 via dana Collab Hub cal-PO0RBigMhSCSwFY (luma.com/r2wpqpe0; event/get Jan 6 6–9pm PT; hosts dana + Deepgram Events; on Bay Area discover as of 2026-12-19+; still off Deepgram owned cal). Densest near-term Deepgram-owned applied STT/TTS builder room before Intro to Voice Jan 13; sits between Agora NYC Jan 5 and Physical AI Lab Workshop 1 Jan 12 (jpasko0b — skip).",
    sourceUrl: "https://luma.com/r2wpqpe0",
    sourceLabel: "luma.com",
    note: "Public on dana Collab Hub cal; also on Bay Area discover; still off Deepgram owned cal",
    topics: ["voice-agents", "stt", "tts"],
    topicNote:
      "Hands-on STT/LLM/TTS interactive-fiction build at Deepgram Collab Hub — direct speech cascade / voice-product DevRel room, not a robotics or hospitality event.",
  },
  {
    id: "deepgram-intro-to-voice-first-voice-agent-sf-jan2027",
    name: "Intro to Voice: Build Your First Voice Agent — Deepgram",
    category: "meetup",
    status: "confirmed",
    dateLabel: "Jan 13, 2027, 6–8:30pm PT",
    sortDate: "2027-01-13",
    month: "2027-01",
    location: "Deepgram SF Collab Hub, 505 Howard St Suite 100, San Francisco",
    description:
      "Deepgram Collab Hub beginner voice-agent workshop — cover the STT → LLM → TTS cascade, tour what builders ship with voice AI, then assemble and talk to a first agent on Deepgram (laptop required; food provided). NEW 2026-12-16 via dana Collab Hub cal-PO0RBigMhSCSwFY (luma.com/cd364hjg; event/get Jan 13 6–8:30pm PT; still live 2026-12-22; still off Bay Area discover / Deepgram owned cal). Follows Retro Gaming with Voice AI Jan 6 (r2wpqpe0); sits between Physical AI Lab Workshop 1 Jan 12 (jpasko0b — skip; robotics-first) and LiveKit DevDay Jan 14.",
    sourceUrl: "https://luma.com/cd364hjg",
    sourceLabel: "luma.com",
    note: "Public on dana Collab Hub cal; still off Bay Area discover / Deepgram owned cal",
    topics: ["voice-agents", "stt", "tts"],
    topicNote:
      "Hands-on beginner STT/LLM/TTS voice-agent build workshop at Deepgram Collab Hub — direct voice-agent DevRel room, not a robotics or hospitality event.",
  },
  {
    id: "livekit-devday-2027-sf-london",
    name: "LiveKit DevDay 2027 — Agents 2.0",
    category: "conference",
    status: "confirmed",
    dateLabel: "Jan 14, 2027 (keynote 10am PT)",
    sortDate: "2027-01-14",
    month: "2027-01",
    location: "San Francisco (The Avalon, Sutter St) + London (Encode Hub, Shoreditch) + virtual",
    description:
      "LiveKit dual-city DevDay for the Agents 2.0 product launch — SF keynote/workshops/demos/office hours at The Avalon, London watch party at Encode Hub, and a virtual livestream (keynote 10am PT / 6pm GMT). NEW 2026-12-11 via livekit.com/events/devday-2027; Luma city rooms luma.com/livekit-devday-sf (SF Avalon 9am–2pm PT) + luma.com/livekit-devday-london (London Encode Hub) still live 2026-12-18 after Built with Moss Dec 17 → pastEvents2026; register via livekit.com. Densest near-term LiveKit-owned voice-agent developer conference; same calendar day as Twilio Manchester Conversations meetup.",
    sourceUrl: "https://livekit.com/events/devday-2027",
    sourceLabel: "livekit.com",
    note: "Free registration on livekit.com; city Luma mirrors livekit-devday-sf (SF) / livekit-devday-london (London); SF breakfast before keynote + lunch after workshops; London drinks/bites after keynote; SF-only office hours",
    topics: ["voice-agents", "streaming"],
    topicNote:
      "LiveKit Agents 2.0 launch day with workshops and voice-agent builder networking across SF/London/virtual — direct realtime voice-agent platform DevRel room.",
  },
  {
    id: "deepgram-voice-ai-healthcare-london-feb2027",
    name: "Voice AI in Healthcare: From Ambient Scribing to Voice Agents — Deepgram",
    category: "meetup",
    status: "confirmed",
    dateLabel: "Feb 18, 2027, 6–9pm GMT",
    sortDate: "2027-02-18",
    month: "2027-02",
    location: "London, United Kingdom (exact venue on RSVP)",
    description:
      "Deepgram × NiCE Cognigy London healthcare Voice AI evening — follow-on to the Dec 3 ambient-scribing HealthTech session (fimimqjw → pastEvents2026), shifting to voice agents for patient contact, triage, and care navigation (NHS/private contact-centre deployments, clinical safety/governance, live simulated-patient demo + practitioner panel). NEW 2026-12-21 via Deepgram owned Luma cal-qHEDltsO0Gr0WtD (luma.com/741jgt75; event/get Feb 18 18:00–21:00 Europe/London; missed Bay Area discover / voiceaispace). Densest near-term Deepgram-owned EU healthcare voice-agent / ambient-STT industry room after Collab Hub SF builder nights; sits between LiveKit DevDay Jan 14 and DuST Mar 1.",
    sourceUrl: "https://luma.com/741jgt75",
    sourceLabel: "luma.com",
    note: "Public on Deepgram owned cal (first dated owned-cal room after empty stretch); venue obfuscated until RSVP; NiCE Cognigy co-host per Luma body",
    topics: ["voice-agents", "stt", "audio-intel"],
    topicNote:
      "Deepgram London healthcare programme on ambient scribing → production voice agents for triage/contact centres — direct clinical STT / voice-agent competitive DevRel room, not a CES mixer.",
  },
  {
    id: "dust-5th-dutch-speech-tech-day-mar2027",
    name: "5th Dutch Speech Tech Day (DuST) 2027",
    category: "conference",
    status: "confirmed",
    dateLabel: "Mar 1, 2027, 9:30am–6:30pm CET",
    sortDate: "2027-03-01",
    month: "2027-03",
    location: "Mondai | House of AI, TU Delft, Molengraaffsingel 29, Delft, Netherlands",
    description:
      "Fifth annual Dutch Speech Tech Day — full-day NL speech community conference (students / researchers / developers / industry) themed speech technology for social good and social impact, with contributor talks/posters plus the first Dutch Speech Challenge (train a fast CPU-friendly Dutch TTS model). NEW 2026-12-15 via Eventbrite + openspraaktechnologie.org / voiceaispace (tickets through Feb 26 2027; CFP deadline Jan 10 2027). Strongest near-term EU pure-speech engineering conference signal after Voice Mitte 2.0 Berlin → pastEvents2026.",
    sourceUrl:
      "https://www.eventbrite.com/e/5th-dutch-speech-tech-day-dust-tickets-2004211457421",
    sourceLabel: "eventbrite.com",
    note: "Organized by Stichting Open Spraaktechnologie; tickets EUR 10–150; also listed on voiceaispace.com/events/5th-dutch-speech-tech-day-dust",
    topics: ["stt", "tts"],
    topicNote:
      "National Dutch speech-technology conference with ASR/TTS practitioner talks plus a Dutch TTS efficiency challenge — pure speech engineering DevRel room, not a generic AI summit.",
  },
];

/**
 * Hand-added events that the automated refresh WON'T reliably surface on its
 * own. Two kinds live here:
 *   1. Private / invite-only / token-gated events (e.g. a Luma `?tk=…` link) —
 *      never on any public feed, so structurally undiscoverable.
 *   2. Public startup events that the daily scrape's voice-agent relevance
 *      filter would drop as false negatives — founder mixers, afterparties,
 *      picnics, investor cocktails. These read as "social," not "voice AI,"
 *      to a keyword scrape but are rooms where voice-agent founders actually
 *      gather (goal: voice-agent builder attention).
 *   3. Flagship voice-AI conferences and owned AssemblyAI events the generic
 *      Bay Area scrape can miss (Voice Agents Forum, VapiCon, NYC meetup).
 *
 * IMPORTANT for the refresh job: this array is off-limits. Rewrite the scraped
 * blocks in `scrapedEvents` all you want, but leave these entries in place —
 * re-scraping will never reproduce them. Store the base event URL WITHOUT any
 * personal access token, since this list ships to a public site.
 */
export const directSubmissions: CalEvent[] = [
  // ── YC AI Startup School 2026 week (Jul 23–27) ──────────────────────────
  // Main event → pastEvents2026; Jul 23–27 side-events (including Founder
  // Rooftop Gala) pruned through 2026-07-28 Pacific once their dates passed.
  // Voice-agent keepers added 2026-08-24: owned NYC meetup + two flagship
  // Bay Area voice conferences the generic Luma scrape can miss.
  // 2026-08-25: Voice Agents Forum date corrected to Nov 5 (was Sep 16) per
  // live Luma event/get for voiceagentssf.
  // 2026-08-28: owned online AssemblyAI × lablab Voice Agent Hackathon (Sep 1–30).
  // 2026-09-02: pruned owned NYC Voice AI Meetup (Sep 1) after Pacific day → pastEvents2026.
  // 2026-09-11: owned Build Night — Create Your Own Dictation App (Sep 24 SF).
  // 2026-09-16: owned London Build Night dictation (Oct 1, k74g72a0) —
  // AssemblyAI × Encode Club; same London evening as Deepgram×Pipecat /
  // Speechmatics×Tuner.
  // 2026-09-25: owned SF Voice AI Meetup (xwnkujzr, Sep 24) → pastEvents2026
  // after Pacific day.
  // 2026-09-29: owned Hardware hackathon — Furby voice agent (w9e4qgol, Oct 7)
  // surfaced on AssemblyAI Luma cal-R9IQUb53FUrolUF (missed discover).
  // 2026-09-30: owned AssemblyAI × lablab Voice Agent Hackathon (Sep 1–30)
  // → pastEvents2026 after endDate 8am PT passed.
  // 2026-10-02: London Build Night (k74g72a0) → pastEvents2026 after BST
  // Oct 1; Furby (w9e4qgol) was sole upcoming owned room on
  // AssemblyAI cal-R9IQUb53FUrolUF.
  // 2026-10-08: Furby (w9e4qgol) → pastEvents2026 after Pacific Oct 7;
  // AssemblyAI cal-R9IQUb53FUrolUF was empty until Text-to-Screech appeared.
  // 2026-10-14: NEW owned Text-to-Screech Haunted TTS Launch (assemb-42oc,
  // Oct 29 5–8pm PT) on AssemblyAI cal — same day as Deepgram Speak '26.
  // 2026-10-16: NEW owned Voice hackathon week — Hack into speech (msrwwjby,
  // Discord) on AssemblyAI cal — TTS API hackathon + live kickoff.
  // 2026-10-20: DATE CORRECTION — event/get moved msrwwjby to Oct 27–Nov 7
  // (was Oct 16–24; Luma body copy still stale).
  // 2026-10-30: Text-to-Screech (assemb-42oc) → pastEvents2026 after Pacific
  // Oct 29 end; Speak '26 also → pastEvents2026. msrwwjby still sole upcoming
  // owned room (cal items empty; event/get live through Nov 7).
  // 2026-10-31: SANE → pastEvents2026 after Pacific Oct 30; msrwwjby still
  // sole upcoming owned room through Nov 7.
  // 2026-11-01: msrwwjby still sole upcoming owned room (cal items empty;
  // event/get live through Nov 7 11am PT); no new AssemblyAI Luma rooms.
  // 2026-11-02: msrwwjby still sole upcoming owned room through Nov 7;
  // no new AssemblyAI Luma rooms; Decagon × Accel + Voice Mitte added via
  // voiceaispace (not on AssemblyAI cal).
  // 2026-11-03: msrwwjby still sole upcoming owned room through Nov 7
  // 11am PT (cal items empty; event/get live); VexoHacks added to scraped
  // (ElevenLabs-sponsored Voice track at YC — not AssemblyAI-owned).
  // 2026-11-04: AssemblyAI cal-R9IQUb53FUrolUF now lists NEW owned
  // re:Invent Voice AI Happy Hour @ Topgolf (m6gcrmm7, Nov 30 6–9pm PT);
  // msrwwjby still live via event/get through Nov 7 11am PT. Side Quest
  // Vapi Hackathon (buildclub-lugq) added to scraped — not owned.
  // 2026-11-05: msrwwjby + m6gcrmm7 still live; Antler SF After Dark V2
  // (antlerus-fd0t, Dec 3) added to scraped — ElevenLabs co-build, not owned.
  // 2026-11-06: Voice Agents Forum (voiceagentssf) → pastEvents2026 after
  // Pacific Nov 5; NEW owned Build Night Parallel × AssemblyAI (5b3cjgix,
  // Nov 17 5:30–8:30pm PT) on AssemblyAI cal-R9IQUb53FUrolUF alongside
  // m6gcrmm7; msrwwjby still live via event/get through Nov 7 11am PT.
  // 2026-11-07: msrwwjby + 5b3cjgix + m6gcrmm7 still live (msrwwjby through
  // Nov 7 11am PT via event/get; cal items show only 5b3cjgix + m6gcrmm7).
  // EliseAI × OpenAI GPT‑Live‑1 (2cbcy58l) added to scraped — not owned.
  // 2026-11-08: msrwwjby ended Nov 7 11am PT → pastEvents2026; AssemblyAI
  // cal still lists 5b3cjgix + m6gcrmm7 only. Speech to Ship (1netrne6)
  // added to scraped — not owned.
  // 2026-11-10: Nov 9 Side Quest (buildclub-lugq) + Decagon × Accel
  // (j3ddfdsw) → pastEvents2026 after Pacific end; AssemblyAI cal still
  // 5b3cjgix + m6gcrmm7. NEW Rime Prism S2S hackathon (9q4bvnmt, Dec 5)
  // added to scraped — not owned.
  // 2026-11-11: Cartesia Multimodal First Look (xrj6gzm2) + Agora Lisbon
  // Scaling Voice AI (wqg33o39) → pastEvents2026 after Pacific Nov 10 end;
  // AssemblyAI cal still 5b3cjgix + m6gcrmm7. Agora NYC Scaling slug →
  // agora-ai-summit-nyc. Voice AI Day SF Dec 10 skipped (mixer).
  // 2026-11-12: ElevenLabs Summit NYC (Nov 11) → pastEvents2026 after
  // Pacific end; VapiCon Day 2 + AI Engineer Code Summit + Cerebral Valley
  // still live that day; AssemblyAI cal still 5b3cjgix + m6gcrmm7.
  // 2026-11-13: VapiCon + AI Engineer Code Summit + Cerebral Valley →
  // pastEvents2026 after Pacific Nov 12 end; NEW Do Not Disturb Phone Use
  // hackathon (advrricd) added to scraped; AssemblyAI cal still 5b3cjgix
  // + m6gcrmm7.
  // 2026-11-14: Do Not Disturb Phone Use (advrricd) + Snowflake multimodal
  // (beta-3ue5) → pastEvents2026 after Pacific Nov 13 end; VexoHacks still
  // live today; AssemblyAI cal still 5b3cjgix + m6gcrmm7; no new owned rooms.
  // 2026-11-15: VexoHacks (chgfm6ec) → pastEvents2026 after Pacific Nov 14
  // end; AssemblyAI cal still 5b3cjgix + m6gcrmm7; no new owned rooms.
  // 2026-11-16: no data changes; discover 65/3.
  // 2026-11-17: Cartesia Managed Agents DATE CORRECTION → Dec 8; NEW
  // Deepgram SageMaker VPC webinar Nov 18 (vendorEvents); Nov 17 stack
  // still live that morning.
  // 2026-11-18: Nov 17 SF QUINT → pastEvents2026 after Pacific end
  // (5b3cjgix + wvw8xwsi + deepgram-2jm5 + 2cbcy58l); AssemblyAI cal now
  // only m6gcrmm7; Deepgram SageMaker VPC webinar still live that day.
  // 2026-11-19: SageMaker VPC webinar + ElevenAgents London → pastEvents2026
  // after Pacific Nov 18 end; NEW pyannoteAI speaker-intel webinar Dec 1
  // added to scraped; AssemblyAI cal still only m6gcrmm7.
  // 2026-11-20: no new owned AssemblyAI rooms (cal still only m6gcrmm7);
  // NEW Cartesia × NeurIPS Sydney After Hours (cartesia-jic4) → vendorEvents;
  // Speech to Ship + Bolna still live Pacific morning; discover 36/2.
  // 2026-11-21: Speech to Ship + Bolna → pastEvents2026 after Pacific Nov 20
  // end; NEW Agora × Cartesia × PingCAP Voice AI Mixer re:Invent Dec 2
  // (voice-ai-mixer-awsreinvent) → vendorEvents; AssemblyAI cal still only
  // m6gcrmm7 (hosts now AssemblyAI + Vapi Events); discover 37/2.
  // 2026-11-22: NEW Deepgram Open Mic Demo Night SF Dec 1 (rknv0ow1) →
  // scraped + vendorEvents (missed discover; Deepgram_events hosting list);
  // AssemblyAI cal still only m6gcrmm7; discover 41/2; no prune.
  // 2026-11-23: NEW Level Up Your Phone Agent Dec 8 (8230c4ud) → scraped +
  // Deepgram/Vapi vendorEvents (dana Collab Hub hosting; Deepgram × Vapi ×
  // n8n follow-on to Nov 17 phone workshop); AssemblyAI cal still only
  // m6gcrmm7; discover 39/2; no prune (Pacific Nov 23).
  // 2026-11-24: NEW Women in Robotics × Deepgram Dec 15 (xzsffrdw) + Call
  // Santa phone-line Dec 16 (rbaf0352) → scraped + Deepgram vendorEvents
  // (dana Collab Hub); REMOVED Rime Prism (9q4bvnmt) Luma 404 cancelled;
  // AssemblyAI cal still only m6gcrmm7; discover 41/2; Rasa still live CET.
  // 2026-11-25: Rasa Paris (rasa-w23d) → pastEvents2026 after CET Nov 24
  // end; NEW Bay Area Voice AI Happy Hour ASR meetup Dec 3 (kvy4s2rk) →
  // scraped; AssemblyAI cal still only m6gcrmm7; discover 47/2.
  // 2026-11-26: NEW Deepgram Student Night Dec 4 (deepgram-1vir) → scraped
  // + vendorEvents; Call Santa (rbaf0352) still tracked but now private /
  // off dana public cal items; AssemblyAI cal still only m6gcrmm7 (hosts
  // AssemblyAI + Vapi Events + Bluejay); discover 54/3; Chatbot Summit
  // Amsterdam still live Nov 26 (prune after Pacific day ends).
  // 2026-11-27: ElevenLabs @ Chatbot Summit Amsterdam → pastEvents2026 after
  // Pacific Nov 26 end; no new scraped/owned rooms (discover 60/3; AssemblyAI
  // cal still only m6gcrmm7; Call Santa still private; Olewave Dec 17+ still
  // generic placeholders).
  // 2026-11-28: no event-data changes (discover 62/3; calendars unchanged).
  // 2026-11-29: no new Bay Area scraped/owned rooms (discover 62/3; AssemblyAI
  // cal still only m6gcrmm7; Call Santa still private; Olewave Dec 17+ still
  // generic; AGI House Peptides → Jan 23 2027 — skip). Competitor: NEW Twilio
  // Manchester Jan 14 2027 (tyh2byt1) → vendorEvents.
  // 2026-11-30: NEW Voice Mitte 2.0 Berlin Dec 16 (k27039x5) → scraped;
  // discover still 62/3; AssemblyAI cal still only m6gcrmm7; Call Santa still
  // private; Olewave Dec 17+ still generic; no prune (Topgolf + AIM382-S still
  // live Pacific morning).
  // 2026-12-01: owned Topgolf (m6gcrmm7) + Deepgram AIM382-S → pastEvents2026
  // after Pacific Nov 30 end; AssemblyAI cal-R9IQUb53FUrolUF now empty; discover
  // 67/3; Call Santa still private; Olewave Dec 17+ still generic; no new
  // scraped/owned rooms.
  // 2026-12-02: NEW owned EliseAI × AssemblyAI NYC Voice AI Stack (q8a12kv3,
  // Dec 10 6–9pm ET) on AssemblyAI cal-R9IQUb53FUrolUF (primary EliseAI cal);
  // pyannoteAI webinar + Deepgram Open Mic SF Dec 1 → pastEvents2026; discover
  // 70/3; Call Santa still private; Olewave Dec 17+ still generic; AGI House
  // Peptides Jan 23 2027 — skip.
  // 2026-12-03: no new owned rooms (q8a12kv3 still sole AssemblyAI cal item);
  // discover 71/3; Call Santa rbaf0352 public again as X-MAS PARTY on Deepgram
  // owned cal; Level Up + Women in Robotics also on Deepgram owned cal; dana
  // public items empty; Agora mixer + Twilio London Dec 2 → pastEvents2026;
  // Olewave Dec 17+ still generic; AGI House Peptides still skip.
  // 2026-12-04: no new owned rooms (q8a12kv3 still sole AssemblyAI cal item);
  // discover 72/3; Antler After Dark + Olewave ASR Happy Hour Dec 3 →
  // pastEvents2026; NEW Agora Backchannel Full-Duplex Sessions 1–2
  // (ncipxr44 Dec 7 + 7vfcrf7v Dec 10) → scraped; Deepgram owned cal now 4
  // rooms after HealthTech prune; Olewave h28m10v5 Dec 17 still generic;
  // AGI House Peptides still skip.
  // 2026-12-05: Deepgram Student Night (deepgram-1vir) → pastEvents2026 after
  // Pacific Dec 4 8pm PT end; no new owned rooms (q8a12kv3 still sole
  // AssemblyAI cal item); discover 79/4; Deepgram owned cal now 3 rooms;
  // Olewave h28m10v5 Dec 17 still generic; AGI House Peptides still skip.
  // 2026-12-06: no new owned/scraped rooms (q8a12kv3 still sole AssemblyAI
  // cal item); discover 74/3; X-MAS Santa rbaf0352 end → 8pm PT (was 7:30);
  // Agora cal dropped ended Physical AI Korea; Olewave h28m10v5 Dec 17 still
  // generic; AGI House Peptides still skip; no prune (Session 1 Dec 7 still
  // live).
  // 2026-12-07: no event-data commit (discover 76/4; Session 1 still live
  // that Pacific morning).
  // 2026-12-08: Agora Full-Duplex Session 1 (ncipxr44) → pastEvents2026 after
  // Dec 7 9pm PT end; Cartesia NeurIPS After Hours (cartesia-jic4) →
  // pastEvents2026 after AEDT end; no new owned rooms (q8a12kv3 still sole
  // AssemblyAI cal item); discover 77/4; Deepgram owned cal still 3 rooms;
  // Agora owned cal now only NYC Scaling Dec 9; Session 2 still on
  // Backchannel cal; Olewave h28m10v5 Dec 17 still generic; AGI House
  // Peptides still skip.
  // 2026-12-09: Level Up Phone Agent (8230c4ud) + Cartesia Managed Agents
  // (94y4it1j) → pastEvents2026 after Dec 8 Pacific end; NEW Twilio Voice AI
  // Hackathon (twilio.devpost.com) → scraped + Twilio vendorEvents; no new
  // owned rooms (q8a12kv3 still sole AssemblyAI cal item); discover 67/3;
  // Deepgram owned cal now 2 rooms (WiR + X-MAS); Cartesia cal empty; NYC
  // Agora+Vapi Dec 9 still live tonight; Session 2 + q8a12kv3 Dec 10 still
  // live; Olewave h28m10v5 Dec 17 still generic; Physical AI Lab kkgr2uqe
  // still private; AGI House Peptides still skip.
  // 2026-12-10: NYC Agora Scaling (agora-ai-summit-nyc) + Vapi×LangChain
  // After hours (ai-summit-ny-after-hours) → pastEvents2026 after Dec 9 ET
  // end; no new owned/scraped rooms (q8a12kv3 still sole AssemblyAI cal
  // item; Session 2 still live that Pacific morning); discover 58/3;
  // Agora + Vapi owned cals now empty; Deepgram owned cal still 2 rooms;
  // Olewave h28m10v5 Dec 17 still generic; Physical AI Lab still private;
  // AGI House Peptides still skip.
  // 2026-12-11: owned EliseAI × AssemblyAI NYC (q8a12kv3) + Agora
  // Full-Duplex Session 2 (7vfcrf7v) → pastEvents2026 after Dec 10 end;
  // AssemblyAI cal-R9IQUb53FUrolUF now empty; discover 49/2; NEW LiveKit ×
  // Moss Dec 17 (mossandlivekit) + LiveKit DevDay 2027 Jan 14 → scraped;
  // Deepgram owned cal empty; dana has X-MAS + Physical AI Lab Workshop 1
  // (jpasko0b — skip); Women in Robotics private; Olewave h28m10v5 still
  // generic; AGI House Peptides still skip.
  // 2026-12-12: no new owned rooms (AssemblyAI cal still empty); discover
  // 55/3; Women in Robotics public again on dana cal; LiveKit DevDay now
  // also on Luma (livekit-tbte SF + livekit-cz38 London); skip Bluejay ×
  // Deepgram A Year in Voice dinner (7o7gs096); kkgr2uqe 404; Olewave
  // h28m10v5 still generic; AGI House Peptides still skip; no prune.
  // 2026-12-13: no new owned rooms (AssemblyAI cal still empty); discover
  // 48/2; NEW Olewave ASR Happy Hour Dec 17 (h28m10v5) → scraped after
  // Meetup dated ASR agenda; skip Bluejay × G2 × Obvious Voice AI Night
  // (harf39g6) + Murf Falcon India (falcon-jfni); later Olewave Dec 31 /
  // Jan+ still generic; AGI House Peptides still skip; no prune.
  // 2026-12-14: no new owned rooms (AssemblyAI cal still empty); discover
  // 49/2; NEW Agora Voice AI Workshop NYC Jan 5 2027 (mdgb703u) → scraped
  // (Agora owned cal; Agent Studio + CLI; distinct from Nov 17 Gemini
  // workshop); Physical AI Lab jpasko0b now Jan 12 (still skip); later
  // Olewave Dec 31 / Jan+ still generic; AGI House Peptides still skip;
  // no prune (WiR Dec 15 still upcoming).
  // 2026-12-15: no new owned rooms (AssemblyAI cal still empty); discover
  // 47/2; AGENDA REFRESH Olewave Dec 17 (h28m10v5) → STT Part 2 + OpenASR
  // Leaderboard (Meetup 317772135); NEW DuST 2027 Mar 1 Delft → scraped;
  // WiR still live tonight (prune after 8:30pm PT); later Olewave Dec 31 /
  // Jan+ still generic; AGI House Peptides still skip; skip AgentVerse
  // Winterhack / AgenticCon / PlatformCon / Murf falcon-jfni (ended).
  // 2026-12-16: no new owned rooms (AssemblyAI cal still empty); discover
  // 42/2; Women in Robotics (xzsffrdw) → pastEvents2026 after Dec 15
  // 8:30pm PT end; NEW Deepgram Intro to Voice Jan 13 2027 (cd364hjg) on
  // dana cal → scraped + Deepgram vendorEvents; X-MAS Santa still tonight;
  // Physical AI Lab jpasko0b still skip; later Olewave Dec 31 / Jan+ still
  // generic; AGI House Peptides still skip; skip Mission Control Hackathon
  // (z93jj7oa) / Ramp Harnesses / A Year in Voice dinner.
  // 2026-12-17: X-MAS Santa + Voice Mitte 2.0 → pastEvents2026; LiveKit
  // DevDay Luma city rooms renamed; no new owned rooms; discover 38/2.
  // 2026-12-18: no new owned rooms (AssemblyAI cal still empty); discover
  // 43/2; LiveKit × Moss (mossandlivekit) + Olewave STT Happy Hour
  // (h28m10v5) → pastEvents2026 after Dec 17 end; NEW Deepgram Retro
  // Gaming with Voice AI Jan 6 2027 (r2wpqpe0) on dana cal → scraped +
  // Deepgram vendorEvents; Intro to Voice Jan 13 + Agora NYC Jan 5 +
  // LiveKit DevDay + Twilio hackathon + DuST still tracked; Physical AI
  // Lab jpasko0b still skip; later Olewave Dec 31 / Jan+ still generic;
  // AGI House Peptides still skip; skip A Year in Voice (ended) / Mission
  // Control / AgentVerse Winterhack.
  // 2026-12-19: no commit (discover 39/2; Retro Gaming also on discover).
  // 2026-12-20: no commit (discover 35/2; calendars unchanged).
  // 2026-12-21: no new owned AssemblyAI rooms (cal still empty); discover
  // 35/2; NEW Deepgram Voice AI in Healthcare London Feb 18 2027 (741jgt75)
  // on Deepgram owned cal-qHEDltsO0Gr0WtD → scraped + Deepgram vendorEvents
  // (NiCE Cognigy co-host; Dec 3 fimimqjw ambient-scribing follow-on);
  // dana still Retro Gaming + Physical AI Lab Workshop 1 (skip) + Intro to
  // Voice; Agora NYC + LiveKit DevDay + Twilio hackathon + DuST still
  // tracked; skip Agora CES Conversational AI & Physical AI Mixer; later
  // Olewave Dec 31 / Jan+ still generic (Meetup still no forward dated
  // ASR agendas); AGI House Peptides still skip.
  // 2026-12-22: no new owned AssemblyAI rooms (cal still empty); discover
  // 36/2; Agora NYC Luma slug mdgb703u → agora-nyc-voice-ai-workshop-jan5
  // (404 on old slug; same Jan 5 Agent Studio + CLI room) → scraped +
  // Agora vendorEvents URL refresh; Deepgram London Healthcare + Retro
  // Gaming (on discover) + Intro to Voice + LiveKit DevDay + Twilio
  // hackathon + DuST still tracked; skip Agora CES mixer / Rime Off Mic /
  // Physical AI Lab / later Olewave generics; AGI House Peptides still skip.
];

/**
 * The full calendar the app renders: everything the refresh scrapes, plus the
 * hand-added invite-only events it can never reach. Downstream code should keep
 * consuming this — the split above is only about what the cron may overwrite.
 */
export const scheduledEvents: CalEvent[] = [...scrapedEvents, ...directSubmissions];

/**
 * Ongoing hosts/series with no single locked-in forward date as of the
 * research date. Check each source close to the month you're planning.
 */
export const recurringSeries: RecurringSeries[] = [
  {
    id: "ai-tinkerers-sf",
    name: "AI Tinkerers — San Francisco",
    category: "meetup",
    cadence:
      "Monthly — Sep 12 Agents Everywhere global hackathon has passed; watch sf.aitinkerers.org for the next demo night",
    location: "San Francisco",
    description:
      "Hands-on demo nights for engineers/founders building AI agents, voice agents, and coding agents. Recurring borrowed audience for an STT lightning talk.",
    sourceUrl: "https://sf.aitinkerers.org/",
    sourceLabel: "sf.aitinkerers.org",
  },
  {
    id: "ai-tinkerers-palo-alto",
    name: "AI Tinkerers — Palo Alto",
    category: "meetup",
    cadence: "Monthly",
    location: "Palo Alto",
    description: "Same demo-night format as the SF chapter, Peninsula-focused.",
    sourceUrl: "https://palo-alto.aitinkerers.org/",
    sourceLabel: "palo-alto.aitinkerers.org",
  },
  {
    id: "aicamp-sf",
    name: "AICamp — San Francisco",
    category: "meetup",
    cadence: "Monthly, hundreds of attendees",
    location: "SOMA / Mission Bay",
    description:
      "GenAI/LLM infra deep dives. Recent sessions covered agent evals and real-time voice AI — a regular borrowed room for streaming-STT talks.",
    sourceUrl: "https://www.aicamp.ai/event/events",
    sourceLabel: "aicamp.ai",
  },
  {
    id: "sfbay-ai",
    name: "SF AI (sfbay-ai)",
    category: "meetup",
    cadence: "Monthly",
    location: "San Francisco",
    description: "General AI/LLM/agentic-AI talks and workshops — scan each month’s agenda for speech/voice sessions.",
    sourceUrl: "https://www.meetup.com/sfbay-ai/",
    sourceLabel: "meetup.com/sfbay-ai",
  },
  {
    id: "sf-ai-llms-ml-developers",
    name: "SF AI/LLMs/ML Developers Group",
    category: "meetup",
    cadence: "Periodic full-day events",
    location: "San Francisco",
    description:
      'Ran an "Agents of Impact" full-day event — keynotes, architecture deep dives, and hands-on labs.',
    sourceUrl: "https://www.meetup.com/san-francisco-ai-llms/",
    sourceLabel: "meetup.com/san-francisco-ai-llms",
  },
  {
    id: "mlops-community-sf",
    name: "MLOps Community — San Francisco / Bay Area",
    category: "meetup",
    cadence: "Periodic mini-summits",
    location: "Bay Area",
    description:
      "ML/LLMOps engineering community; talks on autonomous systems and GenAI in production.",
    sourceUrl: "https://mlops.community/events/category/san-francisco/",
    sourceLabel: "mlops.community",
  },
  {
    id: "ai-automation-agents-founders",
    name: "AI, Automation & Agents — Founders and Builders",
    category: "meetup",
    cadence: "Biweekly",
    location: "Varies",
    description:
      "For founders/consultants/agency operators building AI workflows and agents; breaks into topic subgroups.",
    sourceUrl: "https://luma.com/u8fr1urm",
    sourceLabel: "luma.com",
  },
  {
    id: "ai-agents-for-business",
    name: "AI Agents for Business",
    category: "meetup",
    cadence: "Weekly mixers (Palo Alto) · monthly panels (SF)",
    location: "Palo Alto / San Francisco",
    description:
      "Agent-focused business and networking series — useful when the month’s theme tilts toward voice/CX agents.",
    sourceUrl: "https://luma.com/0fcptipy",
    sourceLabel: "luma.com",
  },
  {
    id: "aws-gen-ai-loft-sf",
    name: "AWS Gen AI Loft — San Francisco",
    category: "meetup",
    cadence: "Recurring — multiple sessions/month",
    location: "525 Market St, San Francisco",
    description:
      "Hands-on agent-building sessions (Bedrock, AgentCore, LangGraph); has hosted Gen AI Developer Day and Agents of Impact Summit. Watch for Amazon Connect / contact-center voice sessions.",
    sourceUrl:
      "https://aws.amazon.com/startups/lp/aws-gen-ai-loft-san-francisco",
    sourceLabel: "aws.amazon.com",
  },
  {
    id: "agi-house",
    name: "AGI House hackathons",
    category: "hackathon",
    cadence: "Very high frequency — reportedly up to 5 events/week",
    location: "Hillsborough, CA (their one physical house) + Bay Area partner venues",
    description:
      "80+ build-a-thons hosted historically (Lovable, Perplexity emerged from these); runs multiple/week with partners like OpenAI. Attendance is merit-based/invite-only. Sep 19 Voice AI Hackathon (Hume-sponsored) just passed — watch for the next AGI House voice-agent weekend.",
    sourceUrl: "https://luma.com/agi-house",
    sourceLabel: "luma.com/agi-house",
    watchNote:
      "Re-checked 2026-12-18: public Luma calendar cal-Lv1pgYv5ITFR4tC still lists only SF × MIT Hack Day: Peptides (Jan 23 2027) — skipped (not voice/agent DevRel). Voice AI Hackathon (Sep 19) + AI Debates (aidebates still 404) remain in pastEvents2026 for voice-format recurrence watch; no new AGI House voice rooms this pass.",
  },
  {
    id: "bay-area-voice-ai-happy-hours",
    name: "Bay Area Voice AI Happy Hours — Tech Share and Paper Reading",
    category: "meetup",
    cadence: "Every other Thursday, 6:30–8:30pm PT (Hacker Dojo + livestream)",
    location: "Hacker Dojo, Santa Clara, CA (hybrid)",
    description:
      "Olewave-hosted South Bay speech/audio engineering series — ASR, TTS, and full-duplex paper readings plus practitioner tech shares. Dec 3 ASR architecture / word-timestamps (kvy4s2rk) + Dec 17 STT Part 2 / OpenASR Architectures #002 (h28m10v5) → pastEvents2026; later placeholders on Hacker Dojo cal-gb38HjVUndfwrwb (Dec 31, Jan+) stay watch-only until agendas confirm.",
    sourceUrl: "https://www.meetup.com/bay-area-voice-ai-happy-hours/",
    sourceLabel: "meetup.com",
    watchNote:
      "Re-checked 2026-12-18. Luma series on Hacker Dojo cal-gb38HjVUndfwrwb: kvy4s2rk Dec 3 + h28m10v5 Dec 17 → pastEvents2026 (Meetup 317772135 was In-House Speech-to-Text: Architectures #002 — STT Part 2 + OpenASR). 9l4oz604 Dec 31 / 62azy38k Jan 14 / e1lujrgl Jan 28 still generic “Paper Reading and Tech Share” placeholders without a dated tech-share topic (Meetup has no forward dated agendas beyond Dec 17). Prefer Meetup + event/get before promoting a later date into scrapedEvents.",
  },
  {
    id: "lablab-ai-hackathons",
    name: "lablab.ai hackathon calendar",
    category: "hackathon",
    cadence: "Continuous, themed hackathons",
    location: "Hybrid — online + occasional Bay Area on-site",
    description:
      "Runs continuous themed hackathons (recent: ExecuTorch/Qualcomm x Meta on-site in SF). Owned AssemblyAI Voice Agent Hackathon (Sep 1–30) ended — in pastEvents2026; watch lablab.ai for the next voice-agent theme.",
    sourceUrl: "https://lablab.ai/ai-hackathons",
    sourceLabel: "lablab.ai",
  },
  {
    id: "anthropic-build-days",
    name: "Anthropic-sponsored build days",
    category: "hackathon",
    cadence: "Periodic — Sep 19 San Francisco | Claude Fable 5.1 Build Day has passed; watch anthropic.com/events for the next one",
    location: "San Francisco",
    description:
      'Periodic in-person builder days (e.g. "Claude Opus 4.8 Build Day," ~300 founders). Check anthropic.com/events for the next one.',
    sourceUrl: "https://www.anthropic.com/events",
    sourceLabel: "anthropic.com",
  },
  {
    id: "voice-ai-space",
    name: "Voice AI Space",
    category: "meetup",
    cadence: "Global mixers + city meetups — no single locked cadence",
    location: "San Francisco / NYC / London / remote",
    description:
      "Community calendar dedicated to voice AI (voiceaispace.com/events). SF mixers, Vapi-hosted Voice AI Live sessions, and competitor dinners surface here first — check weekly.",
    sourceUrl: "https://www.voiceaispace.com/events",
    sourceLabel: "voiceaispace.com",
    watchNote:
      "Re-checked 2026-12-18 (PST): Discover 43/2 pages. LiveKit × Moss (mossandlivekit) + Olewave STT Happy Hour (h28m10v5) → pastEvents2026 after Dec 17 ends. NEW Deepgram Retro Gaming with Voice AI Jan 6 2027 (r2wpqpe0) on dana cal. Deepgram Intro to Voice Jan 13 2027 (cd364hjg) + Agora Voice AI Workshop NYC Jan 5 2027 + DuST Mar 1 2027 still tracked. LiveKit cal now only DevDay city rooms livekit-devday-sf / livekit-devday-london. Deepgram owned cal empty; dana lists Retro Gaming (r2wpqpe0) + Physical AI Lab Workshop 1 (jpasko0b — skip) + Intro to Voice (cd364hjg). Cartesia / Backchannel / Vapi / AssemblyAI / voiceaispace / Voice Mitte owned public cals empty; Agora owned cal still mdgb703u. Twilio Voice AI Hackathon tracked through Jan 25 2027. Skip A Year in Voice (7o7gs096 — ended Dec 17 hospitality) + Mission Control Hackathon (z93jj7oa) + Ramp Harnesses + ElevenLabs Anti Jet-Lag Club Madrid / Store Eleven NRF. kkgr2uqe still 404. Speechmatics WiT xqndyvrv / Murf 5f4d2nvf / Rime Prism 9q4bvnmt / stale Vapi Social vapi-pjzk still 404. Voice AI Day city mixers still skipped. Ahead: Agora NYC Jan 5 + Retro Gaming Jan 6 + Intro to Voice Jan 13 + LiveKit DevDay / Twilio Manchester Jan 14 2027 + DuST Mar 1 2027. Skip Telnyx / HLTH / Cartesia Agent's Table + Coffee CARTesia + Agent Soundcheck karaoke / ElevenCreative After Hours SF+LA+Sydney+Delhi / Art Basel mixer / Voice Researchers Poker Night (the-r68t Jan 13 2027) / Vapi dinner+afterparty / Great Business Bake Off / Agent Factories drinks / Vercel Sleigh the Backlog / Murf Falcon India masterclass (ended) / Sierra Summit / Wispr SPC / Vertical Agent Meetup / NANDA HAL / ElevenLabs LATAM + Seoul / Adopt AI Paris / CES/NRF 2027 booths / Voice Connect Dubai / Cashfree×Sarvam / Women in AI Beyond the Prompt (past) / Agent Wars / EliseAI Building with Jev / Durable Agents Hack Day Diagrid / Physical AI Lab jpasko0b / Voxel51×Deepgram Physical AI Mar/Jul 2027 / Agora Physical AI Hackathon Korea / Postman×Anthropic Jan 29 / AgentVerse Winterhack Finch.AI / AgenticCon SF / PlatformCon SF / Cloudflare × Polylane / LangChain Persistent Agents / workshops.deepgram.com LevelUp + Evolve portal rows / deepgram.com/events Evolve Manila + LF Health Agents Forum Nashville / OffScript + Beacon Hacks Jan 30 2027 / HackStorm Physical AI Jan 15–17 / the-audio-layer + a05j8jv0 year traps. Beyond the Cloud still 404.",
  },
];

export const pastEvents2026: PastEvent[] = [
  {
    id: "bay-area-voice-ai-happy-hour-asr-architecture-dec17-2026",
    name: "Bay Area Voice AI Happy Hour — In-House STT Architecture (Part 2) & OpenASR Models",
    dateLabel: "Dec 17",
    location: "Hacker Dojo, Santa Clara, CA (hybrid)",
    note: "Olewave / Hacker Dojo STT Part 2 architecture + OpenASR Leaderboard meetup (luma.com/h28m10v5; Meetup 317772135 Architectures #002; ended Dec 17 8:30pm PT / Dec 18 04:30 UTC) — kept for Bay Area pure-ASR engineering series recurrence watch after Dec 3 (kvy4s2rk); same calendar day as LiveKit × Moss (also → pastEvents2026); later Dec 31 / Jan+ placeholders stay watch-only until agendas confirm",
  },
  {
    id: "livekit-moss-built-with-moss-realtime-agents-dec2026",
    name: "Built with Moss: Building Real-Time AI Agents with LiveKit + Moss",
    dateLabel: "Dec 17",
    location: "Online (Zoom)",
    note: "LiveKit × Moss realtime voice-agent infrastructure webinar (luma.com/mossandlivekit; ended Dec 17 10am PT / Dec 17 18:00 UTC) — kept for LiveKit Agents education cadence / Moss partnership recurrence watch ahead of DevDay 2027 Jan 14; same calendar day as Olewave STT Happy Hour (also → pastEvents2026)",
  },
  {
    id: "deepgram-call-santa-phone-line-sf-dec2026",
    name: "X-MAS PARTY: Leave with Custom Santa Phone Number",
    dateLabel: "Dec 16",
    location: "Deepgram SF Collab Hub, 505 Howard St Suite 100, San Francisco",
    note: "Deepgram Collab Hub holiday phone-agent build night with dialable Santa line (luma.com/rbaf0352; ended Dec 16 8pm PT / Dec 17 04:00 UTC) — kept for Deepgram Collab Hub phone voice-agent education cadence recurrence watch after Level Up Dec 8 + ahead of Retro Gaming Jan 6 (r2wpqpe0) + Intro to Voice Jan 13 2027 (cd364hjg); same calendar day as Voice Mitte 2.0 Berlin (also → pastEvents2026)",
  },
  {
    id: "voice-mitte-2-berlin-ai-coustics-distil-parloa-dec2026",
    name: "Voice Mitte 2.0 — ai-coustics × distil labs × Parloa (Berlin)",
    dateLabel: "Dec 16",
    location: "distil labs office, Schönhauser Allee 10-11, 10119 Berlin",
    note: "Second Voice Mitte monthly Berlin voice/audio builder evening with ai-coustics × distil labs × Parloa (luma.com/k27039x5; ended Dec 16 9:30pm CET / Dec 16 19:30 UTC) — kept for EU voice-agent / CX-agent meetup-series recurrence watch after Voice Mitte 1.0 Nov 5; densest EU builder signal this window ahead of DuST Mar 1 2027",
  },
  {
    id: "deepgram-women-in-robotics-talking-robot-sf-dec2026",
    name: "Women in Robotics × Deepgram — Talking Cardboard Robot",
    dateLabel: "Dec 15",
    location: "Deepgram SF Collab Hub, 505 Howard St Suite 100, San Francisco",
    note: "Women in Robotics × Deepgram Collab Hub talking-cardboard-robot build on Deepgram Voice Studio plus Physical AI Lab preview (luma.com/xzsffrdw; ended Dec 15 8:30pm PT / Dec 16 04:30 UTC) — kept for Deepgram Collab Hub physical-AI + speech partnership / beginner voice-product mindshare recurrence watch ahead of Intro to Voice Jan 13 2027 (cd364hjg) + Physical AI Lab Workshop 1 Jan 12 (jpasko0b — still skip)",
  },
  {
    id: "eliseai-assemblyai-voice-ai-stack-nyc-dec2026",
    name: "The Voice AI Stack: Building with EliseAI & AssemblyAI",
    dateLabel: "Dec 10",
    location: "New York, NY (Manhattan)",
    note: "Owned AssemblyAI × EliseAI NYC voice-stack panel with AssemblyAI Head of Realtime Research on Tour Intelligence / STT-3.7 / full-duplex (luma.com/q8a12kv3; ended Dec 10 9pm ET / Dec 11 02:00 UTC) — kept for owned AssemblyAI × contact-center voice-product education recurrence watch; same calendar day as Agora Full-Duplex Session 2 (also → pastEvents2026)",
  },
  {
    id: "agora-backchannel-full-duplex-voice-ai-session2-dec2026",
    name: "Full-Duplex Voice AI Online Meetup w/ Backchannel · Session 2",
    dateLabel: "Dec 10",
    location: "Discord (Backchannel / Agora)",
    note: "Agora Backchannel Discord Session 2 on full-duplex model training/evals with AveraLabs / BeSimple AI / TurnBench (luma.com/7vfcrf7v; ended Dec 10 11am PT) — kept for Agora×Backchannel full-duplex education series recurrence watch after Session 1 Dec 7",
  },
  {
    id: "agora-scaling-voice-ai-nyc-dec9",
    name: "From Prototype to Production: Scaling Voice AI — Agora (NYC)",
    dateLabel: "Dec 9",
    location: "New York, NY (Manhattan)",
    note: "Agora Scaling Voice AI evening during AI Summit New York (luma.com/agora-ai-summit-nyc; ended Dec 9 9pm ET / Dec 10 01:30 UTC) — kept for Agora Scaling Voice AI series recurrence watch after Lisbon Nov 10; same NYC evening as Vapi×LangChain After hours (also → pastEvents2026)",
  },
  {
    id: "vapi-ai-summit-nyc-after-hours",
    name: "THE AI SUMMIT — After hours (Vapi × LangChain)",
    dateLabel: "Dec 9",
    location: "Nittis Italian Restaurant, 523 9th Ave, New York, NY",
    note: "Vapi×LangChain AI Summit New York after-hours at Nittis with realtime voice-agent production talks (luma.com/ai-summit-ny-after-hours; ended Dec 9 8:30pm ET / Dec 10 01:30 UTC) — kept for Vapi NYC hospitality / agent-evals distribution recurrence watch alongside Agora Scaling same evening",
  },
  {
    id: "deepgram-vapi-level-up-phone-agent-sf-dec2026",
    name: "Level Up Your Phone Agent — Deepgram × Vapi × n8n",
    dateLabel: "Dec 8",
    location: "Deepgram SF Collab Hub, 505 Howard St Suite 100, San Francisco",
    note: "Deepgram × Vapi × n8n SF Collab Hub phone-agent build night with tool-calling / n8n workflow stations (luma.com/8230c4ud; ended Dec 8 9pm PT) — kept for Deepgram×Vapi Bay Area phone-agent education cadence recurrence watch after Nov 17 workshop + ahead of Collab Hub Dec 15–16",
  },
  {
    id: "cartesia-managed-agents-webinar-dec2026",
    name: "[Webinar] Introducing Managed Agents — Cartesia",
    dateLabel: "Dec 8",
    location: "Online (Cartesia)",
    note: "Cartesia Managed Agents product webinar packaging STT/LLM/TTS + interruption/turn-taking for voice agents (luma.com/94y4it1j; ended Dec 8 11am PT) — kept for Cartesia managed voice-agent platform launch / education recurrence watch alongside NeurIPS After Hours same calendar day",
  },
  {
    id: "agora-backchannel-full-duplex-voice-ai-session1-dec2026",
    name: "Full-Duplex Voice AI Online Meetup w/ Backchannel · Session 1",
    dateLabel: "Dec 7",
    location: "Discord (Backchannel / Agora)",
    note: "Agora Backchannel Discord technical Session 1 on shipping full-duplex voice AI — Agora research + Fish Audio + Oruk on speech-to-speech vs cascaded pipelines (luma.com/ncipxr44; ended Dec 7 9pm PT) — kept for Agora×Backchannel full-duplex / realtime conversational-AI education series recurrence watch ahead of Session 2 Dec 10",
  },
  {
    id: "cartesia-neurips-after-hours-sydney-dec2026",
    name: "Cartesia x NeurIPS: After Hours",
    dateLabel: "Dec 8",
    location: "Darling Harbour / near ICC Sydney, Sydney, Australia",
    note: "Cartesia NeurIPS Sydney rooftop after-hours with Cartesia research (H-net / Mamba) plus frontier-lab researchers framed around realtime voice AI (luma.com/cartesia-jic4; ended Dec 8 8pm–12am AEDT / Dec 8 13:00 UTC) — kept for Cartesia NeurIPS research/voice hospitality + competitive mindshare recurrence watch; Managed Agents webinar same calendar day also → pastEvents2026",
  },
  {
    id: "deepgram-student-night-build-with-voice-ai-sf-dec2026",
    name: "Build with Voice AI: Deepgram Student Night",
    dateLabel: "Dec 4",
    location: "Deepgram SF Collab Hub, 505 Howard St, San Francisco",
    note: "Deepgram-owned SF student voice-API build night with internship pipeline (luma.com/deepgram-1vir; ended Dec 4 8pm PT) — kept for Deepgram Collab Hub early-career / student voice-builder recruiting + API mindshare recurrence watch",
  },
  {
    id: "antler-sf-after-dark-v2-building-with-voice",
    name: "Antler SF After Dark V2: Building with Voice",
    dateLabel: "Dec 3",
    location: "Antler SF office, San Francisco",
    note: "Antler × ElevenLabs SF after-hours voice-agent build session (luma.com/antlerus-fd0t; ended Dec 3 10pm PT) — kept for Antler/ElevenLabs Bay Area builder-education recurrence watch after VapiCon week",
  },
  {
    id: "bay-area-voice-ai-happy-hour-asr-architecture-dec2026",
    name: "Bay Area Voice AI Happy Hour — In-House ASR Architecture & Word Timestamps",
    dateLabel: "Dec 3",
    location: "Hacker Dojo, Santa Clara, CA",
    note: "Olewave / Hacker Dojo ASR architecture + word/phone-level timestamp paper meetup (luma.com/kvy4s2rk; ended Dec 3 8:30pm PT) — kept for Bay Area pure-ASR engineering series recurrence watch; Dec 17 follow-on (h28m10v5 Architectures #002) also → pastEvents2026; later Dec 31 / Jan+ placeholders stay watch-only until agendas confirm",
  },
  {
    id: "deepgram-voice-ai-healthtech-london-dec3",
    name: "Voice AI in HealthTech: The Future of Ambient Intelligence",
    dateLabel: "Dec 3",
    location: "London, United Kingdom",
    note: "Deepgram London ambient-clinical Voice AI industry session (luma.com/fimimqjw; ended Dec 3 8:30pm GMT) — kept for Deepgram London healthcare / ambient-STT programme recurrence watch; Feb 18 2027 follow-on Voice AI in Healthcare voice-agents session (741jgt75) now tracked in scheduledEvents",
  },
  {
    id: "deepgram-reinvent-startup-plaza-demos",
    name: "Deepgram hands-on demos @ AWS Startup Plaza",
    dateLabel: "Dec 2–3",
    location: "Caesars Forum, Upper Plaza, Las Vegas, NV",
    note: "Deepgram Startup Plaza hands-on voice demos during AWS re:Invent (deepgram.com/events/aws-reinvent; Dec 2 11:30am–3pm PT + Dec 3 8am–12pm PT windows ended) — kept for Deepgram×AWS builder-touchpoint / re:Invent recurrence watch after AIM382-S + Speak Easy",
  },
  {
    id: "elevenlabs-reinvent-2026-booth-meetings",
    name: "Meet with ElevenLabs at re:Invent 2026",
    dateLabel: "Dec 1–3",
    location: "The Venetian, Las Vegas | Booth 2030",
    note: "ElevenLabs AWS re:Invent booth 2030 meetings on voice agents / customer-support voice (elevenlabs.io/events/reinvent-2026; through Dec 3) — kept for ElevenLabs re:Invent distribution / booth recurrence watch alongside Deepgram Startup Plaza",
  },
  {
    id: "agora-cartesia-voice-ai-mixer-reinvent-dec2026",
    name: "Voice AI Mixer | AWS re:Invent 2026 — Agora × Cartesia × PingCAP",
    dateLabel: "Dec 2",
    location: "Las Vegas, NV",
    note: "Agora × Cartesia × PingCAP re:Invent Voice AI hospitality mixer (luma.com/voice-ai-mixer-awsreinvent; ended Dec 2 10pm PT) — kept for Agora×Cartesia co-distribution / re:Invent voice-builder hospitality recurrence watch after Speak Easy + Super Car-tesia",
  },
  {
    id: "twilio-speechmatics-conversations-ai-era-london-dec2026",
    name: "Conversations in the AI era | Builder Community Meetup | London",
    dateLabel: "Dec 2",
    location: "London, United Kingdom",
    note: "Twilio London builder meetup hosted with Speechmatics + Voice AI Space (luma.com/9xwcwwxz; ended Dec 2 9pm GMT) — kept for Speechmatics×Twilio London co-distribution / UK Conversations series recurrence watch ahead of Manchester Jan 14 2027",
  },
  {
    id: "deepgram-open-mic-demo-night-sf-dec2026",
    name: "Open Mic: Demo Night with Deepgram",
    dateLabel: "Dec 1",
    location: "Deepgram SF Collab Hub, 505 Howard St Suite 100, San Francisco",
    note: "Deepgram SF Collab Hub open-mic voice-AI demo night (luma.com/rknv0ow1; ended Dec 1 9pm PT) — same evening as Speak Easy Vegas; kept for Deepgram SoMa builder-mindshare / open-mic cadence recurrence watch ahead of Student Night Dec 4 + Level Up Dec 8",
  },
  {
    id: "deepgram-speak-easy-reinvent-krisp-twilio-dec2026",
    name: "Deepgram Speak Easy | Co-hosted by Krisp & Twilio",
    dateLabel: "Dec 1",
    location: "Allē Lounge on 66, 111 Resorts World Ave, Las Vegas, NV",
    note: "Deepgram × Krisp × Twilio re:Invent speakeasy lounge (luma.com/reinvent-speak-easy; ended Dec 1 9pm PT) — kept for Deepgram×Twilio re:Invent hospitality / competitive distribution recurrence watch after AIM382-S + owned Topgolf",
  },
  {
    id: "cartesia-reinvent-super-car-tesia-dec2026",
    name: "Re:Invent Super Car-tesia",
    dateLabel: "Dec 1",
    location: "Las Vegas, NV (closed track)",
    note: "Cartesia re:Invent morning supercar + realtime voice demo hospitality (luma.com/dztqp1c4; ended Dec 1 1pm PT) — kept for Cartesia executive / voice-AI mindshare recurrence watch alongside Agora×Cartesia mixer Dec 2",
  },
  {
    id: "pyannoteai-speaker-intelligence-voice-ai-labs-webinar-dec2026",
    name: "From raw recordings to training-ready clips: speaker intelligence for Voice AI labs",
    dateLabel: "Dec 1",
    location: "Online (Livestorm)",
    note: "pyannoteAI speaker-intelligence webinar for STT/TTS/S2S training data (app.livestorm.co/pyannote-ai/voice-ai-training-data; ended Dec 1 8:35am PT) — kept for diarization / audio-intel DevRel webinar recurrence watch",
  },
  {
    id: "assemblyai-reinvent-voice-ai-happy-hour-topgolf-2026",
    name: "re:Invent Voice AI Happy Hour @ Topgolf",
    dateLabel: "Nov 30",
    location: "Topgolf Las Vegas at MGM Grand — Level 2 Birdie Lounge",
    note: "Owned AssemblyAI re:Invent Voice AI happy hour (luma.com/m6gcrmm7; hosts AssemblyAI + Vapi Events + Bluejay; ended Nov 30 9pm PT) — night before Deepgram Speak Easy; kept for owned re:Invent hospitality / competitive distribution recurrence watch",
  },
  {
    id: "deepgram-reinvent-aim382-voice-agent-breakout",
    name: "End-to-end voice agents with AWS & Deepgram (AIM382-S)",
    dateLabel: "Nov 30",
    location: "Wynn/Encore, AIM382-S, Las Vegas, NV",
    note: "Deepgram AWS re:Invent silent breakout AIM382-S (deepgram.com/events/aws-reinvent; ended Nov 30 12:30pm PT) — live end-to-end voice agent on Deepgram Voice Agent API + Bedrock; kept for Deepgram×AWS builder-education / re:Invent recurrence watch ahead of Startup Plaza Dec 2–3",
  },
  {
    id: "elevenlabs-chatbot-summit-amsterdam-2026",
    name: "ElevenLabs @ Chatbot Summit Amsterdam",
    dateLabel: "Nov 26",
    location: "Mövenpick Hotel Amsterdam City Centre, Amsterdam",
    note: "ElevenLabs GTM keynote “From Chat to Voice” (Leander Zapheriou) at Chatbot Summit Amsterdam Nov 25–26 — kept for EU CX / conversational-AI conference + ElevenLabs voice-agent distribution recurrence watch",
  },
  {
    id: "rasa-founding-builders-voice-agent-hackathon-paris",
    name: "Rasa Founding Builders — Voice Agent Hackathon (Paris)",
    dateLabel: "Nov 24",
    location: "Paris, France",
    note: "Rasa invite-gated one-day Founding Builders voice-agent hackathon (luma.com/rasa-w23d; ended Nov 24 9pm CET / 20:00 UTC) — kept for CX / enterprise voice-agent builder-hackathon recurrence watch after Nov 3 NYC workshop",
  },
  {
    id: "speech-to-ship-hackathon-sf-nov2026",
    name: "Speech to Ship Hackathon: Speak It, Build It, Ship It.",
    dateLabel: "Nov 20",
    location: "Emergent HQ, San Francisco",
    note: "Willow × Emergent × You.com SF speech-first app hackathon (luma.com/1netrne6; ended Nov 20 8pm PT) — kept for Bay Area dictation-STT / speech-input hackathon recurrence watch",
  },
  {
    id: "bolna-symphony-india-voice-ai-ecosystem-2026",
    name: "Symphony 2026: India's Voice AI Ecosystem (Bolna)",
    dateLabel: "Nov 20",
    location: "The Lalit Ashok, Bengaluru, India",
    note: "Bolna India Voice AI ecosystem conference (~1,000; Deepgram/Cartesia/Google Cloud/OpenAI/Plivo partners; bolna.ai/symphony) — ended Nov 20; kept for India voice-AI developer/operator conference + Deepgram partner-distribution recurrence watch",
  },
  {
    id: "deepgram-sagemaker-vpc-voice-agent-webinar-nov18",
    name: "A voice agent that sounds human and stays in your VPC — Deepgram × AWS",
    dateLabel: "Nov 18",
    location: "Online (Deepgram × AWS webinar)",
    note: "Deepgram-led SageMaker VPC voice-agent webinar with AWS (Think-Live + Flux STT/TTS; Pipecat-on-ECS guidance) — ended Nov 18 12pm PT; kept for Deepgram×AWS builder-education / re:Invent AIM382-S follow-on recurrence watch",
  },
  {
    id: "elevenlabs-elevenagents-hackathon-london-nov2026",
    name: "ElevenAgents Hackathon London",
    dateLabel: "Nov 17–18",
    location: "The Bike Shed, Shoreditch, London",
    note: "ElevenLabs first partner + customer ElevenAgents hackathon (~120 seats; Day 2 live agent build) — ended Nov 18; kept for EU ElevenAgents hackathon / Certified Partner cadence recurrence watch",
  },
  {
    id: "assemblyai-parallel-build-night-voice-agent-sf-nov2026",
    name: "Build Night: Parallel × AssemblyAI",
    dateLabel: "Nov 17",
    location: "San Francisco, CA",
    note: "Owned AssemblyAI × Parallel SF realtime voice-agent build night (luma.com/5b3cjgix; ended Nov 17 8:30pm PT) — same evening as Deepgram×Vapi / OpenRouter×ElevenLabs / EliseAI×OpenAI Nov 17 QUINT — kept for owned Bay Area Voice Agent API build-night cadence / competitive-stack recurrence watch",
  },
  {
    id: "deepgram-vapi-phone-voice-agent-workshop-sf",
    name: "Build Your First Phone Voice Agent — Deepgram × Vapi Workshop",
    dateLabel: "Nov 17",
    location: "Deepgram SF Collab Hub, 505 Howard St Suite 100, San Francisco",
    note: "Deepgram × Vapi hands-on phone voice-agent workshop at Deepgram SoMa hub (luma.com/deepgram-2jm5; ended Nov 17 9pm PT) — strongest near-term Bay Area Deepgram×Vapi developer-education signal after Speak '26 / VapiCon — kept for Deepgram×Vapi co-distribution / phone-agent workshop recurrence watch",
  },
  {
    id: "openrouter-elevenlabs-in-production-sf",
    name: "In Production: OpenRouter × ElevenLabs",
    dateLabel: "Nov 17",
    location: "San Francisco, CA",
    note: "OpenRouter × ElevenLabs production voice/audio showcase (luma.com/wvw8xwsi; ended Nov 17 8pm PT) during Nov 17 SF QUINT — kept for ElevenLabs Bay Area TTS / voice-product shipping-room recurrence watch",
  },
  {
    id: "eliseai-openai-gpt-live-1-voice-agents-sf",
    name: "Inside GPT‑Live‑1: Building Voice Agents with EliseAI and OpenAI",
    dateLabel: "Nov 17",
    location: "San Francisco, CA (China Basin)",
    note: "EliseAI × OpenAI full-duplex GPT‑Live‑1 production voice-agent panel (luma.com/2cbcy58l; ended Nov 17 9pm PT) — kept for OpenAI realtime-voice / full-duplex engineering-room recurrence watch",
  },
  {
    id: "agora-voice-ai-workshop-nyc-nov17",
    name: "Agora × Google DeepMind: Gemini Voice AI Workshop | NYC",
    dateLabel: "Nov 17",
    location: "New York, NY",
    note: "Agora × Google DeepMind Gemini Voice AI Workshop NYC (luma.com/voiceai-workshop-nyc-nov17; ended Nov 17 8:30pm ET) — kept for Agora × Gemini Live realtime voice-agent workshop series recurrence watch ahead of NYC Scaling Dec 9",
  },
  {
    id: "vexohacks-ai-wearables-hackathon-yc-sf",
    name: "VexoHacks: An AI Wearables Hackathon",
    dateLabel: "Nov 14",
    location: "Y Combinator, San Francisco",
    note: "One-day Vexo wearables hackathon at YC with explicit Voice / Vision / Ambient tracks + ElevenLabs sponsorship (luma.com/chgfm6ec; ended Nov 14 9pm PT) — kept for Bay Area wearable-voice / speech-input hackathon recurrence watch",
  },
  {
    id: "do-not-disturb-phone-use-hackathon-sf-nov2026",
    name: "Do Not Disturb Hackathon x Phone Use",
    dateLabel: "Nov 13",
    location: "San Francisco, CA (Mid-Market)",
    note: "Exit 1 × Bond AI / Phone Use one-day phone-agent hackathon with ElevenLabs prize credits (luma.com/advrricd; ended Nov 13 7:30pm PT) — kept for Bay Area phone-use / voice-agent hackathon recurrence watch after VapiCon week",
  },
  {
    id: "multimodal-ai-education-hackathon-snowflake-2026",
    name: "Multi-Modal AI for Education Hackathon @ Snowflake — Beta Fund × Epic",
    dateLabel: "Nov 13",
    location: "Snowflake Silicon Valley AI Hub, Menlo Park, CA",
    note: "Beta Fund × Epic multimodal education hackathon with explicit Voice & Audio Tutors track (luma.com/beta-3ue5; ended Nov 13 5:30pm PT) — kept for Bay Area multimodal-audio / STT education-hack recurrence watch",
  },
  {
    id: "vapicon-2026",
    name: "VapiCon 2026 — The Frontier Voice AI Summit",
    dateLabel: "Nov 11–12",
    location: "Festival Pavilion, Fort Mason, San Francisco",
    note: "Dedicated voice-AI summit (~1,200; Deepgram diamond sponsor; Cartesia CEO + AssemblyAI Dylan Fox on roster; luma.com/vapi-9sdp ended Nov 12 5pm PT) — kept for annual flagship Bay Area voice-agent conference recurrence watch",
  },
  {
    id: "ai-engineer-code-summit-2026",
    name: "AI Engineer Code Summit 2026",
    dateLabel: "Nov 10–12",
    location: "Hilton San Francisco Union Square, San Francisco",
    note: "AI Engineer code/engineering conference same SF week as VapiCon (ai.engineer/code/2026) — kept for annual Bay Area agent-builder conference recurrence / calendar-conflict watch",
  },
  {
    id: "cerebral-valley-summit-2026",
    name: "Cerebral Valley AI Summit — San Francisco",
    dateLabel: "Nov 12",
    location: "San Francisco (invite-only)",
    note: "Invite-only Cerebral Valley AI Summit during VapiCon / AI Engineer Code Summit week (cerebralvalley.com) — kept for annual SF invite-only builder-summit recurrence watch",
  },
  {
    id: "elevenlabs-summit-new-york-2026",
    name: "ElevenLabs Summit — New York",
    dateLabel: "Nov 11",
    location: "Lincoln Center, New York, NY",
    note: "ElevenLabs flagship NYC summit (elevenlabs.io/summit/new-york; Interaction Engine / ElevenAgents Memory+Routines / Scribe v3 announcements) — kept for annual Summit hub recurrence watch vs VapiCon SF week competitive coverage",
  },
  {
    id: "cartesia-multimodal-research-first-look-sf",
    name: "First Look: Multimodal Research with Cartesia",
    dateLabel: "Nov 10",
    location: "San Francisco, CA (Marina District)",
    note: "Cartesia invite-gated SF multimodal / voice-model first-look evening (luma.com/xrj6gzm2) during AI Engineer Code Summit week — kept for Bay Area Cartesia product-preview / TTS mindshare recurrence watch",
  },
  {
    id: "agora-scaling-voice-ai-lisbon-nov10",
    name: "From Prototype to Production: Scaling Voice AI — Agora (Lisbon)",
    dateLabel: "Nov 10",
    location: "Bairro Alto, Lisbon, Portugal",
    note: "Agora Convo AI World Lisbon Scaling Voice AI evening during Web Summit week (luma.com/wqg33o39) — kept for Agora Scaling Voice AI series recurrence watch ahead of NYC Dec 9 (agora-ai-summit-nyc)",
  },
  {
    id: "vapi-side-quest-hotline-hackathon-sf",
    name: "Side Quest Hotline Vapi Hackathon",
    dateLabel: "Nov 9",
    location: "Vapi HQ, 150 Spear St, San Francisco",
    note: "Build Club × Vapi voice-agent hackathon with Deepgram as speech-AI / prize partner (luma.com/buildclub-lugq) — kept for Bay Area competitive voice-hack / Deepgram×Vapi co-distribution recurrence watch ahead of VapiCon week",
  },
  {
    id: "decagon-accel-voice-audio-research-night-sf",
    name: "Voice & Audio Research Night by Decagon × Accel",
    dateLabel: "Nov 9",
    location: "Decagon HQ, San Francisco (Yerba Buena)",
    note: "Decagon × Accel SF speech/voice-model research evening with Meta + Cartesia (luma.com/j3ddfdsw) — kept for Bay Area speech-research / contact-center voice partner-night recurrence watch",
  },
  {
    id: "assemblyai-voice-hackathon-week-hack-into-speech-oct2026",
    name: "Voice hackathon week: Hack into speech",
    dateLabel: "Oct 27–Nov 7",
    location: "Online (Discord)",
    note: "Owned AssemblyAI TTS / voice-product hackathon week (luma.com/msrwwjby; ended Nov 7 11am PT) — kept for owned online TTS hackathon cadence / recurrence planning",
  },
  {
    id: "voice-agents-forum-2026",
    name: "Voice Agents Forum",
    dateLabel: "Nov 5",
    location: "Digital Jungle SF, 972 Mission St, San Francisco",
    note: "AAIF Community one-day production voice-agent forum (luma.com/voiceagentssf) with Deepgram DevRel + Cartesia / LiveKit / Coval / Telnyx on roster — kept for annual Bay Area flagship voice-agent conference recurrence watch ahead of VapiCon week",
  },
  {
    id: "voice-mitte-1-berlin-voice-ai-production",
    name: "Voice Mitte 1.0: Voice AI in production — ai-coustics × telli (Berlin)",
    dateLabel: "Nov 5",
    location: "Berlin, Germany",
    note: "First Voice Mitte monthly Berlin voice/audio builder evening (luma.com/th6h5ufn) — kept for EU voice-agent meetup-series recurrence watch",
  },
  {
    id: "gradium-coval-speakeasy-voice-agents-paris",
    name: "Speakeasy: Voice agents, after hours — Gradium × Coval",
    dateLabel: "Nov 5",
    location: "Paris, France",
    note: "Gradium × Coval Paris voice-agent build/eval evening (luma.com/wszf3b7v) — kept for EU voice-agent partner-night recurrence watch",
  },
  {
    id: "speechmatics-roark-voice-ai-improvement-loop-london",
    name: "Better Every Call? Building the Voice AI Improvement Loop — Speechmatics × Roark",
    dateLabel: "Nov 5",
    location: "London, United Kingdom",
    note: "Speechmatics × Roark London production voice-agent improvement-loop evening (luma.com/c0iiab0e) — kept for Speechmatics London builder-night cadence / STT competitive recurrence watch",
  },
  {
    id: "coval-cloudflare-production-voice-ai-sf",
    name: "Building Voice AI That Holds Up in Production: Coval × Cloudflare",
    dateLabel: "Nov 3",
    location: "Cloudflare SF, 101 Townsend St, San Francisco",
    note: "Coval × Cloudflare production voice-agent reliability evening (luma.com/iq4hna2x) — kept for Bay Area voice-eval / production-ops partner-night recurrence watch",
  },
  {
    id: "rasa-agent-factory-voice-masterclass-nyc",
    name: "Build an Agent Factory with OpenAI’s Agents API and Rasa Mantle",
    dateLabel: "Nov 3",
    location: "The Assembly, 2 Park Ave, New York, NY",
    note: "Rasa NYC customer-service voice-agent workshop (luma.com/56nl6dpz) — kept for CX voice-agent / Rasa Mantle builder-workshop recurrence watch ahead of Paris Founding Builders Nov 24",
  },
  {
    id: "sane-2026-speech-audio-northeast",
    name: "SANE 2026 — Speech and Audio in the Northeast",
    dateLabel: "Oct 30",
    location: "Thomas Tull Concert Hall (MIT W18), 201 Amherst St, Cambridge, MA",
    note: "One-day MIT Northeast speech/audio research workshop (saneworkshop.org/sane2026) — kept for annual East Coast ASR / audio-ML research recurrence watch",
  },
  {
    id: "deepgram-speak-26",
    name: "Deepgram Speak '26",
    dateLabel: "Oct 29",
    location: "The Aviary, 135 Fourth St Ste 4000, San Francisco",
    note: "Deepgram flagship one-day SF voice-AI conference (deepgram.com/speak) with Vapi/Daily-Pipecat/Twilio/Cresta/Sierra/Coval/AWS on roster — kept for annual competitive ecosystem-map / Speak recurrence watch; same calendar day as owned Text-to-Screech",
  },
  {
    id: "assemblyai-text-to-screech-tts-launch-oct29-2026",
    name: "Text-to-Screech: Haunted TTS Launch Event",
    dateLabel: "Oct 29",
    location: "San Francisco, CA (Financial District)",
    note: "Owned AssemblyAI TTS launch evening (luma.com/assemb-42oc) same day as Deepgram Speak '26 — kept for owned Bay Area TTS launch cadence / recurrence planning",
  },
  {
    id: "cartesia-voice-ai-models-to-real-world-sf",
    name: "Voice AI: From Models to Real-World Experiences — Cartesia × Lorikeet × Speak",
    dateLabel: "Oct 28",
    location: "San Francisco, CA (Mission District / Cartesia HQ)",
    note: "Cartesia-hosted SF Voice AI product fireside (luma.com/bz8x2v1s; Cartesia/Lorikeet/Speak) the night before Speak '26 / Text-to-Screech — kept for Bay Area competitive voice-product fireside / partner-night recurrence watch",
  },
  {
    id: "open-source-ai-week-2026",
    name: "Open Source AI Week",
    dateLabel: "Oct 16–25",
    location: "Bay Area, CA",
    note: "Linux Foundation open-source AI week umbrella (PyTorch NA + AGNTCon/MCPCon flagships already past) — kept for annual Bay Area open-source AI week / infra-builder recurrence watch",
  },
  {
    id: "luma-ship-voice-agent-workshop",
    name: "Ship a Voice Agent: A Hands-On Build Workshop",
    dateLabel: "Oct 25",
    location: "San Francisco, CA",
    note: "Leverage / Nir Naamani afternoon voice-agent build workshop (luma.com/leverage-0gfk) — kept for Bay Area dedicated voice-agent workshop format / recurrence watch",
  },
  {
    id: "agntcon-mcpcon-north-america-2026",
    name: "AGNTCon + MCPCon North America: The AI Agents Conference",
    dateLabel: "Oct 22–23",
    location: "San Jose McEnery Convention Center, San Jose, CA",
    note: "Linux Foundation / Agentic AI Foundation two-day San Jose agentic engineering conference (~3,500) — kept for annual Bay Area agent-infra / MCP builder recurrence watch",
  },
  {
    id: "luma-multi-model-hackathon-aws-loft",
    name: "Beta Fund × AWS × OpenAI Multi-Model Hackathon",
    dateLabel: "Oct 23",
    location: "AWS Builder Loft, 525 Market St, San Francisco",
    note: "One-day multimodal hackathon at AWS Builder Loft (audio/voice modalities in scope) — kept for AWS Loft multimodal-build cadence / STT pitch recurrence watch",
  },
  {
    id: "pytorch-conference-north-america-2026",
    name: "PyTorch Conference North America 2026",
    dateLabel: "Oct 20–21",
    location: "San Jose Convention Center, San Jose, CA",
    note: "Linux Foundation / PyTorch Foundation two-day North America open-source AI systems conference — kept for annual Bay Area infra-builder recurrence / Open Source AI Week adjacency watch",
  },
  {
    id: "mitai-conference-age-of-agency-2026",
    name: "MITAI Conference 2026: Age of Agency",
    dateLabel: "Oct 17",
    location: "Computer History Museum, 1401 N Shoreline Blvd, Mountain View",
    note: "10th annual MIT Alumni Startups AI conference (Age of Agency; Sierra co-founder Bret Taylor on roster) — kept for annual Bay Area applied-agent / CX-adjacent recurrence watch",
  },
  {
    id: "von-voice-conversations-atlanta-2026",
    name: "Fall '26 Voice and Conversations on the Net (VON)",
    dateLabel: "Oct 13–15",
    location: "Sandy Springs Performing Arts Center, Atlanta, GA",
    note: "Jeff Pulver AI-communications / VoiceAI LIVE! conference (SignalWire confirmed; Vapi invited) — kept for annual contact-center / voice-agent industry recurrence watch",
  },
  {
    id: "open-intelligence-summit-sf-2026",
    name: "Open Intelligence Summit",
    dateLabel: "Oct 12–13",
    location: "The Midway, 900 Marin St, San Francisco",
    note: "DigitalOcean open-weights / open-infra summit (workshop day + digita-ghqh evening) — kept for annual Bay Area open-infra / agent-memory builder recurrence watch",
  },
  {
    id: "a16z-tech-week-2026",
    name: "a16z Tech Week",
    dateLabel: "Oct 5–11",
    location: "San Francisco (citywide)",
    note: "Citywide Tech Week ecosystem (tech-week.com) — kept for annual SF builder-week recurrence / voice-side-event monitoring",
  },
  {
    id: "outdoor-voice-coding-hackathon-techweek-2026",
    name: "touch ./GRASS — Outdoor Voice Coding Hackathon (SF Tech Week)",
    dateLabel: "Oct 11",
    location: "Stanford University, Palo Alto",
    note: "Openbase × Maritime × Sundai Club voice-first outdoor coding-agent hackathon (Partiful 9LIzPkFXp0xQpzjqryNJ) — kept for Tech Week / speech-input coding-agent format recurrence",
  },
  {
    id: "ai-native-summit-sf-techweek-2026",
    name: "AI Native Summit — SF TechWeek 2026",
    dateLabel: "Oct 9",
    location: "847 Howard St, San Francisco",
    note: "a16z Tech Week builder summit (luma.com/3t95uj7s) — technical talks, build labs, hack finals; kept for Tech Week / AI-native builder summit recurrence watch",
  },
  {
    id: "voice-research-club-sf-techweek-2026",
    name: "Voice Research Club at SF Tech Week — Meta Muse TTS + NVIDIA Nemotron 3 Diarization",
    dateLabel: "Oct 8",
    location: "San Francisco, CA",
    note: "Voice Arena × Frontier Research Club paper night (luma.com/yd93ae7y) — Meta Muse TTS + NVIDIA Nemotron 3 Diarization; kept for Bay Area speech-research series / Voice Arena recurrence watch",
  },
  {
    id: "cresta-voice-mode-on-hackathon-techweek-2026",
    name: "Agent Hackathon: Voice Mode On — Cresta × Anthropic (SF Tech Week)",
    dateLabel: "Oct 7",
    location: "San Francisco, CA (SoMa)",
    note: "Cresta × Anthropic phone voice-agent hackathon (Partiful bq3rFJ5Lfqyjtryj5v9I) — kept for contact-center / enterprise voice-agent competitive cadence and likely Tech Week recurrence",
  },
  {
    id: "assemblyai-hardware-hackathon-furby-voice-agent-oct7-2026",
    name: "Hardware hackathon: turn a vintage toy into a voice agent",
    dateLabel: "Oct 7",
    location: "San Francisco, CA (AssemblyAI)",
    note: "Owned AssemblyAI Furby hardware voice-agent hackathon (luma.com/w9e4qgol) — kept for owned Bay Area cadence / recurrence planning",
  },
  {
    id: "solving-voice-as-interface-techweek-2026",
    name: "Solving 'voice' as an interface — SF Tech Week (Aqua × Speechmatics × LiveKit)",
    dateLabel: "Oct 7",
    location: "San Francisco, CA",
    note: "Speechmatics × LiveKit × Aqua Tech Week STT/realtime engineering evening (Partiful Qfb44oJOo4cYvr64J7Kw) — kept for Bay Area STT competitive mindshare / likely partner-night recurrence",
  },
  {
    id: "conversational-ai-gaming-hackathon-techweek-2026",
    name: "Conversational AI × Gaming Hackathon — SF Tech Week",
    dateLabel: "Oct 7",
    location: "Stonestown, San Francisco",
    note: "Full-day conversational/voice-agent gaming hackathon (Partiful W25eAHOwujJeD9lJKTat) — kept for Tech Week voice-build format recurrence",
  },
  {
    id: "data-streaming-summit-2026",
    name: "Data Streaming Summit 2026",
    dateLabel: "Oct 7",
    location: "Hotel Nikko San Francisco",
    note: "Data Streaming + Agent Infra conference — kept for annual Bay Area agent-infra recurrence / streaming-audio adjacency watch",
  },
  {
    id: "the-ai-conference-2026",
    name: "The AI Conference 2026",
    dateLabel: "Sep 29–Oct 1",
    location: "Pier 48, San Francisco",
    note: "Vendor-neutral AGI/LLM/agentic conference (~5,500) — kept for annual Bay Area recurrence / voice-agent attendance monitoring",
  },
  {
    id: "decagon-dialogues-2026",
    name: "Decagon Dialogues 2026",
    dateLabel: "Oct 1",
    location: "Contemporary Jewish Museum, San Francisco",
    note: "Decagon flagship CX / conversational-AI conference with Decagon Voice research + Twilio Programmable Voice sessions — kept for annual contact-center voice room recurrence",
  },
  {
    id: "runtime-by-modal-2026",
    name: "Runtime by Modal",
    dateLabel: "Oct 1",
    location: "The Midway, San Francisco",
    note: "Modal full-day AI runtime infra conference — kept for annual Bay Area infra-builder recurrence / Gladia×Modal voice-infra adjacency",
  },
  {
    id: "assemblyai-london-voice-ai-meetup-oct1-2026",
    name: "London Voice AI Meetup: Build your own voice app",
    dateLabel: "Oct 1",
    location: "London, United Kingdom (AssemblyAI × Encode Club)",
    note: "Owned AssemblyAI × Encode Club London dictation / voice-input meetup (luma.com/k74g72a0) — same evening as Deepgram×Pipecat + Speechmatics×Tuner; kept for owned EU cadence / recurrence planning",
  },
  {
    id: "openai-devday-2026",
    name: "OpenAI DevDay 2026",
    dateLabel: "Sep 29",
    location: "Fort Mason, San Francisco",
    note: "OpenAI flagship developer conference — kept for annual recurrence / Realtime + voice-agent API session monitoring",
  },
  {
    id: "assemblyai-voice-agent-hackathon-lablab-sep-2026",
    name: "AssemblyAI — Voice Agent Hackathon (lablab.ai)",
    dateLabel: "Sep 1–30",
    location: "Online (lablab.ai)",
    note: "Owned month-long online voice-agent hackathon with lablab.ai ($10k prize pool) — kept for owned hackathon cadence / likely recurrence planning",
  },
  {
    id: "cv-agent-arena-hackathon-sep-2026",
    name: "The Agent Arena Hackathon",
    dateLabel: "Sep 26–27",
    location: "San Francisco (Vultr × Cerebral Valley)",
    note: "Two-day Vultr × Cerebral Valley production agent-infra hackathon — kept for likely Cerebral Valley agent-hack recurrence / Bay Area agent-builder monitoring",
  },
  {
    id: "healthcare-ai-hackathon-aws-loft-sep-2026",
    name: "Healthcare AI Hackathon",
    dateLabel: "Sep 26",
    location: "AWS Builder Loft, 525 Market St, San Francisco",
    note: "OpenAI × AWS healthcare AI build day — kept for ambient-scribe / clinical-audio STT pitch recurrence at AWS Builder Loft",
  },
  {
    id: "assemblyai-sf-voice-ai-meetup-sep24-2026",
    name: "SF Voice AI Meetup: Build your own voice app",
    dateLabel: "Sep 24",
    location: "San Francisco, CA (AssemblyAI)",
    note: "Owned AssemblyAI SF Voice AI Meetup (dictation / voice-input build night, luma.com/xwnkujzr) — kept for owned Bay Area cadence / recurrence planning",
  },
  {
    id: "gemini-audio-at-night-sf-sep-2026",
    name: "Gemini Audio | At Night",
    dateLabel: "Sep 24",
    location: "The Pearl, 601 19th St, San Francisco",
    note: "Google DeepMind / Gemini Audio developer evening — kept for Google Cloud Speech / Gemini Live competitive mindshare and likely Gemini audio series recurrence",
  },
  {
    id: "agi-house-voice-ai-hackathon-sep-2026",
    name: "Voice AI Hackathon: SambaNova + General Compute + Infinity + Hume",
    dateLabel: "Sep 19",
    location: "AGI House SF, 170 St. Germain Ave, San Francisco",
    note: "AGI House voice-agent hackathon (Hume-sponsored) — kept for likely AGI House voice-weekend recurrence / Bay Area voice-builder monitoring",
  },
  {
    id: "agi-house-ai-debates-hackathon-sep-2026",
    name: "The AI Debates Hackathon",
    dateLabel: "Sep 20 (tracked; Luma delisted)",
    location: "AGI House SF, 170 St. Germain Ave, San Francisco",
    note: "Voice-debate agent hackathon format (Hume/SambaNova sponsors) — Luma aidebates 404 as of 2026-09-20 after Sep 5→Sep 20 reschedule tracking; kept for AGI House voice-format recurrence watch",
  },
  {
    id: "stepaudio-3-launch-meetup-sep-2026",
    name: "Voice AI Meetup: StepAudio 3 Launch ft. PLAUD, Cresta, Coval & SGLang",
    dateLabel: "Sep 16",
    location: "San Francisco (SoMa)",
    note: "StepFun StepAudio 3 launch evening with PLAUD/Cresta/Coval/SGLang — kept for likely Bay Area voice-builder series recurrence",
  },
  {
    id: "ai-infra-summit-2026",
    name: "AI Infra Summit 2026",
    dateLabel: "Sep 15–17",
    location: "Santa Clara Convention Center",
    note: "Infra-focused AI conference + hybrid hackathon — kept for likely annual recurrence / Bay Area infra-builder monitoring",
  },
  {
    id: "audio-layer-voice-x-robotics-sep-2026",
    name: "The Audio Layer 3.0: Voice x Robotics",
    dateLabel: "Sep 15",
    location: "Tavus office, 35 Stillman St, San Francisco",
    note: "ai-coustics × Tavus voice×robotics evening (LiveKit GM Robotics on panel) — kept for likely Audio Layer series recurrence / Bay Area voice-builder monitoring",
  },
  {
    id: "assemblyai-nyc-voice-ai-meetup-sep-2026",
    name: "NYC Voice AI Meetup: Build Smarter Voice Agents",
    dateLabel: "Sep 1",
    location: "New York, NY (AssemblyAI × LiveKit)",
    note: "Owned AssemblyAI × LiveKit NYC voice-agent meetup — kept for cadence / likely recurrence planning",
  },
  {
    id: "guava-voice-ai-hackathon-sf-2026",
    name: "Guava Voice AI Hackathon: Build Night SF",
    dateLabel: "Aug 29",
    location: "House of AI, 40 Boardman Pl, San Francisco",
    note: "One-evening voice-agent hackathon (Guava) — kept for likely recurrence / Bay Area voice-builder monitoring",
  },
  {
    id: "ray-summit-2026",
    name: "Ray Summit 2026",
    dateLabel: "Aug 24–26",
    location: "San Francisco",
    note: "Anyscale distributed-AI / Ray conference — kept for annual Bay Area recurrence reference",
  },
  {
    id: "modcon-2026",
    name: "ModCon 2026: Compute Unlocked",
    dateLabel: "Aug 18",
    location: "Grand Hyatt San Francisco",
    note: "Modular developer conference on AI compute — kept for annual Bay Area recurrence reference",
  },
  {
    id: "cerebras-supernova-2026",
    name: "Cerebras SUPERNOVA 2026",
    dateLabel: "Aug 18",
    location: "The Midway, San Francisco",
    note: "Cerebras flagship inference/developer event — kept for annual Bay Area recurrence reference",
  },
  {
    id: "agentic-ai-summit-2026",
    name: "Agentic AI Summit",
    dateLabel: "Aug 1",
    location: "Berkeley, CA",
    note: "Agentic-AI systems summit — kept for annual Bay Area recurrence reference",
  },
  {
    id: "yc-startup-school-2026",
    name: "YC Startup School 2026",
    dateLabel: "Jul 25–26",
    location: "San Francisco",
    note: "Flagship YC builder event — heavily AI-weighted; annual recurrence reference",
  },
  {
    id: "agi-summit-2026",
    name: "AGI Summit 2026",
    dateLabel: "Jul 18–19",
    location: "Palace of Fine Arts, San Francisco",
  },
  {
    id: "open-sauce-2026",
    name: "Open Sauce 2026",
    dateLabel: "Jul 17–19",
    location: "San Mateo County Event Center",
    note: "Maker/creator festival — not AI-agent specific; kept for annual Bay Area recurrence reference",
  },
  {
    id: "ai-engineer-worlds-fair-2026",
    name: "AI Engineer World's Fair 2026 (+ hackathon)",
    dateLabel: "Jun 27–Jul 2",
    location: "Moscone West, San Francisco",
  },
  {
    id: "berkeley-ai-hackathon-2026",
    name: "UC Berkeley AI Hackathon 2026",
    dateLabel: "Jun 20–21",
    location: "MLK Student Union, UC Berkeley",
  },
  {
    id: "databricks-summit-2026",
    name: "Databricks Data + AI Summit 2026",
    dateLabel: "Jun 15–18",
    location: "Moscone Center",
  },
  {
    id: "code-with-claude-2026",
    name: "Anthropic — Code with Claude",
    dateLabel: "May 6–7",
    location: "San Francisco",
  },
  {
    id: "langchain-interrupt-2026",
    name: "LangChain Interrupt",
    dateLabel: "May 13–14",
    location: "The Midway, San Francisco",
    note: "Fall edition moved to NYC/London — no Bay Area date in this window",
  },
  {
    id: "data-council-2026",
    name: "Data Council / AI Council 2026",
    dateLabel: "May 12–14",
    location: "SF Marriott Marquis",
  },
  {
    id: "ai-devsummit-2026",
    name: "AI DevSummit",
    dateLabel: "May 27–28",
    location: "South SF Conference Center",
  },
  {
    id: "nvidia-gtc-2026",
    name: "NVIDIA GTC 2026",
    dateLabel: "Mar 16–19",
    location: "San Jose",
    note: "Next Bay Area edition not until spring 2027",
  },
  {
    id: "treehacks-2026",
    name: "TreeHacks (Stanford)",
    dateLabel: "Feb 13–15",
    location: "Stanford",
    note: "General collegiate hackathon, not agent-specific",
  },
];

export const researchDate = "2026-12-04";
