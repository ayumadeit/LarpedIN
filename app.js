const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"]/g, c => ({
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;"
}[c]));

const COL = ["#2f4bff", "#e0457b", "#0a9b6e", "#d9822b", "#7a4fd6", "#1a8fc9", "#c0392b", "#4a5568"];
const ini = n => n.split(" ").map(w => w[0]).slice(0, 2).join("");
const av = (n, z = 40) => `<div class="av" style="width:${z}px;height:${z}px;font-size:${z * .38}px;background:${COL[(n.length * 7 + n.charCodeAt(0)) % 8]}">${ini(n)}</div>`;

const ME = {
  name: "Ayush Anand",
  head: "Aspiring Thought Leader | Building in Public | CEO of Unnecessary Lessons",
  loc: "Shimla, India"
};

let posts = [
  ["Rahul Sharma", "Founder | Building the Future | 0 to 1 Enthusiast", "2nd", "2h", `Today, I am excited to announce that I successfully woke up at 5 AM.\n\nNo investors.\nNo funding.\nNo co-founders.\n\nJust me, my alarm clock, and an unreasonable commitment to execution.\n\nPeople often ask me what it takes to build a startup.\n\nIt starts with building yourself.\n\nHere’s what I learned:\n\n1. Discipline beats motivation.\n2. Sleep is temporary. Vision is permanent.\n3. Your alarm clock is your first investor.\n\nStay hungry. Stay foolish.`, ["Entrepreneurship", "Mindset", "Leadership"], 4213],
  ["Priya Verma", "HR | People & Culture | Strategic Alignment", "1st", "3h", `Thrilled to share that I successfully aligned my lunch break with organizational priorities today.\n\nA small but meaningful milestone in my journey toward operational excellence.\n\nRemember: it’s not about what you eat.\n\nIt’s about stakeholder alignment.`, ["PeopleAndCulture", "Synergy"], 812],
  ["Arjun Mehta", "AI Engineer | Building the Future with Agents", "2nd", "5h", `I asked ChatGPT to write this post.\n\nIt took 4 seconds.\n\nI spent 3 hours optimizing the prompt.\n\nWe are not replacing humans.\n\nWe are replacing the excuse of not shipping.`, ["AI", "Agents", "BuildInPublic"], 2650],
  ["Ananya Gupta", "Product Manager | Building at Scale", "3rd", "6h", `I never imagined that something as simple as completing my assignment would teach me so much about resilience.\n\nAfter multiple iterations, unexpected blockers, and countless cups of coffee...\n\nI am proud to announce:\n\nAssignment.pdf is finally submitted.\n\nGrateful for the journey.`, ["Gratitude", "Resilience", "Growth"], 1904],
  ["Vikram Rao", "Managing Partner @ Nexus Ventures | Pattern Matcher", "2nd", "8h", `I met a founder today.\n\nHe had no product.\nNo revenue.\nNo users.\n\nBut he made eye contact for 11 seconds.\n\nI wired him $2M.\n\nConviction is a muscle.`, ["VC", "Founders", "Conviction"], 3320],
  ["Sneha Iyer", "Open to Work | Ex-Everything | Passionate Passionate Person", "1st", "9h", `Day 214 of being #OpenToWork.\n\nI have been rejected by 312 companies.\n\nEach rejection taught me something.\n\nMostly that 312 companies read my résumé and chose growth in other directions.\n\nIf you know a team that values resilience, spreadsheets, and a very long LinkedIn banner, my DMs are open.\n\nRepost to help. 🙏`, ["OpenToWork", "Hiring"], 1522],
  ["Karan Malhotra", "Motivational Speaker | 10x Mindset Coach | Author of 1 PDF", "2nd", "11h", `A farmer wakes up at 4 AM.\n\nHe doesn’t check his phone.\nHe doesn’t ask “what’s in it for me?”\n\nHe plants a seed.\n\nI had a smoothie today.\n\nThe parallels are obvious.\n\nAgree?`, ["Motivation", "Growth", "Agree"], 5871],
  ["Deepak Nair", "Senior Associate Consultant | Slide Deck Architect", "3rd", "14h", `Just completed a 47-slide deck about making a 3-slide deck.\n\nKey learnings:\n\n→ Circle back\n→ Take it offline\n→ Let’s double-click on that\n\nNobody read it. Everyone aligned.\n\nThat is the power of a good appendix.`, ["Consulting", "Strategy", "Synergy"], 947],
  ["Meera Kapoor", "Intern @ Big Company | Learning Machine", "2nd", "1d", `Today my manager said “good morning.”\n\nI did not take it lightly.\n\nIn that single moment, I understood what servant leadership truly means.\n\nHe has no idea I wrote 600 words about it.\n\nThank you for the opportunity.`, ["Internship", "Humbled", "Leadership"], 688],
  ["Rohit Bansal", "Serial Founder | Ex-Crypto | Now AI | Next: Whatever’s Trending", "1st", "2d", `I lost everything in 2022.\n\nBy “everything” I mean a JPEG of a monkey.\n\nBut I rebuilt.\n\nToday, I run a stealth AI company.\n\nWe are pre-product, pre-revenue, and pre-explaining what we do.\n\nBut the vision? Post-everything.`, ["Startup", "AI", "Pivot"], 2103]
].map((p, i) => ({
  id: i,
  name: p[0],
  head: p[1],
  deg: p[2],
  time: p[3],
  text: p[4],
  tags: p[5],
  likes: p[6],
  reposts: Math.round(p[6] / 23),
  comments: [{ n: "Neha S.", t: "This resonates deeply." }]
}));

const PEOPLE = [
  ["Ishaan Kulkarni", "Chief Hustle Evangelist"],
  ["Tara Bose", "Growth Hacker (Self-Declared)"],
  ["Manav Jain", "Synergy Associate II"],
  ["Aditi Rao", "Founder of a Newsletter About Newsletters"],
  ["Sameer Khan", "Thought Leader in Residence"],
  ["Pooja Menon", "Head of Vibes & Alignment"]
];

let nid = 100;
let S = {
  page: "home",
  q: "",
  menu: "",
  pm: null,
  liked: {},
  open: {},
  conn: {},
  saved: {},
  hidden: {},
  mod: false,
  m: { txt: "", pers: "LinkedIn Bro", lvl: 3, out: null, n: 0, load: false, buzz: 0, short: 0 },
  toast: "",
  reqs: PEOPLE.slice(0, 2).map(p => p[0]),
  notifs: 4
};

try {
  const l = JSON.parse(localStorage.getItem("larped_posts") || "null");
  if (l) posts = l.concat(posts.filter(p => !l.some(x => x.id == p.id)));
} catch (e) {}

/* ---- mock transformation engine (swap with real AI API later) ---- */
const hash = s => {
  let h = 7;
  for (const c of s) h = (h * 31 + c.charCodeAt(0)) | 0;
  return Math.abs(h);
};
const pick = (a, h, o = 0) => a[(h + o) % a.length];

const BZ = [
  "synergy",
  "ecosystem",
  "north star",
  "scalable impact",
  "mindset shift",
  "thought leadership",
  "value unlock",
  "alignment",
  "bandwidth",
  "game-changing"
];

const PERS = {
  "LinkedIn Bro": {
    o: [
      "I’m humbled to announce something personal.",
      "I almost didn’t post this. But my network needs to hear it.",
      "Nobody talks about this. So I will."
    ],
    l: [
      "Show up when nobody is watching.",
      "Your network is your net worth.",
      "Comfort is the enemy of growth."
    ],
    c: [
      "Agree? ♻️ Repost to inspire your network.",
      "Follow me for more lessons nobody asked for."
    ],
    t: ["Leadership", "Growth", "Humbled"]
  },
  "Startup Founder": {
    o: [
      "No funding. No team. No safety net.",
      "We’re building in stealth. Here’s a stealthy lesson.",
      "0 → 1 is a lifestyle."
    ],
    l: [
      "Execution eats strategy for breakfast.",
      "Ship before you’re ready.",
      "Your runway is your resolve."
    ],
    c: [
      "Day 1 of a 10,000 day journey.",
      "DM me if you’re building too."
    ],
    t: ["Startup", "Founders", "BuildInPublic"]
  },
  "Corporate NPC": {
    o: [
      "Thrilled to share a meaningful milestone.",
      "Excited to leverage this opportunity for cross-functional alignment.",
      "Happy to circle back on a key learning."
    ],
    l: [
      "Stakeholder alignment is non-negotiable.",
      "Bandwidth is a shared resource.",
      "Let’s take this offline."
    ],
    c: [
      "Grateful to my team for the synergy.",
      "Looking forward to the next quarter."
    ],
    t: ["Synergy", "Alignment", "Teamwork"]
  },
  "Tech Bro": {
    o: [
      "I automated this with 6 AI agents in 4 minutes.",
      "Prompt engineering is the new literacy.",
      "Unpopular opinion: ship it in a weekend."
    ],
    l: [
      "Agents > meetings.",
      "The best code is a prompt.",
      "Vibes are the new spec."
    ],
    c: [
      "We are not replacing humans. We are replacing excuses.",
      "Link in comments. There is no link."
    ],
    t: ["AI", "Agents", "Shipping"]
  },
  "Humble Brag": {
    o: [
      "I never imagined this would happen to me.",
      "This is a little embarrassing to share.",
      "I’m truly not sure why this keeps happening."
    ],
    l: [
      "Gratitude is a superpower.",
      "Sometimes the universe just notices.",
      "Stay humble, stay quietly exceptional."
    ],
    c: [
      "Grateful for the journey.",
      "Humbled. Honestly. Humbled."
    ],
    t: ["Gratitude", "Humbled", "Blessed"]
  },
  "Motivational Guru": {
    o: [
      "A lion doesn’t concern itself with the opinions of sheep.",
      "The eagle does not ask permission to fly.",
      "Every sunrise is an invoice from your future self."
    ],
    l: [
      "Pain is just weakness leaving the calendar.",
      "Be the river, not the puddle.",
      "Discipline is a love language."
    ],
    c: [
      "Agree? Type “YES” below.",
      "Read this again tomorrow."
    ],
    t: ["Motivation", "Mindset", "Hustle"]
  },
  "VC Brain": {
    o: [
      "Pattern recognition says this is a $10B market.",
      "We’re backing this at pre-seed vibes.",
      "I see this as a category-defining moment."
    ],
    l: [
      "TAM is a state of mind.",
      "Founder-market fit is felt, not measured.",
      "Moats are built at 5 AM."
    ],
    c: [
      "Pitch me. I read everything. (I don’t.)",
      "Conviction over consensus."
    ],
    t: ["VC", "Venture", "Founders"]
  },
  "Open to Work": {
    o: [
      "I’m officially, humbly, open to new opportunities.",
      "After 212 applications, my resilience has never been stronger.",
      "Day 1 of the rest of my LinkedIn headline."
    ],
    l: [
      "Rejection is redirection with extra steps.",
      "Skills include: coping.",
      "Open to remote, hybrid, and miracles."
    ],
    c: [
      "Please like, comment and repost. It helps the algorithm.",
      "My DMs are open."
    ],
    t: ["OpenToWork", "Hiring", "Resilience"]
  }
};

const LV = [
  "Mildly professional",
  "Corporate enthusiast",
  "Certified LinkedIn influencer",
  "Founder mode activated",
  "Maximum delusion"
];

function larp(inp, pers, lvl, { buzz = 0, short = 0, seed = 0 } = {}) {
  const P = PERS[pers];
  const h = hash(inp + pers) + seed;
  const s = inp.trim().replace(/[.!]+$/, "");
  const w = s.split(/\s+/).length;
  let t = [pick(P.o, h), "", `Today, ${s.charAt(0).toLowerCase() + s.slice(1)}.`];
  if (lvl >= 2) t.push("", "A small moment. A significant lesson.");
  if (lvl >= 3 && !short) {
    t.push("", "Here’s what I learned:", "");
    for (let i = 0; i < Math.min(lvl, 5) - 1; i++) {
      t.push(`${i + 1}. ${pick(P.l, h, i * 2 + 1)}`);
    }
  }
  if (lvl >= 4 && !short) {
    t.push("", "No investors.", "No shortcuts.", "Just " + w + " words and an unreasonable commitment to execution.");
  }
  if (lvl >= 5) t.push("", "This changed my life. It might change yours.");
  if (buzz) t.push("", "Key themes: " + [0, 1, 2].map(i => pick(BZ, h, i * 3 + buzz)).join(", ") + ".");
  t.push("", pick(P.c, h));
  let out = t.join("\n");
  if (short) out = out.split("\n\n").slice(0, 3).join("\n\n") + "\n\n" + pick(P.c, h);
  return { text: out, tags: P.t };
}

/* ---- helpers ---- */
const toast = m => {
  S.toast = m;
  R();
  setTimeout(() => {
    S.toast = "";
    R();
  }, 1800);
};

const copy = t => {
  try {
    navigator.clipboard.writeText(t).then(
      () => toast("Copied to clipboard"),
      () => toast("Copy blocked by browser")
    );
  } catch (e) {
    toast("Copy blocked by browser");
  }
};

const save = () => {
  try {
    localStorage.setItem("larped_posts", JSON.stringify(posts.filter(p => p.mine)));
  } catch (e) {}
};

/* ---- components ---- */
const NAV = [
  ["home", "⌂", "Home"],
  ["network", "👥", "My Network"],
  ["compose", "＋", "Create"],
  ["notifs", "🔔", "Alerts"],
  ["jobs", "💼", "Jobs"]
];

const Navbar = () => `<nav class="top"><div class="logo" data-a="go" data-v="home"><span class="hide-m">Larped</span><i>in</i></div>
<input class="search" id="q" placeholder="Search for opportunities to humblebrag..." value="${esc(S.q)}">
<div class="nav">${NAV.map(n => `<button class="nb ${S.page == n[0] ? "on" : ""}" data-a="${n[0] == "compose" ? "compose" : "go"}" data-v="${n[0]}"><b>${n[1]}</b>${n[2]}${n[0] == "notifs" && S.notifs ? `<span class="dot">${S.notifs}</span>` : ""}</button>`).join("")}</div>
<div class="row" style="position:relative"><button data-a="menu" data-v="notif" class="nb" style="padding:4px 8px" title="Notifications"><b>🔔</b>${S.notifs ? `<span class="dot">${S.notifs}</span>` : ""}</button>
<button data-a="menu" data-v="prof" style="padding:2px">${av(ME.name, 34)}</button><span class="pro">Go Pro (Delusion+)</span>
${S.menu == "notif" ? `<div class="card dd">${NOTIFS.slice(0, 4).map(n => `<div>${n}</div>`).join("")}<button data-a="go" data-v="notifs" style="color:var(--ac);font-weight:600">See all</button></div>` : ""}
${S.menu == "prof" ? `<div class="card dd"><div class="row">${av(ME.name, 44)}<div><b>${ME.name}</b><div class="mut">${ME.loc}</div></div></div><button data-a="toast" data-v="Profile editing is a premium Delusion+ feature">View profile</button><button data-a="toast" data-v="Settings saved (they weren’t changed)">Settings</button><button data-a="toast" data-v="You can never truly sign out of LarpedIN">Sign out</button></div>` : ""}</div></nav>`;

const NOTIFS = [
  "Rahul Sharma and 14 others celebrated your productivity journey.",
  "Someone commented: This resonates deeply.",
  "Your post has inspired 3 aspiring thought leaders.",
  "Priya Verma viewed your profile and stayed aligned.",
  "Your 5 AM wake up is trending in Your Own Mind.",
  "Karan Malhotra endorsed you for Breathing.",
  "A recruiter you’ve never met congratulated you on your work anniversary."
];

const Profile = () => `<div class="card"><div style="height:56px;background:#a0b4b7;border-radius:8px 8px 0 0"></div><div class="pad" style="margin-top:-36px;text-align:center"><div style="display:inline-block;border:3px solid var(--card);border-radius:50%">${av(ME.name, 64)}</div><div class="nm">${ME.name}</div><div class="mut">${ME.head}</div><div class="mut" style="margin-top:4px">📍 ${ME.loc}</div></div>
<div class="pad mut" style="border-top:1px solid var(--bd)"><div class="row sp"><span>Profile views</span><b style="color:var(--ac)">1,284</b></div><div class="row sp"><span>Post impressions</span><b style="color:var(--ac)">48,902</b></div><div class="row sp"><span>Saved posts</span><b style="color:var(--ac)">${Object.keys(S.saved).length}</b></div></div></div>
<div class="card pad"><h4>Recent</h4>${["Entrepreneurship", "Mindset", "Synergy", "OpenToWork"].map(t => `<div><a class="tag" href="#" data-a="search" data-v="${t}">#${t}</a></div>`).join("")}<h4 style="margin-top:12px">Communities</h4><div class="mut">Humblebrag Anonymous · Pivot To AI Club · 5AM Warriors</div></div>`;

const Trending = () => `<div class="card pad"><h4>Trending in LarpedIN</h4>${[
  "AI is replacing everyone except prompt engineers.",
  "Someone just announced a 3 AM productivity milestone.",
  "Startup founder raises $0 but announces strategic momentum.",
  "Another person turned drinking water into a leadership lesson.",
  "“Agree?” is trending."
].map((t, i) => `<div style="margin-bottom:8px"><b>${t}</b><div class="mut">#${i + 1} · ${(Math.floor(hash(t) % 90) + 10)}k readers</div></div>`).join("")}</div>`;

const Person = p => `<div class="row" style="margin-bottom:12px;flex-wrap:nowrap">${av(p[0], 44)}<div style="flex:1;min-width:0"><div class="nm">${p[0]}</div><div class="mut">${p[1]}</div><button class="btn" data-a="conn" data-v="${p[0]}" ${S.conn[p[0]] ? "disabled" : ""} style="margin-top:4px">${S.conn[p[0]] ? "Pending" : "+ Connect"}</button></div></div>`;
const People = n => PEOPLE.slice(2, 2 + n).map(p => Person(p)).join("");

const Right = () => Trending() + `<div class="card pad"><h4>People you may know</h4>${People(3)}</div><div class="card pad"><h4>LarpedIN News</h4>${[
  "Local founder discovers that sleeping is actually a productivity hack.",
  "Man announces coffee consumption as a strategic initiative.",
  "Startup raises Series A in LinkedIn impressions."
].map(t => `<div style="margin-bottom:8px">• ${t}</div>`).join("")}</div><div class="mut" style="text-align:center">LarpedIN © 2026 · Not affiliated with anything real</div>`;

const Composer = () => `<div class="card pad"><div class="comp">${av(ME.name, 48)}<button class="fake" data-a="compose">What’s your latest professional breakthrough?</button></div><div class="row sp" style="margin-top:10px"><div class="row"><button class="chip" data-a="toast" data-v="Media upload: coming in Delusion+">🖼 Media</button><button class="chip" data-a="toast" data-v="Events are just meetings with snacks">📅 Event</button><button class="chip" data-a="toast" data-v="Articles are just long posts with a headshot">📝 Write an article</button></div><button class="btn fill" data-a="compose">LARP YOUR POST</button></div></div>`;

const PostCard = p => {
  const L = S.liked[p.id];
  const o = S.open[p.id];
  return `<article class="card pad" style="position:relative"><div class="hd">${av(p.name, 48)}<div style="flex:1;min-width:0"><div class="nm">${esc(p.name)} <span class="mut">· ${p.deg}</span></div><div class="mut">${esc(p.head)}</div><div class="mut">${p.time} · 🌐</div></div><button data-a="pm" data-v="${p.id}" style="padding:0 8px;font-size:20px;height:30px">⋯</button>
${S.pm === p.id ? `<div class="card dd" style="top:44px;width:200px"><button data-a="save" data-v="${p.id}">${S.saved[p.id] ? "Unsave" : "Save"} post</button><button data-a="link" data-v="${p.id}">Copy link</button><button data-a="hide" data-v="${p.id}">Not interested</button>${p.mine ? `<button data-a="del" data-v="${p.id}" style="color:#d11">Delete</button>` : ""}</div>` : ""}</div>
<div class="txt">${esc(p.text)}</div><div>${p.tags.map(t => `<span class="tag">#${esc(t)}</span>`).join("")}</div>
<div class="stats" style="margin-top:10px"><span>👍 ❤️ ${(p.likes + (L ? 1 : 0)).toLocaleString()}</span><span><a href="#" data-a="cm" data-v="${p.id}" style="color:inherit">${p.comments.length} comments</a> · ${p.reposts} reposts</span></div>
<div class="acts"><button class="${L ? "on" : ""}" data-a="like" data-v="${p.id}">👍 ${L ? "Liked" : "Like"}</button><button data-a="cm" data-v="${p.id}">💬 Comment</button><button class="${p.rep ? "on" : ""}" data-a="rep" data-v="${p.id}">🔁 ${p.rep ? "Reposted" : "Repost"}</button><button data-a="link" data-v="${p.id}">➤ Send</button></div>
${o ? `<div>${p.comments.map(c => `<div class="cm">${av(c.n, 32)}<div><b>${esc(c.n)}</b><div>${esc(c.t)}</div></div></div>`).join("")}<div class="cmi">${av(ME.name, 32)}<input id="ci${p.id}" placeholder="Add a comment (e.g. “Agree!”)..." data-id="${p.id}"><button class="btn" data-a="addc" data-v="${p.id}">Post</button></div></div>` : ""}</article>`;
};

const Feed = () => {
  const q = S.q.toLowerCase();
  const l = posts.filter(p => !S.hidden[p.id] && (!q || (p.name + p.text + p.tags.join(" ") + p.head).toLowerCase().includes(q)));
  return Composer() + (l.length ? l.map(PostCard).join("") : `<div class="card empty">No posts match “${esc(S.q)}”.<br>Try “founder”, “AI” or “synergy”.<br><button class="btn" style="margin-top:10px" data-a="search" data-v="">Clear search</button></div>`);
};

const Network = () => `<div class="card pad"><h3>Invitations (${S.reqs.length})</h3>${S.reqs.length ? S.reqs.map(n => `<div class="row sp" style="margin-bottom:10px"><div class="row">${av(n, 44)}<div><b>${n}</b><div class="mut">wants to connect to expand their reach</div></div></div><div class="row"><button class="btn" data-a="ign" data-v="${n}">Ignore</button><button class="btn fill" data-a="acc" data-v="${n}">Accept</button></div></div>`).join("") : `<div class="empty">No pending invitations. Your network is at peace.</div>`}</div>
<div class="card pad"><h3>People you may know</h3><div class="grid2">${PEOPLE.map(Person).join("")}</div></div>
<div class="card pad"><h3>Your connections (${6 + Object.keys(S.acc || {}).length})</h3><div class="grid2">${["Rahul Sharma", "Priya Verma", "Arjun Mehta", "Ananya Gupta", "Sneha Iyer", "Rohit Bansal"].concat(Object.keys(S.acc || {})).map(n => `<div class="row">${av(n, 36)}<b>${n}</b></div>`).join("")}</div></div>`;

const Notifs = () => `<div class="card pad"><h3>Notifications</h3>${NOTIFS.map((n, i) => `<div class="row" style="padding:10px 0;border-top:1px solid var(--bd);flex-wrap:nowrap">${av(n, 40)}<div style="flex:1">${n}</div><span class="mut">${i + 1}h</span></div>`).join("")}</div>`;

const JOBS = [
  ["Chief Vibe Officer", "Vibeify Inc.", "Remote · Immaculate vibes", "$0 + equity in exposure"],
  ["Junior Prompt Engineer", "Prompt & Circumstance", "Hybrid · 12 yrs exp required", "Competitive (with a promise)"],
  ["Director of Strategic Napping", "Rest Capital", "On-site · Hammock", "$140k–$180k"],
  ["Founding Thought Leader", "Stealth Startup", "Remote · Anywhere you’re awake", "Series A in impressions"],
  ["Head of LinkedIn Engagement", "Agree? Labs", "Remote · 5 AM start", "Hustle bonus"]
];

const Jobs = () => `<div class="card pad"><h3>Jobs picked for you</h3>${JOBS.map((j, i) => `<div class="row sp" style="padding:12px 0;border-top:1px solid var(--bd)"><div class="row" style="flex-wrap:nowrap">${av(j[1], 48)}<div><b style="color:var(--ac)">${j[0]}</b><div>${j[1]}</div><div class="mut">${j[2]} · ${j[3]}</div></div></div><button class="btn fill" data-a="apply" data-v="${i}" ${S.applied && S.applied[i] ? "disabled" : ""}>${S.applied && S.applied[i] ? "Applied" : "Easy Apply"}</button></div>`).join("")}</div>`;

const Modal = () => {
  const m = S.m;
  return `<div class="mod" data-a="closeb"><div class="card"><div class="row sp"><h3 style="font-size:20px;margin:0">Create a LarpedIN Post</h3><button data-a="close" style="font-size:22px;padding:2px 10px">✕</button></div>
<div class="row" style="margin:12px 0">${av(ME.name, 40)}<b>${ME.name}</b></div><div class="mut" style="margin-bottom:4px">Tell us what actually happened...</div><textarea id="mt" placeholder="I missed the bus today.">${esc(m.txt)}</textarea>
<div class="mut" style="margin:12px 0 6px;font-weight:600">Choose your personality</div><div class="row">${Object.keys(PERS).map(k => `<button class="chip ${m.pers == k ? "on" : ""}" data-a="pers" data-v="${k}">${k}</button>`).join("")}</div>
<div class="mut" style="margin:12px 0 6px;font-weight:600">Cringe intensity: <span id="lv">${m.lvl} — ${LV[m.lvl - 1]}</span></div><input type="range" id="sl" min="1" max="5" value="${m.lvl}" style="width:100%;accent-color:var(--ac)">
<button class="btn fill" style="width:100%;margin-top:14px;padding:11px" data-a="go2">Transform into thought leadership →</button>
${m.load ? `<div class="prev row"><span class="spin"></span> Synthesizing synergy...</div>` : m.out ? `<div class="prev"><div class="mut" style="margin-bottom:6px">Preview · ${m.pers} · Level ${m.lvl}</div><div class="txt" style="margin-top:0">${esc(m.out.text)}</div>${m.out.tags.map(t => `<span class="tag">#${t}</span>`).join("")}
<div class="row" style="margin-top:12px"><button class="chip" data-a="mcopy">📋 Copy post</button><button class="chip" data-a="regen">🔄 Regenerate</button><button class="chip" data-a="more">🔥 Make it more cringe</button><button class="chip" data-a="buzz">💬 Add more buzzwords</button><button class="chip" data-a="short">✂ Make it shorter</button></div><button class="btn fill" style="width:100%;margin-top:12px;padding:10px" data-a="postit">Post to feed</button></div>` : ""}</div></div>`;
};

const Bottom = () => `<div class="bot">${NAV.map(n => `<button class="nb ${S.page == n[0] ? "on" : ""}" data-a="${n[0] == "compose" ? "compose" : "go"}" data-v="${n[0]}"><b>${n[1]}</b>${n[2]}</button>`).join("")}</div>`;

function R() {
  const a = document.activeElement;
  const id = a && a.id;
  const pos = a && a.selectionStart;
  const main = { home: Feed, network: Network, notifs: Notifs, jobs: Jobs }[S.page]();
  $("#app").innerHTML = Navbar() + `<div class="wrap"><div class="col left">${Profile()}</div><div class="col">${main}</div><div class="col right">${S.page == "home" ? Right() : Trending()}</div></div>` + Bottom() + (S.mod ? Modal() : "") + (S.toast ? `<div class="toast">${S.toast}</div>` : "");
  if (id && $("#" + id)) {
    const e = $("#" + id);
    e.focus();
    try {
      e.setSelectionRange(pos, pos);
    } catch (x) {}
  }
}

const gen = (o = {}) => {
  const m = S.m;
  if (!m.txt.trim()) {
    toast("Tell us what actually happened first");
    return;
  }
  m.load = true;
  R();
  setTimeout(() => {
    m.load = false;
    m.out = larp(m.txt, m.pers, m.lvl, { buzz: m.buzz, short: m.short, seed: m.n });
    R();
  }, o.fast ? 250 : 650);
};

document.addEventListener("click", e => {
  const t = e.target.closest("[data-a]");
  if (!t) {
    if (S.menu || S.pm) {
      S.menu = "";
      S.pm = null;
      R();
    }
    return;
  }
  const a = t.dataset.a;
  const v = t.dataset.v;
  const p = posts.find(x => x.id == v);
  const m = S.m;
  if (a == "closeb") {
    if (e.target !== t) return;
    S.mod = false;
  } else if (a == "close") S.mod = false;
  else if (a == "go") {
    e.preventDefault();
    S.page = v == "notifs" ? "notifs" : v;
    if (v == "notifs") S.notifs = 0;
    S.menu = "";
    scrollTo(0, 0);
  } else if (a == "menu") {
    S.menu = S.menu == v ? "" : v;
    if (v == "notif") S.notifs = 0;
    S.pm = null;
    e.stopPropagation();
  } else if (a == "pm") {
    S.pm = S.pm == +v ? null : +v;
    S.menu = "";
    e.stopPropagation();
  } else if (a == "compose") {
    S.mod = true;
    S.menu = "";
  } else if (a == "toast") {
    toast(v);
    return;
  } else if (a == "search") {
    e.preventDefault();
    S.q = v;
    S.page = "home";
  } else if (a == "like") S.liked[v] = !S.liked[v];
  else if (a == "cm") {
    e.preventDefault();
    S.open[v] = !S.open[v];
  } else if (a == "rep") {
    p.rep = !p.rep;
    p.reposts += p.rep ? 1 : -1;
    toast(p.rep ? "Reposted with your thoughts (none)" : "Repost removed");
    save();
    return;
  } else if (a == "link") {
    S.pm = null;
    copy(location.href.split("#")[0] + "#post-" + v);
    return;
  } else if (a == "save") {
    S.saved[v] = !S.saved[v];
    S.pm = null;
    toast(S.saved[v] ? "Post saved" : "Removed from saved");
    return;
  } else if (a == "hide") {
    S.hidden[v] = 1;
    S.pm = null;
  } else if (a == "del") {
    posts = posts.filter(x => x.id != v);
    S.pm = null;
    save();
  } else if (a == "addc") {
    const i = $("#ci" + v);
    if (i.value.trim()) {
      p.comments.push({ n: ME.name, t: i.value.trim() });
      save();
    }
  } else if (a == "conn") S.conn[v] = 1;
  else if (a == "acc") {
    (S.acc = S.acc || {})[v] = 1;
    S.reqs = S.reqs.filter(x => x != v);
  } else if (a == "ign") S.reqs = S.reqs.filter(x => x != v);
  else if (a == "apply") {
    (S.applied = S.applied || {})[v] = 1;
    toast("Application sent. Expect to be ghosted professionally.");
    return;
  } else if (a == "pers") {
    m.pers = v;
    m.out = null;
    m.buzz = 0;
    m.short = 0;
  } else if (a == "go2") {
    m.n = 0;
    m.buzz = 0;
    m.short = 0;
    gen();
    return;
  } else if (a == "regen") {
    m.n++;
    gen({ fast: 1 });
    return;
  } else if (a == "more") {
    m.lvl = Math.min(5, m.lvl + 1);
    m.short = 0;
    gen({ fast: 1 });
    return;
  } else if (a == "buzz") {
    m.buzz++;
    gen({ fast: 1 });
    return;
  } else if (a == "short") {
    m.short = 1;
    gen({ fast: 1 });
    return;
  } else if (a == "mcopy") {
    copy(m.out.text + "\n\n" + m.out.tags.map(x => "#" + x).join(" "));
    return;
  } else if (a == "postit") {
    posts.unshift({
      id: nid++,
      mine: 1,
      name: ME.name,
      head: ME.head,
      deg: "You",
      time: "now",
      text: m.out.text,
      tags: m.out.tags,
      likes: 0,
      reposts: 0,
      comments: []
    });
    save();
    S.mod = false;
    S.page = "home";
    S.q = "";
    m.out = null;
    m.txt = "";
    toast("Posted to your feed");
  }
  S.menu = a == "menu" ? S.menu : "";
  R();
});

document.addEventListener("input", e => {
  const t = e.target;
  if (t.id == "q") {
    S.q = t.value;
    R();
  } else if (t.id == "mt") S.m.txt = t.value;
  else if (t.id == "sl") {
    S.m.lvl = +t.value;
    $("#lv").textContent = t.value + " — " + LV[t.value - 1];
  }
});

document.addEventListener("change", e => {
  if (e.target.id == "sl" && S.m.out) gen({ fast: 1 });
});

document.addEventListener("keydown", e => {
  if (e.key == "Enter" && e.target.dataset.id != null) {
    e.target.nextElementSibling.click();
  }
  if (e.key == "Escape") {
    S.mod = false;
    S.menu = "";
    R();
  }
});

R();
