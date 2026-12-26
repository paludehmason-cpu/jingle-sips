(() => {
  "use strict";

  /* =========================================================
     Data
     ========================================================= */

  const COLORS = ["#F2C15C", "#F29C8B", "#8FD0B1", "#9CC4EE", "#F2A7C0", "#CBB3F0", "#F5D98F", "#86D9D0"];

  const TYPES = {
    sip: { label: "Take a sip" },
    give: { label: "Share the cheer" },
    group: { label: "All together" },
    quiz: { label: "Christmas quiz" },
    dare: { label: "Christmas dare" },
    rule: { label: "New house rule" },
    twist: { label: "Party twist" },
  };

  const QUIZ_SIPS = 1;

  const TYPE_ORDER = ["sip", "give", "group", "quiz", "dare", "rule", "twist"];

  // Dares are the biggest slice in every game length.
  const RECIPES = {
    8: { sip: 1, give: 1, group: 1, quiz: 1, dare: 2, rule: 1, twist: 1 },
    16: { sip: 3, give: 2, group: 2, quiz: 2, dare: 5, rule: 1, twist: 1 },
    24: { sip: 4, give: 3, group: 2, quiz: 3, dare: 8, rule: 1, twist: 3 },
  };

  const MINI_ICONS = {
    quiz: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="10" cy="10" r="7.8"/><path d="M7.7 7.7a2.4 2.4 0 1 1 3.4 2.2c-.8.4-1.1.9-1.1 1.7"/><circle cx="10" cy="14.3" r=".9" fill="currentColor" stroke="none"/></svg>',
    sip: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.2 4h13.6c-.4 4.2-3 6.8-6.8 6.8S3.6 8.2 3.2 4Z"/><path d="M10 10.8V17m-4 0h8"/><path d="M5.8 7.2c1.4-.8 2.8-.3 4.2 0s2.8.8 4.2 0" stroke-width="1.2"/></svg>',
    give: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="7.6" width="14" height="9.4" rx="1.6"/><rect x="2.2" y="4.8" width="15.6" height="3.4" rx="1.2"/><path d="M10 4.8v12.2"/><path d="M10 4.8C8.2 1.8 4.8 2.6 6 4.7c.9 1.4 2.8.7 4 .1Zm0 0c1.8-3 5.2-2.2 4-.1-.9 1.4-2.8.7-4 .1Z"/></svg>',
    group: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="7" cy="6.4" r="2.7"/><path d="M1.9 16.4c0-3 2.1-4.8 5.1-4.8s5.1 1.8 5.1 4.8"/><path d="M13.4 4.1a2.5 2.5 0 0 1 0 4.8M14.4 12c2.1.4 3.7 1.9 3.7 4.4"/></svg>',
    dare: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" aria-hidden="true"><path d="M10 2.2l2.4 5 5.5.8-4 3.9 1 5.5-4.9-2.6-4.9 2.6 1-5.5-4-3.9 5.5-.8 2.4-5Z"/></svg>',
    rule: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4.2" y="4" width="11.6" height="13.8" rx="2"/><path d="M7.2 2.2h5.6v3.6H7.2V2.2Z"/><path d="M7.8 9.8l1.5 1.6 2.9-3.1M7.8 14.2h4.6"/></svg>',
    swap: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 7h12m-3.2-3.2L15 7l-3.2 3.2M17 13H5m3.2-3.2L5 13l3.2 3.2"/></svg>',
    skip: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.5 4.5L10 10l-6.5 5.5v-11ZM10 4.5L16.5 10 10 15.5v-11Z"/></svg>',
    reverse: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5.5 16V8.5a4.5 4.5 0 0 1 9 0V15M11.7 11.8L14.5 15l2.8-3.2"/></svg>',
    double: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M7.5 2.2l1.6 3.3 3.6.5-2.6 2.5.6 3.6-3.2-1.7-3.2 1.7.6-3.6L2.3 6l3.6-.5 1.6-3.3Zm7 7.2l1.3 2.6 2.9.4-2.1 2 .5 2.9-2.6-1.4-2.6 1.4.5-2.9-2.1-2 2.9-.4 1.3-2.6Z" fill="currentColor"/></svg>',
  };

  const TWIST_META = {
    swap: { label: "Swap scores", icon: MINI_ICONS.swap },
    skip: { label: "Skip a turn", icon: MINI_ICONS.skip },
    reverse: { label: "Reverse order", icon: MINI_ICONS.reverse },
    double: { label: "Double sips", icon: MINI_ICONS.double },
  };

  const ARTS = {
    sip: `<svg viewBox="0 0 200 150" aria-hidden="true" focusable="false">
      <g fill="none" stroke="currentColor" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round">
        <path d="M52 40h96c-2.5 31-21 49-48 49S54.5 71 52 40Z" fill="currentColor" fill-opacity=".1"/>
        <path d="M100 89v34M72 125h56"/>
        <path d="M64 56c10-6 20-2 36 0s26 6 36 0" stroke-width="4" opacity=".8"/>
        <path d="M158 24c9-10 22-5 19 6-2 7-10 8-19-6Z" fill="currentColor" fill-opacity=".16"/>
        <path d="M158 24c-12 0-19 8-10 14 7 4 11-3 10-14Z" fill="currentColor" fill-opacity=".16"/>
      </g>
      <circle cx="159" cy="40" r="6" fill="currentColor"/>
      <circle cx="169" cy="48" r="4.2" fill="currentColor"/>
      <path d="M39 22l3 8 8 3-8 3-3 8-3-8-8-3 8-3 3-8ZM164 82l2.2 6 6 2.2-6 2.2-2.2 6-2.2-6-6-2.2 6-2.2 2.2-6Z" fill="currentColor"/>
      <circle cx="70" cy="108" r="4" fill="currentColor" opacity=".4"/>
      <circle cx="132" cy="104" r="3" fill="currentColor" opacity=".4"/>
    </svg>`,
    give: `<svg viewBox="0 0 200 150" aria-hidden="true" focusable="false">
      <g fill="none" stroke="currentColor" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round">
        <rect x="48" y="70" width="104" height="58" rx="9" fill="currentColor" fill-opacity=".08"/>
        <rect x="40" y="52" width="120" height="24" rx="8" fill="currentColor" fill-opacity=".16"/>
        <path d="M100 52v76"/>
        <path d="M100 52C86 22 56 26 62 44c3 10 22 9 38 8Z"/>
        <path d="M100 52c14-30 44-26 38-8-3 10-22 9-38 8Z"/>
        <path d="M120 86v18M111 95h18" stroke-width="4.2" opacity=".6"/>
      </g>
      <path d="M37 32l2.6 7 7 2.6-7 2.6-2.6 7-2.6-7-7-2.6 7-2.6 2.6-7ZM163 94l2.2 6 6 2.2-6 2.2-2.2 6-2.2-6-6-2.2 6-2.2 2.2-6Z" fill="currentColor"/>
      <circle cx="152" cy="40" r="4" fill="currentColor" opacity=".45"/>
      <circle cx="42" cy="102" r="3" fill="currentColor" opacity=".4"/>
    </svg>`,
    group: `<svg viewBox="0 0 200 150" aria-hidden="true" focusable="false">
      <g fill="none" stroke="currentColor" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round">
        <g transform="rotate(14 68 84)">
          <path d="M48 36h40l-6 44c-1.6 12-26.4 12-28 0L48 36Z" fill="currentColor" fill-opacity=".1"/>
          <path d="M68 92v24M52 118h32"/>
          <path d="M54 60h28" stroke-width="3.5" opacity=".6"/>
        </g>
        <g transform="rotate(-14 132 84)">
          <path d="M112 36h40l-6 44c-1.6 12-26.4 12-28 0l-6-44Z" fill="currentColor" fill-opacity=".1"/>
          <path d="M132 92v24M116 118h32"/>
          <path d="M118 60h28" stroke-width="3.5" opacity=".6"/>
        </g>
      </g>
      <g fill="currentColor">
        <path d="M100 20l3 8 8 3-8 3-3 8-3-8-8-3 8-3 3-8Z"/>
        <circle cx="82" cy="32" r="3.4" opacity=".55"/>
        <circle cx="118" cy="32" r="3.4" opacity=".55"/>
        <circle cx="90" cy="46" r="2.6" opacity=".45"/>
        <circle cx="110" cy="48" r="2.6" opacity=".45"/>
        <circle cx="100" cy="60" r="2.2" opacity=".35"/>
      </g>
      <circle cx="38" cy="52" r="3.2" fill="currentColor" opacity=".35"/>
      <circle cx="162" cy="50" r="3.2" fill="currentColor" opacity=".35"/>
    </svg>`,
    dare: `<svg viewBox="0 0 200 150" aria-hidden="true" focusable="false">
      <g fill="none" stroke="currentColor" stroke-width="5.5" stroke-linejoin="round">
        <path d="M100 24l19 40 44 6-32 31 8 44-39-21-39 21 8-44-32-31 44-6 19-40Z" fill="currentColor" fill-opacity=".12"/>
      </g>
      <path d="M100 50l11 23 25 3-18 18 4 25-22-12-22 12 4-25-18-18 25-3 11-23Z" fill="currentColor" fill-opacity=".2"/>
      <circle cx="100" cy="85" r="8" fill="currentColor" opacity=".55"/>
      <path d="M36 32l3 8 8 3-8 3-3 8-3-8-8-3 8-3 3-8ZM164 100l2.4 6.6 6.6 2.4-6.6 2.4-2.4 6.6-2.4-6.6-6.6-2.4 6.6-2.4 2.4-6.6Z" fill="currentColor"/>
      <circle cx="164" cy="42" r="4" fill="currentColor" opacity=".45"/>
      <circle cx="40" cy="108" r="3" fill="currentColor" opacity=".4"/>
    </svg>`,
    rule: `<svg viewBox="0 0 200 150" aria-hidden="true" focusable="false">
      <g fill="none" stroke="currentColor" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round">
        <rect x="54" y="32" width="92" height="98" rx="12" fill="currentColor" fill-opacity=".08"/>
        <rect x="78" y="20" width="44" height="24" rx="8" fill="currentColor" fill-opacity=".18"/>
        <path d="M72 68l6 7 12-14M72 96l6 7 12-14"/>
        <path d="M104 72h26M104 100h26"/>
      </g>
      <path d="M156 30l2.8 7.4 7.4 2.8-7.4 2.8-2.8 7.4-2.8-7.4-7.4-2.8 7.4-2.8 2.8-7.4ZM42 94l2.4 6.4 6.4 2.4-6.4 2.4-2.4 6.4-2.4-6.4-6.4-2.4 6.4-2.4 2.4-6.4Z" fill="currentColor"/>
      <circle cx="158" cy="104" r="3.6" fill="currentColor" opacity=".4"/>
    </svg>`,
    swap: `<svg viewBox="0 0 200 150" aria-hidden="true" focusable="false">
      <g fill="none" stroke="currentColor" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round">
        <path d="M46 56h96"/>
        <path d="M125 39l17 17-17 17"/>
        <path d="M154 94H58"/>
        <path d="M75 77L58 94l17 17"/>
      </g>
      <path d="M100 24l3 8 8 3-8 3-3 8-3-8-8-3 8-3 3-8Z" fill="currentColor" opacity=".85"/>
      <circle cx="37" cy="114" r="4.5" fill="currentColor" opacity=".35"/>
      <circle cx="164" cy="36" r="4" fill="currentColor" opacity=".35"/>
      <circle cx="100" cy="122" r="3.2" fill="currentColor" opacity=".3"/>
    </svg>`,
    skip: `<svg viewBox="0 0 200 150" aria-hidden="true" focusable="false">
      <g fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round" stroke-linejoin="round">
        <path d="M42 42l52 33-52 33V42Z" fill="currentColor" fill-opacity=".12"/>
        <path d="M100 42l52 33-52 33V42Z" fill="currentColor" fill-opacity=".12"/>
        <path d="M162 43v64"/>
      </g>
      <path d="M40 26l2.4 6.4 6.4 2.4-6.4 2.4L40 43.6l-2.4-6.4-6.4-2.4 6.4-2.4L40 26ZM164 30l2 5.4 5.4 2-5.4 2-2 5.4-2-5.4-5.4-2 5.4-2 2-5.4Z" fill="currentColor" opacity=".85"/>
      <circle cx="36" cy="118" r="4" fill="currentColor" opacity=".35"/>
      <circle cx="100" cy="130" r="3" fill="currentColor" opacity=".3"/>
    </svg>`,
    reverse: `<svg viewBox="0 0 200 150" aria-hidden="true" focusable="false">
      <g fill="none" stroke="currentColor" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round">
        <path d="M68 124V68a32 32 0 0 1 64 0v38"/>
        <path d="M115 90l17 18 17-18"/>
        <path d="M42 92h14M36 104h22" stroke-width="4" opacity=".4"/>
      </g>
      <path d="M52 46l2.8 7.4 7.4 2.8-7.4 2.8L52 66.4l-2.8-7.4-7.4-2.8 7.4-2.8L52 46Z" fill="currentColor" opacity=".85"/>
      <circle cx="152" cy="112" r="4" fill="currentColor" opacity=".35"/>
      <circle cx="40" cy="72" r="3.2" fill="currentColor" opacity=".35"/>
    </svg>`,
    double: `<svg viewBox="0 0 200 150" aria-hidden="true" focusable="false">
      <g fill="none" stroke="currentColor" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round">
        <g opacity=".45" transform="translate(28 -16)">
          <path d="M46 46h64c-1.8 23-12.8 36-32 36S47.8 69 46 46Z" fill="currentColor" fill-opacity=".1"/>
          <path d="M78 82v24M56 108h44"/>
        </g>
        <g transform="translate(-4 4)">
          <path d="M54 58h64c-1.8 23-12.8 36-32 36S55.8 81 54 58Z" fill="currentColor" fill-opacity=".14"/>
          <path d="M86 94v22M64 118h44"/>
          <path d="M62 69c7-4 15-1 24 0s17 4 24 0" stroke-width="3.4" opacity=".8"/>
        </g>
      </g>
      <path d="M39 30l2.8 7.4 7.4 2.8-7.4 2.8L39 50.4l-2.8-7.4-7.4-2.8 7.4-2.8L39 30Z" fill="currentColor"/>
      <path d="M158 96l2.4 6.4 6.4 2.4-6.4 2.4-2.4 6.4-2.4-6.4-6.4-2.4 6.4-2.4 2.4-6.4Z" fill="currentColor" opacity=".8"/>
      <circle cx="164" cy="42" r="4.2" fill="currentColor" opacity=".4"/>
    </svg>`,
    movie: `<svg viewBox="0 0 200 150" aria-hidden="true" focusable="false">
      <g fill="none" stroke="currentColor" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round">
        <rect x="48" y="68" width="104" height="58" rx="10" fill="currentColor" fill-opacity=".08"/>
        <path d="M50 68L148 46l8 22-102 22Z" fill="currentColor" fill-opacity=".18"/>
        <path d="M70 64l10 19M92 59l10 19M114 54l10 19M136 50l9 18" stroke-width="4.2" opacity=".85"/>
        <path d="M100 82l4.8 9.1 10.2 1.5-7.4 7.2 1.8 10.2-9.4-4.9-9.4 4.9 1.8-10.2-7.4-7.2 10.2-1.5L100 82Z" fill="currentColor" fill-opacity=".55" stroke="none"/>
      </g>
      <path d="M36 32l2.8 7.4 7.4 2.8-7.4 2.8L36 52.4l-2.8-7.4-7.4-2.8 7.4-2.8L36 32ZM164 96l2.4 6.4 6.4 2.4-6.4 2.4-2.4 6.4-2.4-6.4-6.4-2.4 6.4-2.4 2.4-6.4Z" fill="currentColor"/>
      <circle cx="162" cy="42" r="4" fill="currentColor" opacity=".4"/>
      <circle cx="42" cy="112" r="3" fill="currentColor" opacity=".4"/>
    </svg>`,
    quote: `<svg viewBox="0 0 200 150" aria-hidden="true" focusable="false">
      <g fill="none" stroke="currentColor" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round">
        <path d="M58 30h84c10 0 18 8 18 18v34c0 10-8 18-18 18h-26l-30 24 6-24H58c-10 0-18-8-18-18V48c0-10 8-18 18-18Z" fill="currentColor" fill-opacity=".08"/>
        <path d="M87 55c0-8 6-14 14-14s14 6 14 14c0 6-4 9-9 12" stroke-width="6"/>
        <circle cx="100" cy="81" r="4" fill="currentColor" stroke="none"/>
      </g>
      <path d="M40 34l2.8 7.4 7.4 2.8-7.4 2.8L40 54.4l-2.8-7.4-7.4-2.8 7.4-2.8L40 34ZM161 96l2.4 6.4 6.4 2.4-6.4 2.4-2.4 6.4-2.4-6.4-6.4-2.4 6.4-2.4 2.4-6.4Z" fill="currentColor"/>
      <circle cx="164" cy="44" r="4" fill="currentColor" opacity=".4"/>
      <circle cx="42" cy="122" r="3" fill="currentColor" opacity=".4"/>
    </svg>`,
  };

  const BACK_EMBLEM = `<svg viewBox="0 0 120 120" aria-hidden="true" focusable="false">
    <g fill="none" stroke="#F6D28A" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round">
      <path d="M34 46h52c-1.5 18-11.5 28-26 28S35.5 64 34 46Z" fill="#F6D28A" fill-opacity=".1"/>
      <path d="M60 74v22M43 98h34"/>
      <path d="M42 56c6-4 12-1 18 0s12 4 18 0" stroke-width="2.5" opacity=".85"/>
      <path d="M83 31c8-10 20-6 17 5-2 8-11 8-17-5Z" fill="#F6D28A" fill-opacity=".16"/>
      <path d="M83 31c-11-1-17 6-9 12 6 3 10-3 9-12Z" fill="#F6D28A" fill-opacity=".16"/>
    </g>
    <circle cx="85" cy="38" r="4.5" fill="#F6D28A"/>
    <circle cx="94" cy="46" r="3.5" fill="#F6D28A"/>
    <path d="M28 24l2.4 6.2 6.2 2.4-6.2 2.4L28 41.2l-2.4-6.2-6.2-2.4 6.2-2.4L28 24ZM96 78l1.7 4.5 4.5 1.7-4.5 1.7L96 90.4l-1.7-4.5-4.5-1.7 4.5-1.7L96 78Z" fill="#F6D28A"/>
  </svg>`;

  const ARROW = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10h11m-4.5-4.5L15 10l-4.5 4.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const CHECK = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4.5 10.5l3.5 3.5 7.5-8" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  const NICE_ICON = '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 4l3.6 7.6 8.2 1.1-6 5.7 1.5 8.2L16 22.7l-7.3 3.9 1.5-8.2-6-5.7 8.2-1.1L16 4Z" fill="currentColor"/></svg>';
  const NAUGHTY_ICON = '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M9.5 8.2l8.2-3.8 8.2 4.6-1.6 10.8-7.8 5-8.4-4.6-1.8-7 3.2-5Z" fill="currentColor"/><path d="M11.8 11.3l5.4-2.2M18.2 20.2l4.4-1.2" fill="none" stroke="rgba(255,255,255,.38)" stroke-width="2" stroke-linecap="round"/></svg>';

  const ICON_SOUND_ON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h3.5l4.5 3.8V5.7L7.5 9.5H4Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M15.5 9a4.2 4.2 0 0 1 0 6M18.2 6.5a7.8 7.8 0 0 1 0 11" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>';
  const ICON_SOUND_OFF = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h3.5l4.5 3.8V5.7L7.5 9.5H4Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M16 9.5l5 5m0-5-5 5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>';

  const CARDS = [
    /* ---------- Take a sip (18) ---------- */
    { type: "sip", amount: 2, title: "Sip happens.", text: "No explanation needed. Take 2 sips." },
    { type: "sip", amount: 1, title: "Santa's watching.", text: "He saw you check your phone. Take 1 sip." },
    { type: "sip", amount: 3, title: "Mistle-toe-tally.", text: "Take 3 sips, then blow a kiss to the player on your right." },
    { type: "sip", amount: 2, title: "Sleigh your thirst.", text: "Take 2 sips. Add a dramatic 'ahhh' for bonus style points." },
    { type: "sip", amount: 3, title: "Naughty list energy.", text: "We both know why. Take 3 sips." },
    { type: "sip", amount: 2, title: "Eggnog o'clock.", text: "It's always eggnog o'clock somewhere. Take 2 sips." },
    { type: "sip", amount: 1, title: "Tinsel trouble.", text: "You're all tangled up. Take 1 sip." },
    { type: "sip", amount: 2, title: "One-horse open sip.", text: "Take 2 sips, then hum two bars of 'Jingle Bells.'" },
    { type: "sip", amount: 2, title: "Frosty reception.", text: "Take 2 sips and flash your best icy stare." },
    { type: "sip", amount: 1, title: "Silent night, extra bright.", text: "Take 1 sip in total silence. Make it dramatic." },
    { type: "sip", amount: 2, title: "Sleigh bells ring.", text: "Take 2 sips and tell the group what you want for Christmas." },
    { type: "sip", amount: 3, title: "Candy cane lane.", text: "Take 3 sips, then compliment the player on your left." },
    { type: "sip", amount: 1, title: "Warm and toasty.", text: "Take 1 sip. Bonus points for a cozy 'mmm.'" },
    { type: "sip", amount: 2, title: "Melted snowman.", text: "You're a puddle of feelings. Take 2 sips." },
    { type: "sip", amount: 3, title: "Bells are ringing.", text: "Take 3 sips, then say 'not again' to the group." },
    { type: "sip", amount: 2, title: "Cuddle weather.", text: "Take 2 sips and tell us your favorite way to stay cozy." },
    { type: "sip", amount: 2, title: "Hot cocoa duties.", text: "Take 2 sips and share an unpopular Christmas food opinion." },
    { type: "sip", amount: 1, title: "Holly jolly thirst.", text: "Take 1 sip and give us your best 'ho ho ho.'" },

    /* ---------- Share the cheer (15) ---------- */
    { type: "give", amount: 2, title: "Secret Santa.", text: "Give 2 sips to the player you'd most trust under the mistletoe." },
    { type: "give", amount: 2, title: "Elf on the shelf.", text: "You've been watching. Give 2 sips to the player who's been quietest." },
    { type: "give", amount: 3, title: "Regift it.", text: "Give 3 sips to any player. It's the thought that counts." },
    { type: "give", amount: 2, title: "Santa's little helper.", text: "Give 2 sips to your partner in crime." },
    { type: "give", amount: 3, title: "Sleigh bell toll.", text: "Give 3 sips to the player with the nicest holiday sweater." },
    { type: "give", amount: 2, title: "Mistletoe moment.", text: "Give 2 sips to your favorite person in the room. Aww." },
    { type: "give", amount: 1, title: "Rudolph's turn.", text: "Give 1 sip to the player with the reddest nose." },
    { type: "give", amount: 2, title: "Stocking stuffer.", text: "Give 2 sips to the player on your left." },
    { type: "give", amount: 1, title: "Wrap star.", text: "Give 1 sip to the player with the best gift-wrapping skills." },
    { type: "give", amount: 1, title: "Christmas bonus.", text: "Give 1 sip to the player with the best laugh." },
    { type: "give", amount: 1, title: "Mistletoe mercy.", text: "Give 1 sip to the player who has been on their best behavior." },
    { type: "give", amount: 2, title: "Reindeer relay.", text: "Give 2 sips to the player on your right." },
    { type: "give", amount: 1, title: "Naughty nomination.", text: "Give 1 sip to the player most likely to peek at their presents." },
    { type: "give", amount: 3, title: "Santa's shout-out.", text: "Give 3 sips to the player who made you laugh this week." },
    { type: "give", amount: 2, title: "Elf delivery.", text: "Give 2 sips to the player who most needs a little extra cheer." },

    /* ---------- All together (14) ---------- */
    { type: "group", amount: 1, title: "Cheers, my dears!", text: "Everyone takes 1 sip. Clink glasses like you mean it." },
    { type: "group", amount: 2, title: "Deck the halls.", text: "Everyone takes 2 sips, then raises a glass to the group." },
    { type: "group", amount: 1, title: "Snowball fight!", text: "Everyone takes 1 sip. No snow required." },
    { type: "group", amount: 2, title: "Group hug.", text: "Everyone takes 2 sips. Group hug optional." },
    { type: "group", amount: 1, title: "Jingle all the way.", text: "Everyone takes 1 sip. Then, on three, shout 'Jingle!'" },
    { type: "group", amount: 1, title: "Silent night.", text: "Everyone takes 1 sip in total silence. Shhh." },
    { type: "group", amount: 1, title: "A toast to Santa.", text: "Everyone takes 1 sip and says one nice thing about the player on their left." },
    { type: "group", amount: 1, title: "Snow day.", text: "Everyone takes 1 sip. Bonus points for looking cozy." },
    { type: "group", amount: 2, title: "Twelve days of sipping.", text: "Everyone takes 2 sips. Count them out loud." },
    { type: "group", amount: 2, title: "Fireside cheers.", text: "Everyone takes 2 sips and toasts to the best part of today." },
    { type: "group", amount: 1, title: "Carol singers.", text: "Everyone takes 1 sip. Then hum one line of any Christmas carol together." },
    { type: "group", amount: 1, title: "Regift confessions.", text: "Everyone takes 1 sip, then shares the worst gift they have ever received in five words." },
    { type: "group", amount: 2, title: "Countdown to cocoa.", text: "Everyone takes 2 sips and counts down from five like it's New Year's Eve." },
    { type: "group", amount: 1, title: "Sleigh selfie.", text: "Everyone takes 1 sip and strikes their best sleigh-ride face." },

    /* ---------- Christmas quiz (20) ---------- */
    { type: "quiz", quiz: "movie", title: "Name that movie.", text: "A boy is left behind when his family flies to Paris for Christmas. Two clumsy robbers try to break in.", answer: "Home Alone" },
    { type: "quiz", quiz: "movie", title: "Name that movie.", text: "A grumpy green creature steals Christmas from a town called Whoville.", answer: "How the Grinch Stole Christmas (The Grinch)" },
    { type: "quiz", quiz: "movie", title: "Name that movie.", text: "A man raised at the North Pole travels to New York to find his long-lost father.", answer: "Elf" },
    { type: "quiz", quiz: "movie", title: "Name that movie.", text: "A boy boards a magical train on Christmas Eve and heads to the North Pole.", answer: "The Polar Express" },
    { type: "quiz", quiz: "movie", title: "Name that movie.", text: "A boy named Ralphie asks Santa for a Red Ryder BB gun.", answer: "A Christmas Story" },
    { type: "quiz", quiz: "movie", title: "Name that movie.", text: "Jack Skellington, king of Halloween Town, discovers a new holiday world and tries to take it over.", answer: "The Nightmare Before Christmas" },
    { type: "quiz", quiz: "movie", title: "Name that movie.", text: "Ebenezer Scrooge gets a visit from three ghosts on Christmas Eve.", answer: "A Christmas Carol" },
    { type: "quiz", quiz: "movie", title: "Name that movie.", text: "A department store Santa goes on trial in New York, and a girl must prove he is real.", answer: "Miracle on 34th Street" },
    { type: "quiz", quiz: "movie", title: "Name that movie.", text: "A young outcast with a glowing red nose saves Christmas.", answer: "Rudolph the Red-Nosed Reindeer" },
    { type: "quiz", quiz: "movie", title: "Name that movie.", text: "A magic hat brings a snowy friend to life, but he must get home before he melts.", answer: "Frosty the Snowman" },
    { type: "quiz", quiz: "quote", title: "Who said that?", text: "“Bah, humbug!”", answer: "Ebenezer Scrooge (A Christmas Carol)" },
    { type: "quiz", quiz: "quote", title: "Who said that?", text: "“Maybe Christmas doesn't come from a store.”", answer: "The Grinch" },
    { type: "quiz", quiz: "quote", title: "Who said that?", text: "“The best way to spread Christmas cheer is singing loud for all to hear.”", answer: "Buddy the Elf" },
    { type: "quiz", quiz: "quote", title: "Who said that?", text: "“God bless us, every one!”", answer: "Tiny Tim (A Christmas Carol)" },
    { type: "quiz", quiz: "quote", title: "Who said that?", text: "“And that's what Christmas is all about, Charlie Brown.”", answer: "Linus (A Charlie Brown Christmas)" },
    { type: "quiz", quiz: "quote", title: "Who said that?", text: "“Every time a bell rings, an angel gets his wings.”", answer: "Zuzu Bailey (It's a Wonderful Life)" },
    { type: "quiz", quiz: "quote", title: "Who said that?", text: "“Rudolph, with your nose so bright, won't you guide my sleigh tonight?”", answer: "Santa Claus" },
    { type: "quiz", quiz: "quote", title: "Who said that?", text: "“Bye Buddy, hope you find your dad!”", answer: "Mr. Narwhal (Elf)" },
    { type: "quiz", quiz: "quote", title: "Who said that?", text: "“Oh, Christmas isn't just a day, it's a frame of mind.”", answer: "Kris Kringle (Miracle on 34th Street)" },
    { type: "quiz", quiz: "quote", title: "Who said that?", text: "“Nobody's walking out on this fun, old-fashioned family Christmas.”", answer: "Clark Griswold (Christmas Vacation)" },

    /* ---------- Christmas dares (25) ---------- */
    { type: "dare", penalty: 3, title: "Santa's voice.", text: "Talk like Santa until your next turn. (Ho ho ho.)" },
    { type: "dare", penalty: 3, title: "Reindeer games.", text: "Do your best reindeer impression. Commit to it." },
    { type: "dare", penalty: 3, title: "Mistletoe karaoke.", text: "Sing the first line of 'Jingle Bells' like an opera star." },
    { type: "dare", penalty: 2, title: "Ugly sweater strut.", text: "Show your best runway pose in honor of the season." },
    { type: "dare", penalty: 2, title: "Jingle bell rock.", text: "Name three of Santa's reindeer in five seconds." },
    { type: "dare", penalty: 2, title: "Sleigh spell.", text: "Spell 'mistletoe' backward out loud. No pressure." },
    { type: "dare", penalty: 3, title: "Text from Santa.", text: "Send a friend 'Merry Christmas, you legend' with zero context." },
    { type: "dare", penalty: 3, title: "Ho ho ho-down.", text: "Do ten seconds of your best elf dance." },
    { type: "dare", penalty: 2, title: "Toast master.", text: "Give a ten-second holiday toast. It must include the word 'tinsel.'" },
    { type: "dare", penalty: 2, title: "Present face.", text: "Do your best 'you shouldn't have!' face when receiving socks." },
    { type: "dare", penalty: 2, title: "Frosty's forecast.", text: "Say 'Let it snow' in the worst accent you can manage." },
    { type: "dare", penalty: 2, title: "Elf audition.", text: "Deliver 'Santa is coming to town' like a movie villain." },
    { type: "dare", penalty: 2, title: "Reindeer roll call.", text: "Give every player a reindeer name in five seconds." },
    { type: "dare", penalty: 2, title: "Christmas charades.", text: "Act out 'decorating a tree' without words. The group guesses in five seconds." },
    { type: "dare", penalty: 2, title: "Accent challenge.", text: "Say 'Merry Christmas' in three different accents." },
    { type: "dare", penalty: 2, title: "Tinsel tongue twister.", text: "Say 'Santa's shiny sleigh bells' three times fast." },
    { type: "dare", penalty: 2, title: "Carol roulette.", text: "Hum a Christmas song. The group has five seconds to guess it." },
    { type: "dare", penalty: 2, title: "Sweet apology.", text: "Apologize to the group like you ate the last mince pie. Be dramatic." },
    { type: "dare", penalty: 2, title: "North Pole news.", text: "Read this headline like a news anchor: 'Elf found napping in toy factory.'" },
    { type: "dare", penalty: 2, title: "Snow globe.", text: "Freeze in a dramatic snow-globe pose for five seconds." },
    { type: "dare", penalty: 2, title: "Christmas countdown.", text: "Name five things Santa puts in his sleigh in five seconds." },
    { type: "dare", penalty: 3, title: "Santa's playlist.", text: "Sing 'Fa-la-la-la-la' to the tune of any song you like." },
    { type: "dare", penalty: 2, title: "Elf on the mic.", text: "Beatbox 'Jingle Bells' for five seconds." },
    { type: "dare", penalty: 2, title: "Gift whisperer.", text: "Guess what the player on your left wants for Christmas. They judge." },
    { type: "dare", penalty: 3, title: "Reindeer traffic.", text: "Direct a reindeer traffic jam for five seconds. Use your arms." },

    /* ---------- New house rules (11) ---------- */
    { type: "rule", title: "Ho ho ho, always.", text: "New rule, new consequences. This stays until the next rule card.", rule: "End every sentence with 'ho ho ho.'" },
    { type: "rule", title: "Elf hands only.", text: "Santa has spoken. Follow this until the next rule card.", rule: "Hold your drink with your non-dominant hand. Every slip = 1 sip." },
    { type: "rule", title: "Jingle, not drink.", text: "Read it, learn it, live it — until the next rule card.", rule: "Nobody may say 'drink' or 'sip.' Say 'jingle' instead. Every slip = 1 sip." },
    { type: "rule", title: "Reindeer rebrand.", text: "Go around the group and pick a reindeer name each. It stays until the next rule card.", rule: "Pick a reindeer name. Everyone answers to theirs until the next rule card." },
    { type: "rule", title: "Cupcake protocol.", text: "New house rule. It stays until the next rule card.", rule: "Call the player on your left 'Cupcake.' Every slip = 1 sip." },
    { type: "rule", title: "Santa say.", text: "Read it out loud. This stays until the next rule card.", rule: "Every time anyone says 'Santa,' they take 1 sip." },
    { type: "rule", title: "No phones at the table.", text: "Phones go face down. This stays until the next rule card.", rule: "Phones stay face down until the next rule card. First to check takes 2 sips." },
    { type: "rule", title: "Antlers up.", text: "A new house rule. It stays until the next rule card.", rule: "Whenever anyone says 'cheers,' everyone makes antlers with their hands. Every slip = 1 sip." },
    { type: "rule", title: "Frosty manners.", text: "Santa has spoken. This stays until the next rule card.", rule: "No saying 'no.' Say 'ho ho ho' instead. Every slip = 1 sip." },
    { type: "rule", title: "Tinsel ta-da.", text: "New rule, new consequences. This stays until the next rule card.", rule: "Every sip must end with a dramatic 'ta-da!' Every slip = 1 sip." },
    { type: "rule", title: "Santa season.", text: "Read it, learn it, live it — until the next rule card.", rule: "Nobody may say 'Christmas.' Say 'Santa season' instead. Every slip = 1 sip." },

    /* ---------- Party twists (12) ---------- */
    { type: "twist", action: "swap", title: "White elephant.", text: "Swap sip totals with another player. Pick who trades places with you." },
    { type: "twist", action: "swap", title: "Gift receipt.", text: "Not quite your size? Swap sip totals with any other player." },
    { type: "twist", action: "swap", title: "Mistletoe mix-up.", text: "Forget the kiss — swap sip totals with another player instead." },
    { type: "twist", action: "swap", title: "Sleigh swap.", text: "Trade sip totals with the player of your choice. No take-backs." },
    { type: "twist", action: "skip", title: "Sleigh pass.", text: "Skip the next player's turn. They can practice their ho ho ho." },
    { type: "twist", action: "skip", title: "Frosty freeze.", text: "The next player is frozen. Skip their turn." },
    { type: "twist", action: "skip", title: "Elf break.", text: "The next player is on cocoa duty. Skip their turn." },
    { type: "twist", action: "reverse", title: "Backwards sleigh.", text: "Reverse the turn order. The sleigh goes the other way now." },
    { type: "twist", action: "reverse", title: "Mirror, mirror.", text: "Reverse the direction of play. From now on, go the other way." },
    { type: "twist", action: "double", title: "Double trouble.", text: "The next card that adds sips counts double." },
    { type: "twist", action: "double", title: "Two for the road.", text: "The next card that adds sips counts twice. Choose your next move carefully." },
    { type: "twist", action: "double", title: "Santa's multiplier.", text: "The next card that adds sips counts double. No, you can't negotiate." },
  ];

  CARDS.forEach((card, index) => {
    card.no = index + 1;
  });

  /* =========================================================
     DOM + state
     ========================================================= */

  const $ = (id) => document.getElementById(id);

  const els = {
    views: {
      setup: $("setup-view"),
      game: $("game-view"),
      results: $("results-view"),
    },
    soundToggle: $("sound-toggle"),
    setupForm: $("setup-form"),
    setupTitle: $("setup-title"),
    playerInputs: $("player-inputs"),
    addPlayer: $("add-player"),
    addPlayerLabel: $("add-player-label"),
    setupError: $("setup-error"),
    cardCount: $("card-count"),
    turnCurrent: $("turn-current"),
    turnTotal: $("turn-total"),
    activeName: $("active-name"),
    progressCopy: $("progress-copy"),
    progressTrack: $("progress-track"),
    progressFill: $("progress-fill"),
    scoreList: $("score-list"),
    statusRow: $("status-row"),
    directionChip: $("direction-chip"),
    doubleChip: $("double-chip"),
    ruleBox: $("rule-box"),
    ruleText: $("rule-text"),
    cardShell: $("card-shell"),
    resultsTitle: $("results-title"),
    resultsSub: $("results-sub"),
    resultLists: $("result-lists"),
    standingsList: $("standings-list"),
    playAgain: $("play-again"),
    editPlayers: $("edit-players"),
    toast: $("toast"),
    confetti: $("confetti"),
    live: $("live-region"),
    snow: $("snow"),
  };

  const state = {
    players: [],
    totalTurns: 16,
    turnIndex: 0,
    activeIndex: 0,
    direction: 1,
    skipNext: false,
    doubleNext: false,
    deck: [],
    card: null,
    selectedTarget: null,
    activeRule: null,
    busy: false,
    soundOn: true,
  };

  let draft = [{ name: "" }, { name: "" }];
  let toastTimer = null;
  let confettiTimer = null;
  let announceTimer = null;
  let audioCtx = null;
  let masterGain = null;
  let noiseBuffer = null;
  let musicBuffer = null;
  let musicSource = null;
  let musicGain = null;
  let activeView = "setup";

  const SOUND_KEY = "jingle-sips-sound";
  const MUSIC_VOLUME = 0.22;
  const MUSIC_SAMPLE_RATE = 22050;
  const MUSIC_BPM = 112;
  const TAU = Math.PI * 2;

  /* =========================================================
     Small helpers
     ========================================================= */

  const ESCAPE_MAP = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };

  function esc(value) {
    return String(value).replace(/[&<>"']/g, (character) => ESCAPE_MAP[character]);
  }

  function plural(amount, singular = "sip", pluralForm = "sips") {
    return amount === 1 ? singular : pluralForm;
  }

  function initials(name, fallbackIndex) {
    const trimmed = String(name || "").trim();
    const character = trimmed ? Array.from(trimmed)[0] : String(fallbackIndex + 1);
    return esc(character.toUpperCase());
  }

  function prefersReduced() {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  function avatarHTML(player, extraClass = "") {
    return `<span class="avatar ${extraClass}" style="--avatar:${player.color}" aria-hidden="true">${initials(player.name, player.id)}</span>`;
  }

  function formatNames(names) {
    if (names.length === 1) return names[0];
    if (names.length === 2) return `${names[0]} & ${names[1]}`;
    return `${names.slice(0, -1).join(", ")} & ${names[names.length - 1]}`;
  }

  function shuffled(list) {
    const array = list.slice();
    for (let i = array.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
  }

  function announce(message) {
    window.clearTimeout(announceTimer);
    els.live.textContent = "";
    announceTimer = window.setTimeout(() => {
      els.live.textContent = message;
    }, 60);
  }

  function nextPlayerIndex(index, steps = 1) {
    const count = state.players.length;
    if (!count) return 0;
    return (((index + state.direction * steps) % count) + count) % count;
  }

  function effectiveValue(card, field) {
    const base = Number(card[field]) || 0;
    return base * (state.doubleNext ? 2 : 1);
  }

  function cardMeta(card) {
    if (card.type === "twist") {
      return TWIST_META[card.action] || { label: "Party twist", icon: MINI_ICONS.swap };
    }
    return { label: TYPES[card.type].label, icon: MINI_ICONS[card.type] };
  }

  function cardArt(card) {
    if (card.type === "quiz") return ARTS[card.quiz === "quote" ? "quote" : "movie"];
    return ARTS[card.type === "twist" ? card.action : card.type] || ARTS.dare;
  }

  /* =========================================================
     Sound (Christmas music, sleigh bells, chimes, and ho-ho-ho — no audio files needed)
     ========================================================= */

  function readSoundPreference() {
    try {
      const stored = window.localStorage.getItem(SOUND_KEY);
      if (stored === "off") state.soundOn = false;
      if (stored === "on") state.soundOn = true;
    } catch (error) {
      /* storage can be blocked — keep the default */
    }
  }

  function persistSoundPreference() {
    try {
      window.localStorage.setItem(SOUND_KEY, state.soundOn ? "on" : "off");
    } catch (error) {
      /* storage can be blocked — ignore */
    }
  }

  function getAudioContext() {
    if (!state.soundOn) return null;
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return null;
    try {
      if (!audioCtx) {
        audioCtx = new AudioContextClass();
        masterGain = audioCtx.createGain();
        masterGain.gain.value = 1;
        masterGain.connect(audioCtx.destination);
      }
      if (audioCtx.state === "suspended" && typeof audioCtx.resume === "function") {
        audioCtx.resume().catch(() => {});
      }
      return audioCtx;
    } catch (error) {
      return null;
    }
  }

  function tone(freq, offset, duration, options = {}) {
    const ctx = getAudioContext();
    if (!ctx) return;
    const type = options.type || "sine";
    const volume = options.volume === undefined ? 0.04 : options.volume;
    const start = ctx.currentTime + offset;
    try {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, start);
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.exponentialRampToValueAtTime(volume, start + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
      osc.connect(gain);
      gain.connect(masterGain || ctx.destination);
      osc.start(start);
      osc.stop(start + duration + 0.04);
    } catch (error) {
      /* sound is optional */
    }
  }

  function getNoiseBuffer(ctx) {
    if (noiseBuffer) return noiseBuffer;
    const length = Math.floor(ctx.sampleRate * 1.2);
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let seed = 0x5eed1234;
    for (let i = 0; i < length; i += 1) {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      data[i] = seed / 2147483648 - 1;
    }
    noiseBuffer = buffer;
    return noiseBuffer;
  }

  function bellTone(freq, offset, duration, volume) {
    tone(freq, offset, duration, { volume });
    tone(freq * 2.01, offset, duration * 0.65, { volume: volume * 0.34 });
    tone(freq * 2.99, offset, duration * 0.4, { volume: volume * 0.16 });
  }

  function sleighBells(offset = 0, options = {}) {
    const ctx = getAudioContext();
    if (!ctx) return;
    const strikes = options.strikes || 5;
    const gap = options.gap || 0.085;
    const decay = Math.min(0.07, gap * 0.8);
    const volume = options.volume === undefined ? 0.045 : options.volume;
    try {
      const start = ctx.currentTime + offset;
      const source = ctx.createBufferSource();
      source.buffer = getNoiseBuffer(ctx);
      const band = ctx.createBiquadFilter();
      band.type = "bandpass";
      band.frequency.setValueAtTime(5700, start);
      band.Q.setValueAtTime(0.9, start);
      const gain = ctx.createGain();
      for (let i = 0; i < strikes; i += 1) {
        const t = start + i * gap;
        const level = volume * (i % 2 === 0 ? 1 : 0.72);
        gain.gain.setValueAtTime(0.0001, t);
        gain.gain.exponentialRampToValueAtTime(Math.max(level, 0.0002), t + 0.008);
        gain.gain.exponentialRampToValueAtTime(0.0001, t + decay);
      }
      source.connect(band);
      band.connect(gain);
      gain.connect(masterGain || ctx.destination);
      source.start(start, 0.1, strikes * gap + 0.05);
    } catch (error) {
      /* sound is optional */
    }
  }

  function hoHoHo(offset = 0) {
    const ctx = getAudioContext();
    if (!ctx) return;
    const syllables = [
      [196.0, 0],
      [174.61, 0.22],
      [146.83, 0.44],
    ];
    syllables.forEach(([freq, delay], index) => {
      const start = ctx.currentTime + offset + delay;
      try {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(freq, start);
        osc.frequency.exponentialRampToValueAtTime(freq * 0.78, start + 0.22);
        gain.gain.setValueAtTime(0.0001, start);
        gain.gain.exponentialRampToValueAtTime(0.06 - index * 0.01, start + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.22);
        osc.connect(gain);
        gain.connect(masterGain || ctx.destination);
        osc.start(start);
        osc.stop(start + 0.26);
      } catch (error) {
        /* sound is optional */
      }
    });
  }

  function buildMusicBuffer(ctx) {
    const beat = 60 / MUSIC_BPM;
    const length = Math.round(64 * beat * MUSIC_SAMPLE_RATE);
    const buffer = ctx.createBuffer(1, length, MUSIC_SAMPLE_RATE);
    const data = buffer.getChannelData(0);

    function addSample(index, value) {
      const wrapped = ((index % length) + length) % length;
      data[wrapped] += value;
    }

    function addBell(freq, atBeat, level, ringSeconds) {
      const start = Math.round(atBeat * beat * MUSIC_SAMPLE_RATE);
      const count = Math.round(ringSeconds * MUSIC_SAMPLE_RATE);
      const attackSamples = Math.max(1, Math.round(0.006 * MUSIC_SAMPLE_RATE));
      const tailSamples = Math.max(1, Math.round(0.04 * MUSIC_SAMPLE_RATE));
      const decay1 = Math.exp(-1 / (0.28 * MUSIC_SAMPLE_RATE));
      const decay2 = Math.exp(-1 / (0.16 * MUSIC_SAMPLE_RATE));
      const decay3 = Math.exp(-1 / (0.1 * MUSIC_SAMPLE_RATE));
      let env1 = 1;
      let env2 = 0.32;
      let env3 = 0.13;
      const p1 = { sin: 0, cos: 1, sinStep: Math.sin((TAU * freq) / MUSIC_SAMPLE_RATE), cosStep: Math.cos((TAU * freq) / MUSIC_SAMPLE_RATE) };
      const p2 = { sin: 0, cos: 1, sinStep: Math.sin((TAU * freq * 2.01) / MUSIC_SAMPLE_RATE), cosStep: Math.cos((TAU * freq * 2.01) / MUSIC_SAMPLE_RATE) };
      const p3 = { sin: 0, cos: 1, sinStep: Math.sin((TAU * freq * 3.02) / MUSIC_SAMPLE_RATE), cosStep: Math.cos((TAU * freq * 3.02) / MUSIC_SAMPLE_RATE) };
      for (let i = 0; i < count; i += 1) {
        let shape = 1;
        if (i < attackSamples) shape *= i / attackSamples;
        const remain = count - i;
        if (remain < tailSamples) shape *= remain / tailSamples;
        const value = (p1.sin * env1 + p2.sin * env2 + p3.sin * env3) * shape;
        addSample(start + i, value * level);
        env1 *= decay1;
        env2 *= decay2;
        env3 *= decay3;
        const n1 = p1.sin * p1.cosStep + p1.cos * p1.sinStep;
        p1.cos = p1.cos * p1.cosStep - p1.sin * p1.sinStep;
        p1.sin = n1;
        const n2 = p2.sin * p2.cosStep + p2.cos * p2.sinStep;
        p2.cos = p2.cos * p2.cosStep - p2.sin * p2.sinStep;
        p2.sin = n2;
        const n3 = p3.sin * p3.cosStep + p3.cos * p3.sinStep;
        p3.cos = p3.cos * p3.cosStep - p3.sin * p3.sinStep;
        p3.sin = n3;
      }
    }

    function addPad(freq, atBeat, beats, level) {
      const start = Math.round(atBeat * beat * MUSIC_SAMPLE_RATE);
      const duration = beats * beat;
      const count = Math.round(duration * MUSIC_SAMPLE_RATE);
      const attackSamples = Math.max(1, Math.round(0.35 * MUSIC_SAMPLE_RATE));
      const releaseSamples = Math.max(1, Math.round(0.5 * MUSIC_SAMPLE_RATE));
      const sinStep = Math.sin((TAU * freq) / MUSIC_SAMPLE_RATE);
      const cosStep = Math.cos((TAU * freq) / MUSIC_SAMPLE_RATE);
      let sin = 0;
      let cos = 1;
      for (let i = 0; i < count; i += 1) {
        let shape = 1;
        if (i < attackSamples) shape *= i / attackSamples;
        const remain = count - i;
        if (remain < releaseSamples) shape *= remain / releaseSamples;
        addSample(start + i, sin * shape * level);
        const next = sin * cosStep + cos * sinStep;
        cos = cos * cosStep - sin * sinStep;
        sin = next;
      }
    }

    function addBass(freq, atBeat, beats, level) {
      const start = Math.round(atBeat * beat * MUSIC_SAMPLE_RATE);
      const ring = Math.min(1.3, beats * beat + 0.4);
      const count = Math.round(ring * MUSIC_SAMPLE_RATE);
      const attackSamples = Math.max(1, Math.round(0.02 * MUSIC_SAMPLE_RATE));
      const tailSamples = Math.max(1, Math.round(0.05 * MUSIC_SAMPLE_RATE));
      const decay = Math.exp(-1 / (0.36 * MUSIC_SAMPLE_RATE));
      let env = 1;
      const step = (TAU * freq) / MUSIC_SAMPLE_RATE;
      const p1 = { sin: 0, cos: 1, sinStep: Math.sin(step), cosStep: Math.cos(step) };
      const p2 = { sin: 0, cos: 1, sinStep: Math.sin(step * 2), cosStep: Math.cos(step * 2) };
      for (let i = 0; i < count; i += 1) {
        let shape = 1;
        if (i < attackSamples) shape *= i / attackSamples;
        const remain = count - i;
        if (remain < tailSamples) shape *= remain / tailSamples;
        addSample(start + i, (p1.sin + 0.35 * p2.sin) * env * shape * level);
        env *= decay;
        const n1 = p1.sin * p1.cosStep + p1.cos * p1.sinStep;
        p1.cos = p1.cos * p1.cosStep - p1.sin * p1.sinStep;
        p1.sin = n1;
        const n2 = p2.sin * p2.cosStep + p2.cos * p2.sinStep;
        p2.cos = p2.cos * p2.cosStep - p2.sin * p2.sinStep;
        p2.sin = n2;
      }
    }

    let rng = 0x51f15e;
    function addJingle(atBeat, level) {
      const start = Math.round(atBeat * beat * MUSIC_SAMPLE_RATE);
      const seconds = 0.16;
      const count = Math.round(seconds * MUSIC_SAMPLE_RATE);
      for (let i = 0; i < count; i += 1) {
        const t = i / MUSIC_SAMPLE_RATE;
        rng = (Math.imul(rng, 1664525) + 1013904223) >>> 0;
        const noise = rng / 2147483648 - 1;
        const env = Math.min(1, t / 0.004) * Math.exp(-t / 0.04) * Math.min(1, (seconds - t) / 0.02);
        const shimmer = 0.58 + 0.42 * Math.sin(TAU * 5600 * t);
        addSample(start + i, noise * shimmer * env * level);
      }
    }

    const PITCH = { C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, G5: 783.99 };
    const melody = [
      ["E5", 0, 1], ["E5", 1, 1], ["E5", 2, 2],
      ["E5", 4, 1], ["E5", 5, 1], ["E5", 6, 2],
      ["E5", 8, 1], ["G5", 9, 1], ["C5", 10, 1], ["D5", 11, 1],
      ["E5", 12, 3],
      ["F5", 16, 1], ["F5", 17, 1], ["F5", 18, 1], ["F5", 19, 1],
      ["F5", 20, 1], ["E5", 21, 1], ["E5", 22, 1], ["E5", 23, 1],
      ["E5", 24, 1], ["D5", 25, 1], ["D5", 26, 1], ["E5", 27, 1],
      ["D5", 28, 1], ["G5", 29, 1.5],
      ["E5", 32, 1], ["E5", 33, 1], ["E5", 34, 2],
      ["E5", 36, 1], ["E5", 37, 1], ["E5", 38, 2],
      ["E5", 40, 1], ["G5", 41, 1], ["C5", 42, 1], ["D5", 43, 1],
      ["E5", 44, 3],
      ["F5", 48, 1], ["F5", 49, 1], ["F5", 50, 1], ["F5", 51, 1],
      ["F5", 52, 1], ["E5", 53, 1], ["E5", 54, 1], ["E5", 55, 1],
      ["G5", 56, 1], ["G5", 57, 1], ["F5", 58, 1], ["D5", 59, 1],
      ["C5", 60, 4],
    ];
    melody.forEach(([name, atBeat, beats]) => {
      addBell(PITCH[name], atBeat, 0.26, Math.min(2, beats * beat + 0.6));
    });

    const CHORDS = {
      C: [130.81, 164.81, 196.0],
      F: [174.61, 220.0, 261.63],
      G: [196.0, 246.94, 293.66],
    };
    const BASS = { C: 65.41, F: 87.31, G: 98.0 };
    const chordBars = ["C", "C", "C", "C", "F", "C", "G", "G", "C", "C", "C", "C", "F", "C", "G", "C"];
    chordBars.forEach((name, bar) => {
      const at = bar * 4;
      CHORDS[name].forEach((freq) => addPad(freq, at, 4, 0.034));
      addBass(BASS[name], at, 2, 0.11);
      addBass(BASS[name], at + 2, 2, 0.08);
      [0.5, 1.0, 1.5, 2.5, 3.0, 3.5].forEach((offset, index) => {
        addJingle(at + offset, index === 1 || index === 4 ? 0.07 : 0.048);
      });
    });

    let peak = 0;
    for (let i = 0; i < length; i += 1) {
      const value = Math.abs(data[i]);
      if (value > peak) peak = value;
    }
    if (peak > 0) {
      const scale = 0.82 / peak;
      for (let i = 0; i < length; i += 1) data[i] *= scale;
    }
    return buffer;
  }

  function startMusic() {
    if (!state.soundOn || activeView !== "game" || musicSource) return;
    const ctx = getAudioContext();
    if (!ctx) return;
    try {
      if (!musicBuffer) musicBuffer = buildMusicBuffer(ctx);
      const source = ctx.createBufferSource();
      source.buffer = musicBuffer;
      source.loop = true;
      const gain = ctx.createGain();
      const now = ctx.currentTime;
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(MUSIC_VOLUME, now + 1.2);
      source.connect(gain);
      gain.connect(masterGain || ctx.destination);
      source.start();
      musicSource = source;
      musicGain = gain;
    } catch (error) {
      musicSource = null;
      musicGain = null;
    }
  }

  function stopMusic() {
    if (!musicSource) return;
    const ctx = audioCtx;
    const source = musicSource;
    const gain = musicGain;
    musicSource = null;
    musicGain = null;
    try {
      if (ctx && gain) {
        const now = ctx.currentTime;
        if (typeof gain.gain.cancelAndHoldAtTime === "function") gain.gain.cancelAndHoldAtTime(now);
        else gain.gain.cancelScheduledValues(now);
        gain.gain.setTargetAtTime(0.0001, now, 0.06);
      }
    } catch (error) {
      /* sound is optional */
    }
    window.setTimeout(() => {
      try {
        source.stop();
      } catch (error) {
        /* already stopped */
      }
      try {
        source.disconnect();
      } catch (error) {
        /* already disconnected */
      }
      try {
        if (gain) gain.disconnect();
      } catch (error) {
        /* already disconnected */
      }
    }, 350);
  }

  function playChime(kind) {
    if (!state.soundOn) return;
    switch (kind) {
      case "tick":
        tone(880, 0, 0.06, { type: "triangle", volume: 0.022 });
        break;
      case "draw":
        sleighBells(0, { strikes: 5, gap: 0.075, volume: 0.05 });
        [587.33, 739.99, 880].forEach((freq, index) => {
          tone(freq, index * 0.055, 0.26, { type: "triangle", volume: 0.034 });
        });
        bellTone(1174.66, 0.165, 0.32, 0.016);
        break;
      case "start":
        sleighBells(0, { strikes: 7, gap: 0.08, volume: 0.055 });
        [523.25, 659.25, 783.99].forEach((freq, index) => {
          bellTone(freq, index * 0.075, 0.34, 0.032);
        });
        break;
      case "sip":
        tone(392, 0, 0.16, { volume: 0.04 });
        tone(523.25, 0.08, 0.28, { volume: 0.035 });
        bellTone(783.99, 0.16, 0.3, 0.016);
        break;
      case "cheers":
        [523.25, 659.25, 783.99].forEach((freq, index) => {
          tone(freq, index * 0.06, 0.3, { type: "triangle", volume: 0.034 });
        });
        tone(1046.5, 0.18, 0.4, { volume: 0.022 });
        sleighBells(0.04, { strikes: 5, gap: 0.075, volume: 0.05 });
        hoHoHo(0.24);
        break;
      case "rule":
        tone(440, 0, 0.2, { volume: 0.035 });
        tone(587.33, 0.11, 0.3, { volume: 0.03 });
        bellTone(440, 0.02, 0.5, 0.02);
        break;
      case "win":
        [659.25, 783.99, 1046.5].forEach((freq, index) => {
          tone(freq, index * 0.07, 0.34, { type: "triangle", volume: 0.038 });
        });
        bellTone(1318.51, 0.16, 0.36, 0.018);
        sleighBells(0.02, { strikes: 4, gap: 0.07, volume: 0.045 });
        break;
      case "swap":
        sleighBells(0, { strikes: 3, gap: 0.075, volume: 0.04 });
        tone(659.25, 0, 0.16, { type: "triangle", volume: 0.034 });
        tone(523.25, 0.1, 0.2, { type: "triangle", volume: 0.034 });
        tone(659.25, 0.22, 0.26, { type: "triangle", volume: 0.03 });
        break;
      case "skip":
        sleighBells(0, { strikes: 3, gap: 0.07, volume: 0.038 });
        tone(783.99, 0, 0.12, { type: "triangle", volume: 0.03 });
        tone(987.77, 0.07, 0.12, { type: "triangle", volume: 0.03 });
        tone(1174.66, 0.14, 0.22, { type: "triangle", volume: 0.028 });
        break;
      case "reverse":
        sleighBells(0, { strikes: 3, gap: 0.07, volume: 0.04 });
        tone(659.25, 0, 0.16, { type: "triangle", volume: 0.032 });
        tone(783.99, 0.1, 0.16, { type: "triangle", volume: 0.032 });
        tone(659.25, 0.2, 0.24, { type: "triangle", volume: 0.03 });
        break;
      case "double":
        [523.25, 659.25, 783.99, 1046.5].forEach((freq, index) => {
          tone(freq, index * 0.055, 0.28, { type: "triangle", volume: 0.034 });
        });
        sleighBells(0, { strikes: 6, gap: 0.075, volume: 0.055 });
        hoHoHo(0.12);
        break;
      case "end": {
        const melody = [
          [659.25, 0],
          [659.25, 0.22],
          [659.25, 0.44],
          [659.25, 0.72],
          [659.25, 0.94],
          [659.25, 1.16],
          [783.99, 1.4],
          [523.25, 1.72],
          [587.33, 1.94],
          [659.25, 2.16],
        ];
        sleighBells(0, { strikes: 8, gap: 0.08, volume: 0.055 });
        sleighBells(1.35, { strikes: 5, gap: 0.08, volume: 0.045 });
        melody.forEach(([freq, offset]) => {
          bellTone(freq, offset, 0.36, 0.036);
          tone(freq * 2, offset, 0.17, { volume: 0.008 });
        });
        hoHoHo(2.72);
        break;
      }
      default:
        break;
    }
  }

  function silenceMaster() {
    if (!audioCtx || !masterGain) return;
    try {
      const now = audioCtx.currentTime;
      masterGain.gain.cancelScheduledValues(now);
      masterGain.gain.setValueAtTime(0, now);
    } catch (error) {
      /* sound is optional */
    }
  }

  function updateSoundButton() {
    els.soundToggle.innerHTML = state.soundOn ? ICON_SOUND_ON : ICON_SOUND_OFF;
    els.soundToggle.setAttribute("aria-pressed", String(state.soundOn));
    els.soundToggle.title = state.soundOn ? "Mute sound and music" : "Turn sound and music on";
  }

  function handleSoundToggle() {
    state.soundOn = !state.soundOn;
    persistSoundPreference();
    updateSoundButton();
    if (!state.soundOn) {
      silenceMaster();
      stopMusic();
      return;
    }
    const ctx = getAudioContext();
    if (ctx && masterGain) {
      const now = ctx.currentTime;
      masterGain.gain.cancelScheduledValues(now);
      masterGain.gain.setValueAtTime(1, now);
    }
    playChime("tick");
    startMusic();
  }

  /* =========================================================
     Background snow + confetti
     ========================================================= */

  function createSnow() {
    if (prefersReduced()) return;
    const count = window.innerWidth < 640 ? 16 : 28;
    const fragment = document.createDocumentFragment();
    for (let i = 0; i < count; i += 1) {
      const flake = document.createElement("span");
      flake.className = "snowflake";
      const size = (Math.random() * 2.6 + 2).toFixed(1);
      const duration = Math.random() * 12 + 13;
      const delay = Math.random() * duration;
      const drift = (Math.random() * 160 - 80).toFixed(0);
      const opacity = (Math.random() * 0.35 + 0.3).toFixed(2);
      flake.style.cssText = `--x:${(Math.random() * 100).toFixed(2)}vw;--size:${size}px;--duration:${duration.toFixed(1)}s;--delay:-${delay.toFixed(1)}s;--drift:${drift}px;--opacity:${opacity};`;
      fragment.appendChild(flake);
    }
    els.snow.appendChild(fragment);
  }

  function clearConfetti() {
    window.clearTimeout(confettiTimer);
    els.confetti.innerHTML = "";
  }

  function launchConfetti() {
    if (prefersReduced()) return;
    clearConfetti();
    const colors = ["#F2C15C", "#FFF7E8", "#D6404A", "#2E9A6D", "#F4A261", "#E8A0B4", "#9CC4EE"];
    const pieceCount = window.innerWidth < 640 ? 56 : 84;
    const fragment = document.createDocumentFragment();
    for (let i = 0; i < pieceCount; i += 1) {
      const piece = document.createElement("i");
      piece.className = "confetti-piece";
      const width = (Math.random() * 7 + 5).toFixed(1);
      const height = (Math.random() * 6 + 6).toFixed(1);
      const left = (Math.random() * 100).toFixed(2);
      const delay = (Math.random() * 0.7).toFixed(2);
      const duration = (Math.random() * 1.8 + 2.8).toFixed(2);
      const drift = (Math.random() * 220 - 110).toFixed(0);
      const rotation = (Math.random() * 900 + 240).toFixed(0);
      const roll = Math.random();
      const radius = roll < 0.35 ? "50%" : roll < 0.6 ? "2px" : "0";
      piece.style.cssText = `left:${left}%;width:${width}px;height:${height}px;background:${colors[i % colors.length]};border-radius:${radius};--drift:${drift}px;--rot:${rotation}deg;animation-delay:${delay}s;animation-duration:${duration}s;`;
      fragment.appendChild(piece);
    }
    els.confetti.appendChild(fragment);
    confettiTimer = window.setTimeout(() => {
      els.confetti.innerHTML = "";
    }, 5600);
  }

  /* =========================================================
     Views + toast
     ========================================================= */

  function showView(name) {
    activeView = name;
    Object.keys(els.views).forEach((key) => {
      const view = els.views[key];
      const active = key === name;
      view.classList.toggle("is-active", active);
      view.setAttribute("aria-hidden", String(!active));
      view.inert = !active;
    });
    if (name === "game") startMusic();
    else stopMusic();
    window.scrollTo({ top: 0, behavior: prefersReduced() ? "auto" : "smooth" });
  }

  function showToast(message) {
    window.clearTimeout(toastTimer);
    els.toast.textContent = message;
    els.toast.classList.remove("is-showing");
    // Restart the transition when two toasts arrive close together.
    void els.toast.offsetWidth;
    els.toast.classList.add("is-showing");
    toastTimer = window.setTimeout(() => {
      els.toast.classList.remove("is-showing");
    }, 2300);
  }

  /* =========================================================
     Setup screen
     ========================================================= */

  function renderDraftPlayers(focusIndex = null) {
    els.playerInputs.innerHTML = draft
      .map((player, index) => {
        const color = COLORS[index % COLORS.length];
        return `<div class="player-row">
          <span class="avatar draft-avatar" style="--avatar:${color}" aria-hidden="true">${initials(player.name, index)}</span>
          <input class="player-name-input" type="text" maxlength="14" autocomplete="off" spellcheck="false" placeholder="Player ${index + 1}" aria-label="Player ${index + 1} name" value="${esc(player.name)}" data-index="${index}">
          <button type="button" class="remove-player" data-remove="${index}" aria-label="Remove player ${index + 1}" ${draft.length <= 2 ? "disabled" : ""}>
            <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 4l8 8m0-8-8 8" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>
          </button>
        </div>`;
      })
      .join("");
    updateAddButton();
    if (focusIndex !== null) {
      const input = els.playerInputs.querySelector(`input[data-index="${focusIndex}"]`);
      if (input) input.focus();
    }
  }

  function updateAddButton() {
    const full = draft.length >= 8;
    els.addPlayer.disabled = full;
    els.addPlayerLabel.textContent = full ? "That's a full sleigh (8 max)" : "Add another player";
  }

  function clearSetupError() {
    els.setupError.hidden = true;
    els.setupError.textContent = "";
    els.playerInputs.querySelectorAll('[aria-invalid="true"]').forEach((input) => {
      input.removeAttribute("aria-invalid");
    });
  }

  function showSetupError(message, input) {
    els.setupError.textContent = message;
    els.setupError.hidden = false;
    if (input) {
      input.setAttribute("aria-invalid", "true");
      input.focus();
      if (typeof input.select === "function") input.select();
    }
  }

  function handleAddPlayer() {
    if (draft.length >= 8) return;
    clearSetupError();
    draft.push({ name: "" });
    renderDraftPlayers(draft.length - 1);
  }

  function handlePlayerInput(event) {
    const input = event.target.closest(".player-name-input");
    if (!input) return;
    const index = Number(input.dataset.index);
    if (!Number.isInteger(index) || !draft[index]) return;
    draft[index].name = input.value;
    const avatar = input.closest(".player-row").querySelector(".avatar");
    if (avatar) avatar.innerHTML = initials(input.value, index);
    if (!els.setupError.hidden || input.hasAttribute("aria-invalid")) clearSetupError();
  }

  function handlePlayerClick(event) {
    const button = event.target.closest(".remove-player");
    if (!button || button.disabled) return;
    if (draft.length <= 2) return;
    const index = Number(button.dataset.remove);
    if (!Number.isInteger(index) || index < 0 || index >= draft.length) return;
    clearSetupError();
    draft.splice(index, 1);
    renderDraftPlayers();
  }

  function handleSetupSubmit(event) {
    event.preventDefault();
    clearSetupError();

    const typed = draft.map((player) => player.name.trim());
    const seen = new Set();

    for (let i = 0; i < typed.length; i += 1) {
      const name = typed[i];
      if (!name) continue;
      const key = name.toLowerCase();
      if (seen.has(key)) {
        const input = els.playerInputs.querySelector(`input[data-index="${i}"]`);
        showSetupError(`"${name}" is already in the sleigh. Give each player a different name.`, input);
        return;
      }
      seen.add(key);
    }

    const used = new Set(seen);
    const names = typed.map((name, index) => {
      if (name) return name;
      let candidate = `Player ${index + 1}`;
      let suffix = 1;
      while (used.has(candidate.toLowerCase())) {
        suffix += 1;
        candidate = `Player ${index + 1} ${suffix}`;
      }
      used.add(candidate.toLowerCase());
      return candidate;
    });

    const checkedRound = els.setupForm.querySelector('input[name="rounds"]:checked');
    const totalTurns = checkedRound ? Number(checkedRound.value) : 16;
    draft = names.map((name) => ({ name }));
    startGame(names, totalTurns);
  }

  /* =========================================================
     Deck building
     ========================================================= */

  function buildDeck(totalTurns) {
    const recipe = RECIPES[totalTurns] || RECIPES[16];
    const pools = {};
    TYPE_ORDER.forEach((type) => {
      pools[type] = shuffled(CARDS.filter((card) => card.type === type));
    });

    let sequence = [];
    TYPE_ORDER.forEach((type) => {
      for (let i = 0; i < recipe[type]; i += 1) sequence.push(type);
    });

    // Start with a prompt or a dare, never a rule or twist. Keep rules apart.
    const openers = new Set(["sip", "give", "group", "dare"]);
    for (let attempt = 0; attempt < 120; attempt += 1) {
      sequence = shuffled(sequence);
      const firstOk = openers.has(sequence[0]);
      const rulesOk = sequence.every((type, index) => type !== "rule" || (index > 0 && sequence[index - 1] !== "rule"));
      if (firstOk && rulesOk) break;
    }

    return sequence.map((type) => {
      if (!pools[type].length) {
        pools[type] = shuffled(CARDS.filter((card) => card.type === type));
      }
      return pools[type].pop();
    });
  }

  /* =========================================================
     Game screen
     ========================================================= */

  function startGame(names, totalTurns) {
    state.players = names.map((name, index) => ({
      id: index,
      name,
      score: 0,
      color: COLORS[index % COLORS.length],
    }));
    state.totalTurns = totalTurns;
    state.turnIndex = 0;
    state.activeIndex = 0;
    state.direction = 1;
    state.skipNext = false;
    state.doubleNext = false;
    state.deck = buildDeck(totalTurns);
    state.card = null;
    state.selectedTarget = null;
    state.activeRule = null;
    state.busy = false;

    clearConfetti();
    showView("game");
    els.turnTotal.textContent = String(state.totalTurns);
    els.progressTrack.setAttribute("aria-valuemax", String(state.totalTurns));
    renderTurnHeader();
    renderScoreboard();
    renderCardBack();
    focusDraw();
    playChime("start");
    announce(`Game started. ${state.players[0].name}, you're up. Tap the deck to draw.`);
  }

  function renderTurnHeader() {
    const active = state.players[state.activeIndex];
    const completed = state.turnIndex;
    const percent = Math.round((completed / state.totalTurns) * 100);
    els.activeName.textContent = active.name;
    els.turnCurrent.textContent = String(state.turnIndex + 1);
    els.turnTotal.textContent = String(state.totalTurns);
    els.progressFill.style.width = `${percent}%`;
    els.progressCopy.textContent = `${percent}%`;
    els.progressTrack.setAttribute("aria-valuenow", String(completed));
    els.progressTrack.setAttribute("aria-valuetext", `${completed} of ${state.totalTurns} turns complete`);
  }

  function renderScoreboard(hitIds = []) {
    els.scoreList.innerHTML = state.players
      .map((player, index) => {
        const isActive = index === state.activeIndex;
        const isHit = hitIds.includes(player.id);
        return `<li class="score-row${isActive ? " is-active" : ""}${isHit ? " is-bump" : ""}">
          ${avatarHTML(player)}
          <span class="score-name">
            <span class="score-name-text">${esc(player.name)}</span>
            ${isActive ? '<span class="turn-tag">up</span>' : ""}
          </span>
          <span class="score-value"><strong>${player.score}</strong><small>${plural(player.score)}</small></span>
        </li>`;
      })
      .join("");

    const showDirection = state.direction === -1;
    const showDouble = state.doubleNext;
    els.directionChip.hidden = !showDirection;
    els.doubleChip.hidden = !showDouble;
    els.statusRow.hidden = !showDirection && !showDouble;

    if (state.activeRule) {
      els.ruleBox.hidden = false;
      els.ruleText.textContent = state.activeRule;
    } else {
      els.ruleBox.hidden = true;
      els.ruleText.textContent = "";
    }
  }

  function renderCardBack() {
    const active = state.players[state.activeIndex];
    els.cardShell.innerHTML = `<button type="button" class="card card--back" id="draw-card" aria-label="Draw a card for ${esc(active.name)}">
      <span class="back-inner">
        <span class="back-top">
          <span class="back-kicker">The festive deck</span>
          <span class="back-sparkles" aria-hidden="true">✦ ✦ ✦</span>
        </span>
        <span class="back-center">
          <span class="back-emblem" aria-hidden="true">${BACK_EMBLEM}</span>
          <span class="back-title">Jingle<br><em>Sips</em></span>
          <span class="back-sub">A very merry drinking game</span>
        </span>
        <span class="back-action"><span class="tap-dot" aria-hidden="true"></span>Tap to draw</span>
      </span>
    </button>`;
  }

  function focusDraw() {
    window.requestAnimationFrame(() => {
      const drawButton = els.cardShell.querySelector("#draw-card");
      if (drawButton) drawButton.focus({ preventScroll: true });
    });
  }

  function targetPickerHTML(card) {
    const active = state.players[state.activeIndex];
    const isSwap = card.type === "twist";
    const targets = state.players
      .filter((player) => player.id !== active.id)
      .map((player) => `<button type="button" class="target-chip" data-target="${player.id}" aria-pressed="false">${avatarHTML(player, "avatar--sm")}<span>${esc(player.name)}</span></button>`)
      .join("");
    return `<div class="target-picker">
        <p class="picker-label" id="picker-label">${isSwap ? "Who swaps with you?" : "Who takes the sips?"}</p>
        <div class="target-list" role="group" aria-labelledby="picker-label">${targets}</div>
      </div>
      <button type="button" class="btn btn-card btn-dark" data-action="${isSwap ? "swap" : "give"}" disabled>Pick a player first${ARROW}</button>`;
  }

  function cardFrontHTML(card) {
    const meta = cardMeta(card);
    const doubled = state.doubleNext;
    let extra = "";
    let actions = "";

    const doubleNote = (text) => `<p class="double-note"><strong>×2</strong><span>${text}</span></p>`;

    if (card.type === "rule") {
      extra = `<div class="callout">
        <span class="callout-label">The rule</span>
        <p class="callout-text">${esc(card.rule)}</p>
      </div>`;
      actions = `<button type="button" class="btn btn-card btn-dark" data-action="rule">Lock in the house rule${ARROW}</button>`;
    } else if (card.type === "dare") {
      const penalty = effectiveValue(card, "penalty");
      if (doubled) extra = doubleNote("Double trouble: the shy penalty counts twice.");
      actions = `<button type="button" class="btn btn-card btn-dark" data-action="dare-done">${CHECK}I did it — no sips</button>
        <button type="button" class="btn btn-card btn-ghost" data-action="dare-sip">Too shy? Take ${penalty} ${plural(penalty)}</button>`;
    } else if (card.type === "give") {
      if (doubled) extra = doubleNote("Double trouble: these sips count twice.");
      actions = targetPickerHTML(card);
    } else if (card.type === "quiz") {
      const base = QUIZ_SIPS;
      const amount = doubled ? base * 2 : base;
      extra = `<p class="quiz-stakes"><strong>Right answer:</strong> everyone else takes ${base} ${plural(base)}.<br> <strong>Wrong answer:</strong> you take ${base} ${plural(base)}.</p>${doubled ? doubleNote("Double trouble: the quiz sips count twice.") : ""}`;
      actions = `<details class="quiz-reveal">
          <summary class="btn btn-card btn-dark">Reveal the answer${ARROW}</summary>
          <div class="callout"><span class="callout-label">Answer</span><p class="callout-text">${esc(card.answer)}</p></div>
          <button type="button" class="btn btn-card btn-dark" data-action="quiz-right">${CHECK}Got it — others take ${amount} ${plural(amount)}</button>
          <button type="button" class="btn btn-card btn-ghost" data-action="quiz-wrong">Missed it — take ${amount} ${plural(amount)}</button>
        </details>`;
    } else if (card.type === "twist") {
      if (card.action === "swap") {
        actions = targetPickerHTML(card);
      } else if (card.action === "skip") {
        actions = `<button type="button" class="btn btn-card btn-dark" data-action="skip">Skip the next player${ARROW}</button>`;
      } else if (card.action === "reverse") {
        actions = `<button type="button" class="btn btn-card btn-dark" data-action="reverse">Reverse the turn order${ARROW}</button>`;
      } else {
        actions = `<button type="button" class="btn btn-card btn-dark" data-action="double">Double the next sips${ARROW}</button>`;
      }
    } else if (card.type === "group") {
      const amount = effectiveValue(card, "amount");
      if (doubled) extra = doubleNote("Double trouble: these sips count twice.");
      actions = `<button type="button" class="btn btn-card btn-dark" data-action="group">Cheers — everyone takes ${amount} ${plural(amount)}${ARROW}</button>`;
    } else {
      const amount = effectiveValue(card, "amount");
      if (doubled) extra = doubleNote("Double trouble: these sips count twice.");
      actions = `<button type="button" class="btn btn-card btn-dark" data-action="sip">Done — take ${amount} ${plural(amount)}${ARROW}</button>`;
    }

    return `<article class="card card--front" data-type="${card.type}"${card.action ? ` data-twist="${card.action}"` : ""}${card.quiz ? ` data-quiz="${card.quiz}"` : ""} tabindex="-1" aria-label="Game card">
      <div class="card-inner">
        <header class="card-top">
          <span class="type-pill">${meta.icon}${meta.label}</span>
          <span class="card-no">No. ${String(card.no).padStart(2, "0")}</span>
        </header>
        <div class="card-art" aria-hidden="true">${cardArt(card)}</div>
        <div class="card-body">
          <h3 class="card-title">${esc(card.title)}</h3>
          <p class="card-text">${esc(card.text)}</p>
          ${extra}
        </div>
        <footer class="card-actions">${actions}</footer>
      </div>
    </article>`;
  }

  function drawCard() {
    if (state.busy || state.card) return;
    const card = state.deck[state.turnIndex];
    if (!card) return;
    state.card = card;
    state.selectedTarget = null;

    const meta = cardMeta(card);
    els.cardShell.innerHTML = cardFrontHTML(card);
    playChime("draw");
    const titleText = /[.!?]$/.test(card.title) ? card.title : `${card.title}.`;
    announce(`${meta.label}: ${titleText} ${card.text}${card.type === "rule" ? ` ${card.rule}` : ""}${card.type === "quiz" ? " Reveal the answer when the group is ready." : ""}`);

    window.requestAnimationFrame(() => {
      const needsPicker = card.type === "give" || (card.type === "twist" && card.action === "swap");
      const target = needsPicker
        ? els.cardShell.querySelector(".target-chip")
        : card.type === "quiz"
          ? els.cardShell.querySelector(".quiz-reveal summary")
          : els.cardShell.querySelector("[data-action]");
      if (target) target.focus({ preventScroll: true });
    });
  }

  function selectTarget(button) {
    if (!state.card) return;
    const isGive = state.card.type === "give";
    const isSwap = state.card.type === "twist" && state.card.action === "swap";
    if (!isGive && !isSwap) return;

    const playerId = Number(button.dataset.target);
    const player = state.players.find((item) => item.id === playerId);
    if (!player) return;
    state.selectedTarget = playerId;

    els.cardShell.querySelectorAll(".target-chip").forEach((chip) => {
      const selected = chip === button;
      chip.classList.toggle("is-selected", selected);
      chip.setAttribute("aria-pressed", String(selected));
    });

    const cta = els.cardShell.querySelector(isGive ? '[data-action="give"]' : '[data-action="swap"]');
    if (cta) {
      cta.disabled = false;
      if (isGive) {
        const amount = effectiveValue(state.card, "amount");
        cta.innerHTML = `Give ${amount} ${plural(amount)} to ${esc(player.name)}${ARROW}`;
      } else {
        cta.innerHTML = `Swap sips with ${esc(player.name)}${ARROW}`;
      }
    }
    playChime("tick");
  }

  function handleRevealToggle(event) {
    const reveal = event.target;
    if (!(reveal instanceof HTMLDetailsElement) || !reveal.classList.contains("quiz-reveal") || !reveal.open) return;
    const first = reveal.querySelector('[data-action="quiz-right"]');
    if (!first) return;
    first.focus({ preventScroll: true });
    first.scrollIntoView({ block: "nearest", behavior: prefersReduced() ? "auto" : "smooth" });
  }

  function handleTableClick(event) {
    const drawButton = event.target.closest("#draw-card");
    if (drawButton) {
      drawCard();
      return;
    }

    const targetButton = event.target.closest(".target-chip");
    if (targetButton) {
      if (state.busy || !state.card) return;
      selectTarget(targetButton);
      return;
    }

    const actionButton = event.target.closest("[data-action]");
    if (!actionButton || actionButton.disabled) return;
    if (state.busy || !state.card) return;
    resolveAction(actionButton.dataset.action);
  }

  function resolveAction(action) {
    if (state.busy || !state.card) return;
    const card = state.card;
    const active = state.players[state.activeIndex];
    const wasDoubled = state.doubleNext;
    const factor = wasDoubled ? 2 : 1;
    let hitIds = [];
    let toastMessage = "";
    let chime = "sip";
    let extraAnnouncement = "";

    if (action === "sip") {
      const amount = card.amount * factor;
      active.score += amount;
      hitIds = [active.id];
      toastMessage = `${active.name} takes ${amount} ${plural(amount)}.`;
      if (wasDoubled) {
        state.doubleNext = false;
        chime = "double";
        toastMessage += " Double trouble!";
      }
    } else if (action === "give") {
      const target = state.players.find((player) => player.id === state.selectedTarget);
      if (!target) return;
      const amount = card.amount * factor;
      target.score += amount;
      hitIds = [target.id];
      toastMessage = `${target.name} takes ${amount} ${plural(amount)}.`;
      if (wasDoubled) {
        state.doubleNext = false;
        chime = "double";
        toastMessage += " Double trouble!";
      }
    } else if (action === "group") {
      const amount = card.amount * factor;
      state.players.forEach((player) => {
        player.score += amount;
        hitIds.push(player.id);
      });
      toastMessage = `Everyone takes ${amount} ${plural(amount)}. Cheers!`;
      chime = "cheers";
      if (wasDoubled) {
        state.doubleNext = false;
        chime = "double";
        toastMessage += " Double trouble!";
      }
    } else if (action === "rule") {
      state.activeRule = card.rule;
      toastMessage = "New house rule is in play.";
      chime = "rule";
      extraAnnouncement = ` ${card.rule}`;
    } else if (action === "dare-done") {
      toastMessage = `${active.name} did the dare. No sips!`;
      chime = "win";
    } else if (action === "dare-sip") {
      const amount = card.penalty * factor;
      active.score += amount;
      hitIds = [active.id];
      toastMessage = `${active.name} takes ${amount} ${plural(amount)}.`;
      if (wasDoubled) {
        state.doubleNext = false;
        chime = "double";
        toastMessage += " Double trouble!";
      }
    } else if (action === "quiz-right" || action === "quiz-wrong") {
      if (card.type !== "quiz") return;
      const amount = QUIZ_SIPS * factor;
      if (action === "quiz-right") {
        state.players.forEach((player) => {
          if (player.id !== active.id) {
            player.score += amount;
            hitIds.push(player.id);
          }
        });
        toastMessage = `Right answer! Everyone else takes ${amount} ${plural(amount)}.`;
        chime = "win";
      } else {
        active.score += amount;
        hitIds = [active.id];
        toastMessage = `${active.name} missed it and takes ${amount} ${plural(amount)}.`;
        chime = "sip";
      }
      if (wasDoubled) {
        state.doubleNext = false;
        chime = "double";
        toastMessage += " Double trouble!";
      }
    } else if (action === "swap") {
      const target = state.players.find((player) => player.id === state.selectedTarget);
      if (!target) return;
      const activeBefore = active.score;
      const targetBefore = target.score;
      active.score = targetBefore;
      target.score = activeBefore;
      hitIds = [active.id, target.id];
      if (activeBefore === targetBefore) {
        toastMessage = `Nothing to swap — ${active.name} and ${target.name} are tied.`;
        chime = "rule";
      } else {
        toastMessage = `${active.name} and ${target.name} swapped sips!`;
        chime = "swap";
      }
    } else if (action === "skip") {
      const skipped = state.players[nextPlayerIndex(state.activeIndex)];
      state.skipNext = true;
      toastMessage = `${skipped.name} loses their next turn.`;
      chime = "skip";
    } else if (action === "reverse") {
      state.direction *= -1;
      toastMessage = state.direction === -1 ? "Turn order reversed! The sleigh goes the other way." : "Turn order is back to normal.";
      chime = "reverse";
    } else if (action === "double") {
      state.doubleNext = true;
      toastMessage = wasDoubled ? "Double trouble is still on. The next sips count double!" : "Double trouble! The next sips count double.";
      chime = "double";
    } else {
      return;
    }

    state.busy = true;
    els.cardShell.querySelectorAll("button").forEach((button) => {
      button.disabled = true;
    });
    const cardElement = els.cardShell.querySelector(".card--front");
    if (cardElement) cardElement.classList.add("is-leaving");

    renderScoreboard(hitIds);
    showToast(toastMessage);
    playChime(chime);
    announce(`${toastMessage}${extraAnnouncement}`);

    window.setTimeout(finishTurn, prefersReduced() ? 120 : 330);
  }

  function finishTurn() {
    const isLastTurn = state.turnIndex + 1 >= state.totalTurns;
    if (isLastTurn) {
      state.turnIndex = state.totalTurns;
      state.card = null;
      state.busy = false;
      showResults();
      return;
    }

    state.turnIndex += 1;
    let nextIndex = nextPlayerIndex(state.activeIndex);
    let skippedName = "";
    if (state.skipNext) {
      skippedName = state.players[nextIndex].name;
      state.skipNext = false;
      nextIndex = nextPlayerIndex(nextIndex);
    }
    state.activeIndex = nextIndex;
    state.card = null;
    state.selectedTarget = null;
    state.busy = false;

    renderTurnHeader();
    renderScoreboard();
    renderCardBack();
    focusDraw();
    const next = state.players[state.activeIndex];
    announce(`${skippedName ? `${skippedName} is skipped. ` : ""}${next.name}, you're up. Tap the deck to draw.`);
  }

  /* =========================================================
     Results screen
     ========================================================= */

  function renderResults() {
    const sorted = state.players.slice().sort((a, b) => a.score - b.score || a.id - b.id);
    const scores = sorted.map((player) => player.score);
    const minScore = Math.min(...scores);
    const maxScore = Math.max(...scores);
    const allTie = minScore === maxScore;
    const nice = sorted.filter((player) => player.score === minScore);
    const naughty = sorted.filter((player) => player.score === maxScore);

    els.resultsTitle.textContent = allTie ? "A tie most merry." : "The lists are in.";
    els.resultsSub.textContent = allTie
      ? `${state.totalTurns} turns, plenty of cheer, and a photo finish.`
      : `${state.totalTurns} turns, plenty of cheer, and one very clear Nice List.`;

    if (allTie) {
      els.resultLists.classList.add("is-tie");
      els.resultLists.innerHTML = `<div class="result-tie">
        <span class="spot-icon" aria-hidden="true">${NICE_ICON}</span>
        <p class="spot-label">A perfect tie</p>
        <h3 class="spot-names">Everyone&rsquo;s nice!</h3>
        <p class="spot-meta">All ${state.players.length} players finished with ${minScore} ${plural(minScore)}.</p>
      </div>`;
    } else {
      els.resultLists.classList.remove("is-tie");
      els.resultLists.innerHTML = `<div class="result-spot result-spot--nice">
          <span class="spot-icon" aria-hidden="true">${NICE_ICON}</span>
          <p class="spot-label">Nice List</p>
          <h3 class="spot-names">${esc(formatNames(nice.map((player) => player.name)))}</h3>
          <p class="spot-meta">Fewest sips · ${minScore} ${plural(minScore)}</p>
        </div>
        <div class="result-spot result-spot--naughty">
          <span class="spot-icon" aria-hidden="true">${NAUGHTY_ICON}</span>
          <p class="spot-label">Naughty List</p>
          <h3 class="spot-names">${esc(formatNames(naughty.map((player) => player.name)))}</h3>
          <p class="spot-meta">Most sips · ${maxScore} ${plural(maxScore)}</p>
        </div>`;
    }

    const distinctScores = Array.from(new Set(scores)).sort((a, b) => a - b);
    els.standingsList.innerHTML = sorted
      .map((player) => {
        const rank = distinctScores.indexOf(player.score) + 1;
        const niceClass = !allTie && player.score === minScore ? " is-nice" : "";
        const naughtyClass = !allTie && player.score === maxScore ? " is-naughty" : "";
        return `<li class="standing-row${niceClass}${naughtyClass}">
          <span class="standing-rank">${rank}</span>
          ${avatarHTML(player)}
          <span class="standing-name">${esc(player.name)}</span>
          <span class="standing-sips"><strong>${player.score}</strong><small>${plural(player.score)}</small></span>
        </li>`;
      })
      .join("");
  }

  function resultsAnnouncement() {
    const scores = state.players.map((player) => player.score);
    const minScore = Math.min(...scores);
    const maxScore = Math.max(...scores);
    if (minScore === maxScore) {
      return `Game over. Everyone finished with ${minScore} ${plural(minScore)}.`;
    }
    const nice = state.players.filter((player) => player.score === minScore).map((player) => player.name);
    const naughty = state.players.filter((player) => player.score === maxScore).map((player) => player.name);
    return `Game over. Nice List: ${formatNames(nice)} with ${minScore} ${plural(minScore)}. Naughty List: ${formatNames(naughty)} with ${maxScore} ${plural(maxScore)}.`;
  }

  function showResults() {
    window.clearTimeout(toastTimer);
    els.toast.classList.remove("is-showing");
    renderResults();
    showView("results");
    playChime("end");
    launchConfetti();
    announce(resultsAnnouncement());
    window.requestAnimationFrame(() => {
      els.resultsTitle.focus({ preventScroll: true });
    });
  }

  function handlePlayAgain() {
    startGame(state.players.map((player) => player.name), state.totalTurns);
  }

  function handleEditPlayers() {
    draft = state.players.map((player) => ({ name: player.name }));
    clearSetupError();
    renderDraftPlayers();
    const previousRound = els.setupForm.querySelector(`input[name="rounds"][value="${state.totalTurns}"]`);
    if (previousRound) previousRound.checked = true;
    clearConfetti();
    showView("setup");
    window.requestAnimationFrame(() => {
      els.setupTitle.focus({ preventScroll: true });
    });
  }

  /* =========================================================
     Boot
     ========================================================= */

  function bindEvents() {
    els.setupForm.addEventListener("submit", handleSetupSubmit);
    els.addPlayer.addEventListener("click", handleAddPlayer);
    els.playerInputs.addEventListener("input", handlePlayerInput);
    els.playerInputs.addEventListener("click", handlePlayerClick);
    els.cardShell.addEventListener("click", handleTableClick);
    els.cardShell.addEventListener("toggle", handleRevealToggle, true);
    els.soundToggle.addEventListener("click", handleSoundToggle);
    els.playAgain.addEventListener("click", handlePlayAgain);
    els.editPlayers.addEventListener("click", handleEditPlayers);
  }

  function init() {
    readSoundPreference();
    updateSoundButton();
    createSnow();
    els.cardCount.textContent = String(CARDS.length);
    renderDraftPlayers();
    bindEvents();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
