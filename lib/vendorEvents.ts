import type { Topic } from "./topics";

export type VendorEventFormat = "in-person" | "virtual" | "hybrid";
export type VendorEventStatus = "confirmed" | "check-source";

export interface VendorEvent {
  id: string;
  name: string;
  dateLabel: string;
  sortDate: string;
  format: VendorEventFormat;
  location?: string;
  description: string;
  status: VendorEventStatus;
  sourceUrl: string;
  sourceLabel: string;
  /** STT / TTS / streaming / voice-agent relevance — AssemblyAI competitive or inspiration fit. */
  topics?: Topic[];
}

export interface VendorGroup {
  id: string;
  company: string;
  category: string;
  homepageUrl: string;
  events: VendorEvent[];
  /** Shown when a company has no confirmed dated events in the research window. */
  watchNote?: string;
}

/**
 * Speech / voice-AI vendor events — competitive & partnership tracking for
 * AssemblyAI. Re-researched 2026-12-16 (~08:00 PST) against each vendor's own events page.
 * These are companies that compete or overlap on STT, TTS, streaming audio, or
 * voice-agent platforms — not the Bay Area builder calendar (see events.ts).
 */
export const vendorGroups: VendorGroup[] = [
  {
    id: "deepgram",
    company: "Deepgram",
    category: "STT / TTS / Voice Agent API",
    homepageUrl: "https://luma.com/deepgram",
    events: [
      {
        id: "deepgram-call-santa-phone-line-sf-dec2026",
        name: "X-MAS PARTY: Leave with Custom Santa Phone Number",
        dateLabel: "Dec 16, 6–8pm PT",
        sortDate: "2026-12-16",
        format: "in-person",
        location: "Deepgram SF Collab Hub, 505 Howard St Suite 100, San Francisco",
        description:
          "Collab Hub holiday phone-agent build night hosted by dana — ship a real dialable Santa phone line for kids (luma.com/rbaf0352; TIME CORRECTION 2026-12-06: event/get Dec 16 6–8pm PT). TITLE/STATUS REFRESH 2026-12-03: retitled “X-MAS PARTY: LEAVE WITH CUSTOM SANTA PHONE NUMBER”, visibility=public. Still on dana public cal-PO0RBigMhSCSwFY as of 2026-12-16; Deepgram owned cal empty. Seasonal follow-on to Dec 8 Level Up Phone Agent (→ pastEvents2026) / Nov 17 Deepgram × Vapi phone workshop — densest near-term Bay Area phone voice-agent education signal at the hub tonight (WiR Dec 15 → pastEvents2026; distinct from Bluejay×Deepgram A Year in Voice dinner Dec 17 — skipped).",
        status: "confirmed",
        sourceUrl: "https://luma.com/rbaf0352",
        sourceLabel: "luma.com",
        topics: ["voice-agents", "stt", "streaming"],
      },
      {
        id: "deepgram-intro-to-voice-first-voice-agent-sf-jan2027",
        name: "Intro to Voice: Build Your First Voice Agent — Deepgram",
        dateLabel: "Jan 13, 2027, 6–8:30pm PT",
        sortDate: "2027-01-13",
        format: "in-person",
        location: "Deepgram SF Collab Hub, 505 Howard St Suite 100, San Francisco",
        description:
          "NEW 2026-12-16 on dana Collab Hub cal-PO0RBigMhSCSwFY (luma.com/cd364hjg; event/get Jan 13 6–8:30pm PT): beginner Collab Hub workshop covering STT → LLM → TTS, a tour of voice-AI products, then build-and-talk to a first agent on Deepgram. Still off Deepgram owned cal (empty) / Bay Area discover. Densest near-term Deepgram beginner voice-agent education room after X-MAS Santa; sits between Physical AI Lab Workshop 1 Jan 12 (jpasko0b — skip) and LiveKit DevDay Jan 14.",
        status: "confirmed",
        sourceUrl: "https://luma.com/cd364hjg",
        sourceLabel: "luma.com",
        topics: ["voice-agents", "stt", "tts"],
      },
    ],
    watchNote:
      "Re-checked 2026-12-16 (PST): Women in Robotics (xzsffrdw) → pastEvents2026 after Dec 15 8:30pm PT. Speak '26 + VapiCon + VexoHacks + Deepgram×Vapi SF phone workshop (deepgram-2jm5) + SageMaker VPC webinar Nov 18 + Bolna Symphony Nov 20 + AIM382-S Nov 30 + Open Mic SF Dec 1 (rknv0ow1) + Speak Easy Dec 1 + Agora×Cartesia mixer Dec 2 + HealthTech London Dec 3 (fimimqjw) + Startup Plaza Dec 2–3 + Student Night Dec 4 (deepgram-1vir) + Agora Full-Duplex Session 1 Dec 7 (ncipxr44) + Level Up Phone Agent Dec 8 (8230c4ud) + NYC Agora Scaling Dec 9 + Vapi×LangChain After hours Dec 9 + Agora Full-Duplex Session 2 Dec 10 + owned EliseAI×AssemblyAI Dec 10 remain in pastEvents2026. Deepgram Luma cal-qHEDltsO0Gr0WtD still empty; dana Collab Hub public cal-PO0RBigMhSCSwFY lists X-MAS Santa Dec 16 (rbaf0352) + Physical AI Lab Workshop 1 Jan 12 (jpasko0b — skip; robotics-first; kkgr2uqe still 404) + NEW Intro to Voice Jan 13 (cd364hjg — tracked above). Skip Bluejay × Deepgram A Year in Voice holiday dinner Dec 17 (7o7gs096) + Bluejay × G2 × Obvious Voice AI Night Dec 15 (harf39g6 — ended). deepgram.com/events still Evolve Manila Jan 26–27 + LF Health Agents Forum Nashville Feb 24 — skip trade-show rows. workshops.deepgram.com self-paced Voice Agent workshop evergreen — LevelUp Build Lab + Evolve AI Summit Hackathon Jan 2027 portal rows stay skip. Adjacent: Voice Mitte 2.0 Berlin Dec 16 (k27039x5); LiveKit × Moss + Olewave STT Happy Hour Dec 17 (h28m10v5 → events.ts) + Agora Voice AI Workshop NYC Jan 5 2027 (mdgb703u → events.ts) + LiveKit DevDay Jan 14 2027 (Luma livekit-tbte / livekit-cz38); Twilio Voice AI Hackathon through Jan 25 2027; DuST 2027 Mar 1 Delft (→ events.ts). Rime Prism (9q4bvnmt) still Luma 404. Skip Voxel51×Deepgram Physical AI Mar/Jul 2027. Beyond the Cloud still 404. Skip GRAM JAM + year traps.",
  },
  {
    id: "cartesia",
    company: "Cartesia",
    category: "TTS / real-time voice models",
    homepageUrl: "https://luma.com/cartesia",
    events: [],
    watchNote:
      "Re-checked 2026-12-16: Cartesia Luma cal-EeDJt2cPbgGca1W still empty after Managed Agents webinar Dec 8 (94y4it1j) → pastEvents2026. NeurIPS Sydney After Hours Dec 8 (cartesia-jic4) also → pastEvents2026. Super Car-tesia Dec 1 (dztqp1c4) + Agora×Cartesia Voice AI Mixer re:Invent Dec 2 (voice-ai-mixer-awsreinvent) remain in pastEvents2026. Coffee CARTesia NYC (0960vqe8) still skip if resurfaced. First Look Multimodal (xrj6gzm2) + VapiCon + Bolna Symphony remain in pastEvents2026. Skip Agent’s Table (srbdv0c2) + Agent Soundcheck karaoke. Adjacent: X-MAS Santa tonight (rbaf0352) + NEW Deepgram Intro to Voice Jan 13 (cd364hjg); LiveKit × Moss + Olewave STT Happy Hour Dec 17 (h28m10v5 → events.ts) + Agora Voice AI Workshop NYC Jan 5 2027 (mdgb703u → events.ts) + LiveKit DevDay Jan 14 2027 (Luma livekit-tbte / livekit-cz38) + DuST Mar 1 2027. Women in Robotics (xzsffrdw) → pastEvents2026. Skip Bluejay×Deepgram A Year in Voice dinner Dec 17 (7o7gs096). NYC Agora Scaling + Vapi×LangChain Dec 9 + Agora Full-Duplex Session 2 / EliseAI×AssemblyAI Dec 10 → pastEvents2026. Rime Prism (9q4bvnmt) still Luma 404.",
  },
  {
    id: "elevenlabs",
    company: "ElevenLabs",
    category: "TTS / conversational agents / Scribe STT",
    homepageUrl: "https://elevenlabs.io/events",
    events: [],
    watchNote:
      "Re-checked 2026-12-16: Summit NYC (Nov 11) + VapiCon + OpenRouter × ElevenLabs In Production SF (wvw8xwsi) + ElevenAgents Hackathon London (Nov 17–18) + Chatbot Summit Amsterdam (Nov 26) + re:Invent booth Dec 1–3 + Antler SF After Dark V2 Dec 3 (antlerus-fd0t) → pastEvents2026. elevenlabs.io/events still lists reinvent-2026 (ended) + Adopt AI Paris Grand Palais booth T60 (skip trade-show) + CES 2027 booth 11911 (Jan 6–9) + NRF 2027 booth #6806 (Jan 10–12) — skip trade-show booths. elevenagents-hackathon-london still HTTP 200 (ended); chatbot-summit-amsterdam slug still 404; Build Series slugs still 404 — do not add. Skip Seoul meetup (eleven-zf2d) + ElevenCreative After Hours SF/LA/Sydney/Delhi / Art Basel mixer + LATAM / Raise / Adweek / Finovate / Customer Impact Summit + OffScript / Beacon Hacks Jan 30 2027 HS hackathons (sponsor-only, not voice-track). No new dated ElevenLabs-owned builder rooms — adjacent: X-MAS Santa (rbaf0352) + Deepgram Intro to Voice Jan 13 (cd364hjg) + LiveKit × Moss + Olewave STT Dec 17 + Agora Voice AI Workshop NYC Jan 5 2027 (mdgb703u) + LiveKit DevDay Jan 14 2027 + DuST Mar 1 2027 (Dutch Speech Challenge TTS). Skip Bluejay×Deepgram A Year in Voice dinner Dec 17. Women in Robotics → pastEvents2026. Rime Prism (9q4bvnmt) still Luma 404 — do not re-add.",
  },
  {
    id: "vapi",
    company: "Vapi",
    category: "Voice-agent platform",
    homepageUrl: "https://www.vapicon.ai/",
    events: [],
    watchNote:
      "Re-checked 2026-12-16: THE AI SUMMIT After hours NYC Dec 9 (ai-summit-ny-after-hours) → pastEvents2026 after Dec 9 ET end (same evening as Agora Scaling). VapiCon 2026 (vapi-9sdp) + Deepgram × Vapi phone workshop SF (deepgram-2jm5) + owned AssemblyAI Topgolf (m6gcrmm7; Vapi Events co-host) + Open Mic SF Dec 1 (rknv0ow1) + Deepgram Student Night Dec 4 (deepgram-1vir) + Agora Full-Duplex Session 1 Dec 7 (ncipxr44) + Level Up Phone Agent Dec 8 (8230c4ud) + Agora Full-Duplex Session 2 Dec 10 + EliseAI×AssemblyAI Dec 10 + Women in Robotics Dec 15 remain in pastEvents2026. Vapi Luma cal-9jzVoVZclDCewDU still empty. Adjacent: X-MAS Santa tonight (rbaf0352 — Deepgram-only) + Deepgram Intro to Voice Jan 13 (cd364hjg); LiveKit × Moss + Olewave STT Dec 17 + Agora Voice AI Workshop NYC Jan 5 2027 (mdgb703u) + LiveKit DevDay Jan 14 2027. Skip VapiCon afterparty + Bluejay×Deepgram A Year in Voice dinner Dec 17.",
  },
  {
    id: "regal",
    company: "Regal AI",
    category: "Contact-center / Voice AI platform",
    homepageUrl: "https://www.regal.ai/",
    events: [],
    watchNote:
      "Re-checked 2026-11-15: Regal Rise (Sep 17 NYC/virtual) already pruned. No new dated public Regal events found — watch for a Bay Area follow-on vs AssemblyAI phone-agent builders.",
  },
  {
    id: "twilio",
    company: "Twilio",
    category: "Communications / Conversational Intelligence",
    homepageUrl: "https://www.twilio.com/",
    events: [
      {
        id: "twilio-voice-ai-hackathon-dec2026-jan2027",
        name: "Twilio Voice AI Hackathon",
        dateLabel: "Dec 1, 2026 – Jan 25, 2027",
        sortDate: "2026-12-01",
        format: "virtual",
        location: "Online (Devpost)",
        description:
          "NEW 2026-12-09 via twilio.devpost.com: online Voice AI hackathon to build a realtime phone voice agent using Conversation Relay or Agent Connect (also Media Streams / Elastic SIP Trunking), bring-your-own LLM, Voice AI Agent / Voice-First NPC tracks, public repo + demo video + dial-in testing. Submission window Dec 1 9am PT–Jan 25 5pm PT; judging Feb 4–16; winners Feb 19. Strongest near-term Twilio-owned global phone voice-agent builder contest after Speak Easy / London Conversations series.",
        status: "confirmed",
        sourceUrl: "https://twilio.devpost.com/",
        sourceLabel: "twilio.devpost.com",
        topics: ["voice-agents", "stt", "streaming"],
      },
      {
        id: "twilio-conversations-ai-era-manchester-jan2027",
        name: "Conversations in the AI era | Builder Community Meetup | Manchester",
        dateLabel: "Jan 14, 6–9pm GMT",
        sortDate: "2027-01-14",
        format: "in-person",
        location: "Manchester, United Kingdom (Central Retail District; exact venue on registration)",
        description:
          "NEW 2026-11-29 on Twilio Manchester Luma cal-wFhYivlBdkN4KzO (luma.com/tyh2byt1; event/get Jan 14 18:00–21:00 UTC): same “Conversations in the AI era” builder-community format as London Dec 2 / Feb 2 — chat/voice/messaging builders in Manchester. Host is Ryan Britnell (no Speechmatics co-host on this listing yet). Strongest near-term Twilio UK north-of-London builder-distribution signal after London Dec 2 (→ pastEvents2026); forward Manchester Mar 4 (w3bpe4ae) stays watch-only.",
        status: "confirmed",
        sourceUrl: "https://luma.com/tyh2byt1",
        sourceLabel: "luma.com",
        topics: ["voice-agents", "streaming"],
      },
    ],
    watchNote:
      "Twilio (2026-12-16): Voice AI Hackathon on Devpost (twilio.devpost.com; Dec 1 2026–Jan 25 2027) tracked above + in events.ts (devpost HTML still 403 without browser cookies — keep via prior confirmed window). London Dec 2 (9xwcwwxz; Speechmatics + Voice AI Space hosts) → pastEvents2026; London cal-hoJOad2gnCAn32t now only forward Feb 2 2027 (v17jb62l). Twilio Manchester cal-wFhYivlBdkN4KzO still Jan 14 2027 (tyh2byt1 — tracked above; same day as LiveKit DevDay) + Mar 4 2027 (w3bpe4ae — watch). Do not invent US in-person rows beyond the online hackathon. Adjacent: X-MAS Santa Dec 16 + Deepgram Intro to Voice Jan 13 (cd364hjg) + LiveKit × Moss + Olewave STT Dec 17 + Agora Voice AI Workshop NYC Jan 5 2027 (mdgb703u) + LiveKit DevDay Jan 14 2027 (Luma livekit-tbte / livekit-cz38) + DuST Mar 1 2027. Watch twilio.com for US/Bay Area Assemble dates.",
  },
  {
    id: "agora",
    company: "Agora",
    category: "Realtime voice / video / conversational AI",
    homepageUrl: "https://www.agora.io/",
    events: [
      {
        id: "agora-voice-ai-workshop-nyc-jan2027",
        name: "Agora Voice AI Workshop — NYC (Agent Studio + CLI)",
        dateLabel: "Jan 5, 2027, 5:30–8:30pm ET",
        sortDate: "2027-01-05",
        format: "in-person",
        location: "Midtown Manhattan, NYC (exact venue on RSVP)",
        description:
          "NEW 2026-12-14 on Agora Luma cal-wYHDiuJD5JdAolS (luma.com/mdgb703u; event/get Jan 5 5:30–8:30pm ET; still live 2026-12-16): hands-on NYC workshop to build a Voice AI agent with Agora Agent Studio + Agora CLI (behavior / voice / model config, starter project, local env). Distinct from Nov 17 Agora × Google DeepMind Gemini Voice AI Workshop (voiceai-workshop-nyc-nov17 → pastEvents2026). Luma body copy still cites Nov 17 2026 — calendar timestamps are authoritative. Strongest near-term Agora-owned NYC builder-education signal after Dec Full-Duplex / Scaling rooms ended.",
        status: "confirmed",
        sourceUrl: "https://luma.com/mdgb703u",
        sourceLabel: "luma.com",
        topics: ["voice-agents", "streaming"],
      },
    ],
    watchNote:
      "Re-checked 2026-12-16: Voice AI Mixer re:Invent Dec 2 (voice-ai-mixer-awsreinvent) + Full-Duplex Session 1 Dec 7 (ncipxr44) + NYC Scaling Voice AI Dec 9 (agora-ai-summit-nyc) + Full-Duplex Session 2 Dec 10 (7vfcrf7v) → pastEvents2026. Agora owned cal-wYHDiuJD5JdAolS still lists Voice AI Workshop NYC Jan 5 2027 (mdgb703u — tracked above); Backchannel cal-il4uRWgN0n67QgB still empty. Physical AI Hackathon Korea (wjdcuwk4) / Malaysia (wui8rm7g) still skip; TEMPLATE Builder Series (kyp8hfly) still off cal. Lisbon Scaling Voice AI (wqg33o39) + NYC Gemini Voice AI Workshop (voiceai-workshop-nyc-nov17) remain in pastEvents2026. Adjacent Bay Area: X-MAS Santa (rbaf0352) + Deepgram Intro to Voice Jan 13 (cd364hjg) + LiveKit × Moss + Olewave STT Dec 17 + LiveKit DevDay Jan 14 2027. Adjacent Twilio Voice AI Hackathon through Jan 25 2027. Watch agora.io + Backchannel for the next full-duplex / SF realtime voice-agent builder night.",
  },
  {
    id: "signalwire",
    company: "SignalWire",
    category: "Communications / Voice-agent platform",
    homepageUrl: "https://signalwire.com/resources/events",
    events: [],
    watchNote:
      "Re-checked 2026-11-15: VoiceAI LIVE! at Fall '26 VON Atlanta (Oct 13–15) pruned after Pacific end — VON kept in pastEvents2026. Palo Alto Build AI Voice Agents workshop (Oct 6) remains past. signalwire.com/resources/events still highlights ClueCon 2026 (past) — no new dated city workshops. Watch for the next SF/Bay Area production voice-agent workshop.",
  },
  {
    id: "livekit",
    company: "LiveKit",
    category: "Realtime voice/video agents",
    homepageUrl: "https://livekit.io/",
    events: [
      {
        id: "livekit-moss-built-with-moss-realtime-agents-dec2026",
        name: "Built with Moss: Building Real-Time AI Agents with LiveKit + Moss",
        dateLabel: "Dec 17, 9–10am PT",
        sortDate: "2026-12-17",
        format: "virtual",
        location: "Online (Zoom)",
        description:
          "NEW 2026-12-11 on LiveKit Luma cal-G3PEa5PrYXwKXx6 (luma.com/mossandlivekit; still live 2026-12-16): Built with Moss webinar on production realtime voice agents — LiveKit Agents orchestration plus Moss low-latency inference, colocated retrieval, persistent memory, and execution. Strongest near-term LiveKit-owned education signal before DevDay 2027.",
        status: "confirmed",
        sourceUrl: "https://luma.com/mossandlivekit",
        sourceLabel: "luma.com",
        topics: ["voice-agents", "streaming"],
      },
      {
        id: "livekit-devday-2027-sf-london",
        name: "LiveKit DevDay 2027 — Agents 2.0",
        dateLabel: "Jan 14, 2027 (keynote 10am PT)",
        sortDate: "2027-01-14",
        format: "hybrid",
        location: "San Francisco (The Avalon) + London (Encode Hub) + virtual",
        description:
          "NEW 2026-12-11 via livekit.com/events/devday-2027; LiveKit Luma cal still lists city rooms luma.com/livekit-tbte (SF Avalon) + luma.com/livekit-cz38 (London Encode Hub) as of 2026-12-16 — register via livekit.com. Dual-city Agents 2.0 launch day with SF workshops/demos/office hours, London watch party, and virtual keynote livestream (10am PT / 6pm GMT). Densest LiveKit-owned voice-agent developer conference signal this window; same day as Twilio Manchester Conversations; day after Deepgram Intro to Voice Jan 13 (cd364hjg).",
        status: "confirmed",
        sourceUrl: "https://livekit.com/events/devday-2027",
        sourceLabel: "livekit.com",
        topics: ["voice-agents", "streaming"],
      },
    ],
    watchNote:
      "Re-checked 2026-12-16: Luma cal-G3PEa5PrYXwKXx6 lists Built with Moss Dec 17 (mossandlivekit) + DevDay city rooms livekit-tbte (SF) / livekit-cz38 (London) — tracked; primary register URL remains livekit.com/events/devday-2027. Colorado Robotics Meetup livekit-gwss ended Nov 19 — still skip retrospectively. Past Audio Layer × LiveKit (audio-layer-ai-coustics-livekit, Mar 11) and 2025 the-audio-layer year trap stay skip/past. SF Tech Week co-host Solving 'voice' as an interface (Oct 7) remains in pastEvents2026. livekit.com/events index still 404; DevDay page live. LiveKit sponsors Voice AI Day mixers (still skipped — no talks/demos). Adjacent: X-MAS Santa Dec 16 + Deepgram Intro to Voice Jan 13 (cd364hjg) + Olewave STT Dec 17 (h28m10v5 → events.ts) + Agora Voice AI Workshop NYC Jan 5 2027 (mdgb703u → events.ts) + Twilio Voice AI Hackathon through Jan 25 2027 + Twilio Manchester Jan 14 2027 (same day as DevDay) + DuST Mar 1 2027. Women in Robotics → pastEvents2026. Agora Full-Duplex Session 2 Dec 10 → pastEvents2026.",
  },
  {
    id: "retell",
    company: "Retell AI",
    category: "Voice-agent platform",
    homepageUrl: "https://www.retellai.com/",
    events: [],
    watchNote:
      "Re-checked 2026-11-15: retellai.com/events Upcoming still empty (past TCPA / GoHighLevel workshops only). Typically appears at voice-agent conferences (VapiCon-class rooms) rather than running a dated Luma series. Check LinkedIn / retellai.com/blog.",
  },
  {
    id: "bland",
    company: "Bland AI",
    category: "Voice-agent platform",
    homepageUrl: "https://www.bland.ai/",
    events: [],
    watchNote:
      "No public dated Jul–Dec 2026 developer events found on bland.ai as of 2026-11-15. Watch bland.ai and partner pages around contact-center / phone-agent summits.",
  },
  {
    id: "pipecat-daily",
    company: "Pipecat / Daily",
    category: "Voice-agent framework / WebRTC",
    homepageUrl: "https://pipecat.ai/",
    events: [],
    watchNote:
      "pipecat.ai/events still shows no upcoming dated public meetups as of 2026-12-15 (“The calendar is clear — for now”); Daily Luma cal-9UmQbmvz8qvnCK3 empty. Adjacent: Deepgram×AWS SageMaker VPC webinar Nov 18 + AIM382-S re:Invent Nov 30 + Speak Easy Dec 1 + Startup Plaza Dec 2–3 (all → pastEvents2026). Past: Deepgram × Daily Flux TTS on Pipecat webinar (Sep 29) + Pipecat London CX session (Oct 1, prkbq50k). Daily/Pipecat CEO was on Speak '26 and VapiCon (both → pastEvents2026). Adjacent LiveKit: Built with Moss Dec 17 + DevDay Jan 14 2027 (Luma livekit-tbte / livekit-cz38). Adjacent Olewave STT Dec 17 (h28m10v5 → events.ts). Adjacent Agora Voice AI Workshop NYC Jan 5 2027 (mdgb703u → events.ts). Adjacent Twilio Voice AI Hackathon through Jan 25 2027. Adjacent DuST Mar 1 2027. Agora Full-Duplex Session 2 Dec 10 → pastEvents2026. Watch Speechmatics / LiveKit / Deepgram calendars and daily.co changelog.",
  },
  {
    id: "speechmatics",
    company: "Speechmatics",
    category: "STT / speaker-aware transcription",
    homepageUrl: "https://www.speechmatics.com/community",
    events: [],
    watchNote:
      "Re-checked 2026-12-05: Better Every Call? (c0iiab0e, Nov 5 London with Roark) + Twilio London Conversations Dec 2 (9xwcwwxz; Speechmatics co-host) remain in pastEvents2026. Speechmatics Luma cal-ZYr28XXq5fyMAym empty — Women in Tech (xqndyvrv) still HTTP 404 (voiceaispace stale resurface; still skip). Not listed as host on Twilio Manchester Jan 14 (tyh2byt1). HLTH Las Vegas Nov 15–18 past — still skipped. No owned dated developer rooms currently confirmed — watch for the next London improvement-loop / Tuner-style builder night.",
  },
  {
    id: "gladia",
    company: "Gladia",
    category: "STT / audio intelligence",
    homepageUrl: "https://gladia.io/",
    events: [],
    watchNote:
      "Re-checked 2026-12-15: Paris Voice AI Meetup with pyannoteAI × Modal (Oct 14, paris-voice-ai) remains pruned. No new dated Gladia public rooms — direct STT competitor with EU residency positioning; watch gladia.io and @gladiaio for the next EU builder night. Adjacent EU signal: Voice Mitte 1.0 Berlin Nov 5 (ai-coustics × telli) → pastEvents2026; Voice Mitte 2.0 Dec 16 (k27039x5 → events.ts; ai-coustics × distil labs × Parloa); NEW DuST 2027 Mar 1 Delft (→ events.ts) — densest NL speech-community day for EU STT/TTS mindshare.",
  },
  {
    id: "soniox",
    company: "Soniox",
    category: "STT / real-time transcription",
    homepageUrl: "https://www.soniox.com/",
    events: [],
    watchNote:
      "No owned dated Jul–Dec 2026 events on soniox.com as of 2026-11-15. Competitive signal: Soniox CEO Klemen Simonic was on the VapiCon 2026 builder-track panel “Building Voice Models for Real Conversations” (Nov 12, with Deepgram CPO / Fish Audio / pyannoteAI — VapiCon → pastEvents2026). Real-time STT competitor — watch soniox.com and LinkedIn for workshop / launch announcements.",
  },
  {
    id: "rev-ai",
    company: "Rev AI",
    category: "STT / asynchronous transcription",
    homepageUrl: "https://www.rev.ai/",
    events: [],
    watchNote:
      "No public dated Jul–Dec 2026 developer events found on rev.ai as of 2026-11-15. Check rev.com/blog and partner conference booths.",
  },
  {
    id: "hume",
    company: "Hume AI",
    category: "Empathic TTS / voice",
    homepageUrl: "https://www.hume.ai",
    events: [],
    watchNote:
      "No dedicated public events calendar found at research time (2026-11-15). Hume sponsored/judged AGI House Voice AI Hackathon (Sep 19, now pastEvents2026) — competitive TTS/empathic-voice mindshare at AGI House. Otherwise shows up as a speaker/sponsor at voice-agent conferences rather than running its own dated series. Check hume.ai and @hume_ai.",
  },
  {
    id: "smallest-ai",
    company: "Smallest AI",
    category: "TTS / STT / speech-to-speech",
    homepageUrl: "https://luma.com/smallest.ai",
    events: [],
    watchNote:
      "Luma calendar cal-xZRPdTa3UcyyNJE empty as of 2026-12-15. Past 2026 Bay Area pattern: Beyond Text research talks (Jun 8, Menlo Park), Voice AI Goes Global multilingual panel (Jun 15), CCW Las Vegas steakhouse afterhours with Telnyx (Jun 24), Voice AI HackSprint 2.0 (Mar 14, SF). Re-check weekly — they run SF/Menlo Park builder nights in bursts. Adjacent: Collab Hub Dec 15–16 Women in Robotics / X-MAS Santa (xzsffrdw / rbaf0352) + LiveKit × Moss + Olewave STT Dec 17 + Agora Voice AI Workshop NYC Jan 5 2027 (mdgb703u) + LiveKit DevDay Jan 14 2027; Level Up Phone Agent Dec 8 + Agora Full-Duplex Session 2 Dec 10 → pastEvents2026. Adjacent Twilio Voice AI Hackathon through Jan 25 2027. Rime Prism (9q4bvnmt) still Luma 404. Skip Rime Off Mic Dinners NYC (go95p1au Jan 27 — hospitality).",
  },
  {
    id: "google-cloud-speech",
    company: "Google Cloud Speech / Gemini Live",
    category: "Cloud STT / realtime voice",
    homepageUrl: "https://cloud.google.com/speech-to-text",
    events: [],
    watchNote:
      "Re-checked 2026-12-15: Gemini Audio | At Night (Sep 24) + Agora × Google DeepMind Gemini Voice AI Workshop NYC (voiceai-workshop-nyc-nov17) remain in pastEvents2026. No new dated Google Cloud Speech / Gemini Live Bay Area builder rooms on DeepMind Luma cal-7Q5A70Bz5Idxopu (Gemini 4 sprints / Physical AI Hack / Antigravity Pit Stop / AI Engineer Europe 2027 skipped as non-speech or generic rooms). Adjacent: Agora Voice AI Workshop NYC Jan 5 2027 (mdgb703u — Agora-only Agent Studio/CLI follow-on, not Gemini co-host) + Collab Hub Dec 15–16 (xzsffrdw / rbaf0352) + LiveKit × Moss + Olewave STT Dec 17 + LiveKit DevDay Jan 14 2027 + DuST Mar 1 2027. Watch Google Cloud events and Gemini Live launch webinars for follow-ons.",
  },
  {
    id: "azure-ai-speech",
    company: "Microsoft Azure AI Speech",
    category: "Cloud STT / TTS",
    homepageUrl: "https://azure.microsoft.com/en-us/products/ai-services/ai-speech",
    events: [],
    watchNote:
      "Re-checked 2026-11-15: Model Mondays Voice Agents Upgraded (Oct 12) remains pruned. Watch Microsoft Reactor SF / Model Mondays for the next Azure Speech / Foundry voice-agent education hour.",
  },
  {
    id: "aws-transcribe",
    company: "AWS Transcribe / Bedrock",
    category: "Cloud STT / contact-center AI",
    homepageUrl: "https://aws.amazon.com/transcribe/",
    events: [],
    watchNote:
      "No Transcribe-owned dated Jul–Dec 2026 events confirmed as of 2026-12-15. Adjacent Deepgram×AWS builder education: SageMaker VPC webinar Nov 18 + AIM382-S re:Invent Nov 30 + Speak Easy Dec 1 + Startup Plaza Dec 2–3 (all → pastEvents2026). Multi-Model Hackathon + AGNTCon + Snowflake multimodal + Do Not Disturb Phone Use + Speech to Ship + owned Topgolf + Open Mic SF + Super Car-tesia + pyannoteAI webinar + Agora mixer + Antler After Dark + Olewave ASR Happy Hour Dec 3 + ElevenLabs booth + Student Night + Agora Full-Duplex Session 1/2 + NYC Agora Scaling Dec 9 + EliseAI×AssemblyAI Dec 10 remain in pastEvents2026. Adjacent: Collab Hub Dec 15–16 (xzsffrdw / rbaf0352) + LiveKit × Moss + Olewave STT Dec 17 (h28m10v5 → events.ts) + Agora Voice AI Workshop NYC Jan 5 2027 (mdgb703u → events.ts) + LiveKit DevDay Jan 14 2027 + DuST Mar 1 2027. Adjacent Twilio Voice AI Hackathon through Jan 25 2027. Watch AWS Gen AI Loft SF for Amazon Connect / contact-center voice sessions. Skip Women in AI Beyond the Prompt creative-tools salon Dec 7 (5i8fnr3e; past) + Durable Agents Hack Day Diagrid Dec 11 (sf-2pgv — no voice; ended) + Bluejay×Deepgram A Year in Voice dinner Dec 17 (7o7gs096) + Bluejay × G2 × Obvious Voice AI Night Dec 15 (harf39g6) + stale Deepgram×Daily Jul 2025 year trap.",
  },
];
