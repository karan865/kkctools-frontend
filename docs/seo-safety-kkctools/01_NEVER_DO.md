# 01 — NEVER DO: kkctools.com ke liye permanent rules

> **Seedhi baat:**
> - Ye file un kaamon ki list hai jo **kabhi nahi karne**, chahe koi bhi tool, page, prompt ya agent ho.
> - Har rule ke saath Google ka source hai (S1–S20, neeche list). Jo rule Google ka nahi, balki hamara apna safety rule hai, use **"Hamara rule"** likha hai.
> - Har rule me "kkctools me" line batati hai ki ye galti hamari site par hui thi ya nahi. Evidence `03_AUDIT_2026-12-03.md` me hai.
> - Koi bhi naya tool, content edit ya SEO code change karne se pehle `09_PUBLISH_GATE_CHECKLIST.md` chalana zaroori hai.

---

## A. Content scale aur speed

**A1. Kabhi bhi ek saath bahut saare pages publish mat karo.**
- Google: scaled content abuse is "many pages are generated for the primary purpose of manipulating search rankings and not helping users"; it is "typically focused on creating large amounts of unoriginal content that provides little to no value to users, no matter how it's created" (S1).
- **Hamara rule:** next 3 months me max **2 naye indexable pages per week**, uske baad max 4 per week. Ek din me kabhi 3 se zyada nahi.
- kkctools me: ❌ **128 pages 17 din me** (8–25 Nov). Sirf 24 Nov ko 20 aur 25 Nov ko 15 pages.

**A2. Kabhi bhi AI se pages generate karke bina human review ke publish mat karo.**
- Google: using generative AI "to generate many pages without adding value for users may violate" the scaled content abuse policy (S3). "It is critical to manually factcheck and review all AI-generated content", and this "also applies to metadata like" titles, meta descriptions, structured data and alt text (S3).
- Google's spam policy example: "Using generative AI tools or other similar tools to generate many pages without adding value for users" (S1).
- kkctools me: ❌ Saare tools aur unka text AI agent ne batch prompts se banaya. Kis page ka text kisne padha aur check kiya, iska koi record nahi hai.

**A3. Kabhi bhi word count poora karne ke liye filler mat likho.**
- Google asks: "Are you writing to a particular word count because you've heard or read that Google has a preferred word count?" and answers "(No, we don't.)" (S2).
- **Hamara rule:** har section ko ek asli sawaal ka jawab dena chahiye jo is tool ka user poochhega. Generic "Why use our calculator", "Benefits" ya "Tips" wale sections nahi.
- kkctools me: ❌ Ek calculator ke around median **2,363 words**, max 4,765.

**A4. Kabhi bhi lambe FAQ blocks mat thoko. Ek page par max 5 FAQ.**
- GSQi (Nov 2026 core update case studies): ek site ne "Loading FAQs" ki wajah se 22K+ queries ki rankings kho di. Wahan AI-generated FAQ blocks stacked the. Ek doosri site page ke neeche AI fluff ki wajah se ~80% giri (S14).
- Google: "Don't mark up content that is not visible to readers of the page" (S4).
- **Hamara rule:** 0–5 FAQ, sirf asli sawaal (GSC queries ya "People also ask" se), aur jo page par kahin aur pehle se answer nahi hua ho.
- kkctools me: ❌ **128 me se 117 pages par FAQ, kul 1,191 sawaal**, median 11 per page. Page ke text ka ~23% sirf FAQ hai.

**A5. Kabhi bhi "me too" tool mat banao jo bilkul wahi kare jo top results pehle se karte hain.**
- Google: "**'Why'** is perhaps the most important question to answer about your content" (S2). Google also asks: "Are you mainly summarizing what others have to say without adding much value?" (S2).
- **Hamara rule:** tool banane se pehle likho ki hamara tool top 3 results se **kya alag aur behtar** karta hai (koi input, source, region option ya worked example). Jawab nahi hai to tool mat banao.
- kkctools me: 🟡 Kuch tools sach me alag hain: sources, editable defaults, worked examples. Lekin writing aur developer tools jaise character counter aur word counter bahut commodity hain.

**A6. Kabhi bhi "shayad koi chal jaaye" soch kar alag-alag niches me mat phailo.**
- Google asks: "Are you producing lots of content on many different topics in hopes that some of it might perform well in search results?" (S2).
- Topic diversity khud me violation nahi hai. Khatra tab hai jab motive "kuch to rank ho jaayega" ho, aur saath me scale aur speed bhi ho.
- kkctools me: ❌ 25 din me 10 categories: construction, finance/business, math, writing, developer, 3D printing/CNC, band names. Homepage title ab bhi sirf "Construction Calculators" kehta hai.

**A7. Kabhi bhi near-duplicate variant pages mat banao.**
- Google: "Doorway abuse is when sites or pages are created to rank for specific, similar search queries" (S1). Examples: "X to Y converter" × saare units, city ya state versions, aur "for kitchen", "for bathroom" jaise copies.
- **Hamara rule:** ek kaam = ek page. Variants tabs ya inputs se karo, naye URLs se nahi.
- kkctools me: 🟡 Abhi kam hai (cubic-feet-to-square-feet, gallons-to-cubic-feet, tons-to-cubic-yards, characters-to-words). **Inhe kabhi grid me mat badhao.**

**A8. Kabhi bhi har page par ek hi rigid template skeleton mat lagao.**
- **Hamara rule** (GSQi ke loser patterns se, S14): har tool ka structure uski zaroorat ke hisaab se ho. Formula aur sources ka section achha hai, lekin har page par wahi 8–10 headings same order me AI-scale ka footprint hai.
- kkctools me: ❌ "…Works: Formula, Defaults & Sources" 106 pages par, "Spotted a wrong number" 106, "Frequently Asked Questions" 102, "Worked example" 59, "Bottom Line Up Front" 23.

**A9. Kabhi bhi ek raat me AI se poori site "rewrite" mat karo.**
- **Hamara rule:** poori site ko ek din me AI se dobara likhwana wahi scaled pattern dobara banana hai. Cleanup batches me karo (max ~10 pages per week), har batch human review ke saath (S3).

## B. Trust aur honesty

**B1. Kabhi bhi fake ya badha-chadha kar author ya credentials mat dikhao.**
- Google: "Fabricating creator profiles (such as by using AI-generated headshots, made-up names, or false credentials" is "a form of deception" (S2). "We strongly encourage adding accurate authorship information" (S2).
- Google structured data: "Don't impersonate any person or organization, or misrepresent your ownership, affiliation, or primary purpose" (S4).
- kkctools me: ✅ Founder Karan Kumar asli hai (owner ne diya). ❌ Lekin About page kehta hai Karan "writes the code for every calculator", jabki code AI agent likhta hai. ❌ `OWNER_NAME = 'KKC Tools Team'` ek "team" dikhata hai.

**B2. Kabhi bhi ye mat chhupao ki content AI ki madad se bana hai.**
- Google: "Sharing information about how a piece of content was created can help give your readers more context" (S3). Ye encouraged hai, mandatory nahi.
- **Hamara rule:** About aur editorial policy me saaf likho ki tools aur text AI coding assistants ki madad se bante hain, aur owner kya check karta hai.
- kkctools me: ❌ About page me AI ka koi zikr nahi.

**B3. Kabhi bhi bina source ke "typical" numbers, prices ya defaults mat do.**
- Google: AI content ko "manually factcheck" karna zaroori hai (S3).
- **Hamara rule:** har default ya constant ke paas code me `// Source: <URL>, checked <date>` ho, aur page par wahi source link ho. Source nahi hai to us number ko user ka input banao, "typical" mat kaho.
- kkctools me: ❌ `src/lib/paint-constants.ts:36-37` me `PRO_RATE_LOW = 1.00` aur `PRO_RATE_HIGH = 2.50` bina source ke hain. Paint cost page kehta hai "Prices are typical US retail and contractor ranges". "typical/typically" 52 pages par 213 baar aata hai (kuch sourced hain, sab nahi).

**B4. Kabhi bhi bina asli content change ke date aage mat badhao.**
- Google: "The `<lastmod>` value should reflect the date and time of the last significant update to the page… an update to the copyright date is not" significant. "Google uses the `<lastmod>` value if it's consistently and verifiably… accurate" (S7).
- Google: dates "must describe the publication or update date of the page" (S8).
- **Hamara rule:** CSS, UI, refactor, typo ya header/footer change par date nahi badlegi. Date sirf tab badlegi jab main content, formula, defaults, sources, structured data ya links badlein, aur saath me ek change note ho.
- kkctools me: ❌ 58 pages ki date publish ke baad aage badhi. 18 pages 25 Nov ko commit `d1cf3d1` me badle, jisme 140 files badli thi aur zyaadatar `.module.css` styling thi.

**B5. Kabhi bhi aisa structured data mat lagao jo page par dikhta nahi ya sach nahi hai.**
- Google: "Don't mark up content that is not visible to readers of the page" and "Your structured data must be a true representation of the page content" (S4).
- kkctools me: ❌ stud-calculator par 4 aur tons-to-cubic-yards par 2 FAQ answers schema me hain, visible page par nahi.

**B6. Kabhi bhi rating ya review schema, fake reviews, testimonials, "trusted by X users" ya "#1" claims mat lagao.**
- Google: structured data "must be a true representation" (S4).
- kkctools me: ✅ Koi rating schema nahi, koi testimonial nahi. Aise hi rakho.

**B7. Kabhi bhi accuracy ki guarantee mat do.** "100% accurate", "most accurate" ya "contractor-approved" jaise claims bina saboot ke nahi.
- **Hamara rule** (S2 ke trust sawaalon ke hisaab se).
- kkctools me: ✅ "guarantee" zyaadatar disclaimer me hai ("we don't guarantee"). Theek hai.

## C. Technical

**C1. Kabhi bhi Googlebot ko block mat hone do (Cloudflare, WAF, bot protection).**
- SEJ (4 Aug 2026): Cloudflare ne kaha "On September 15, 2026, Cloudflare will set updated defaults for new domains", aur "Mixed-purpose crawlers that combine Search and Training will also be blocked". Ek site owner ne "AI Training = Block" aur "Bot Fight Mode" ke saath Googlebot ko 403 milte dekha (S19). Ye ek anecdotal report hai, lekin risk asli hai.
- **Hamara rule:** Cloudflare me Bot Fight Mode off, ya verified bots ke liye skip rule. AI training ko robots.txt se control karo, Googlebot ko block karne wale toggle se nahi. Har Cloudflare setting change ke baad GSC → URL Inspection → "Test live URL" chalao.
- kkctools me: ⚠️ **Unknown.** Site 14–16 Nov ko Cloudflare par aayi, yaani 15 Sep ke baad ka "new domain". Owner check zaroori hai (`07_MONITORING_AND_RESPONSE.md` §2).

**C2. Kabhi bhi permanent URL change ke liye temporary redirect (302/307) mat use karo.**
- Google: for temporary redirects "the indexing pipeline doesn't use the redirect as a signal that the redirect target should be canonical". 301 and 308 are permanent (S9).
- kkctools me: ❌ `/page` → `/page/` aur `/index.html` → `/` dono **307** hain. Ye Cloudflare `html_handling: auto-trailing-slash` ka default hai (S20). Internal links pehle se `/` wale hain, isliye asar chhota hai, lekin theek karna hai.

**C3. Kabhi bhi `noindex`, `canonical`, `robots.txt` ya redirects bina log aur check ke mat badlo.** Har aisa change `CHANGELOG.md` me jaayega.

**C4. Kabhi bhi bahut bhaari pages ship mat karo.**
- **Hamara rule:** page HTML target ≤ 300 KB, aur 400 KB se upar warning.
- kkctools me: ❌ Homepage **1.19 MB** (692 KB RSC payload + 456 inline SVGs). Tile calculator 629 KB, /tools/ 414 KB.

**C5. Kabhi bhi Googlebot ko users se alag content mat dikhao (cloaking)** (S1).

**C6. Kabhi bhi aggressive ads, popups ya interstitials mat lagao jo tool ko dhak dein.**
- GSQi: Nov 2026 me ek site tab badhi jab usne "stopped using the new aggressive ad unit(s)" (S14).
- **Hamara rule:** AdSense tab tak nahi jab tak recovery na dikhe. Uske baad bhi tool ke upar ya beech me ad nahi.
- kkctools me: ✅ Abhi koi ads nahi.

## D. Links

**D1. Kabhi bhi links mat khareedo ya becho, aur link exchange mat karo** (S1): "Buying or selling links for ranking purposes", "Excessive link exchanges ('Link to me and I'll link to you')".

**D2. Kabhi bhi low-quality directory, bookmark, paste ya link-in-bio links mat banao.** Google ki link spam list me "Low-quality directory or bookmark site links" hai (S1).
- kkctools me: ❌ Backlink tracker me kkctools ki 88 rows hain, jinme profiles, pastes (Pastebin, Telegra.ph) aur bookmarks (Pearltrees, Diigo) shaamil hain. Details `08_BACKLINK_SAFETY.md` me.

**D3. Kabhi bhi apni sites ko aapas me sitewide ya footer links se mat jodo** (S1): "Widely distributed links in the footers or templates of various sites".
- Ek hi profile par kkctools + mrmatch + photopromptideas saath list mat karo, aur "KKC Tools / MrMatch" jaise shared anchors use mat karo.
- kkctools me: ✅ Site se site links nahi. ❌ Kuch pastes aur bios me sab sites saath listed hain.

**D4. Kabhi bhi widget, embed ya badge me keyword-anchor links mat do.** Google: such links "are considered a violation"; "add a rel="nofollow" attribute on the widget links or remove the links entirely" (S10).

**D5. Kabhi bhi mass guest posts ya syndicated articles keyword links ke saath mat chalao.** Google lists "Stuffing keyword-rich links to your site in your articles" and "Having the articles published across many different sites" (S11).

**D6. Kabhi bhi forum comment, signature ya automated link tools use mat karo** (S1): "Using automated programs or services to create links to your site".

## E. Escaping, churn aur panic

**E1. Kabhi bhi drop se bhaagne ke liye naye domain par shift mat karo.**
- Mueller (2022): ek site ne domain badla, 3 din boost mila, phir wapas gir gayi: "that hints very much at a bigger quality issue" (S16).
- GSQi (Nov 2026): "changing domains will not magically fix a huge drop" (S14).
- Google spam policies (policy circumvention): "Using existing or creating new subdomains, subdirectories, or sites with the intention of continuing to violate our policies" (S1).
- Poori analysis `05_DOMAIN_DECISION.md` me hai.

**E2. Kabhi bhi wahi content do domains par mat chalao, aur kkctools ke tools copy karke naye domain par mat daalo.** Same AI-template content naye domain par bhi wahi signals dega (S16).

**E3. Kabhi bhi expired ya purana domain ranking ke liye mat khareedo.** Google: "Expired domain abuse is where an expired domain name is purchased and repurposed primarily to" manipulate search rankings (S1).

**E4. Kabhi bhi core update rollout ke dauraan bade site-wide structural changes mat karo** (noindex batches, URL changes, deletions).
- **Hamara rule,** measurement ke liye. Google kehta hai rollout complete hone ke baad kam se kam ek poora hafta ruko, phir analyse karo (S5).
- Chhote quality fixes (FAQ trim batch, source add karna) rollout ke dauraan bhi chal sakte hain, log ke saath.

**E5. Kabhi bhi ghabra kar pages delete mat karo.** Faisle data se hon, update khatam hone ke 7 din baad (S5).

**E6. Kabhi bhi "Request indexing" ya indexing APIs ko spam mat karo.** Mueller ne "focusing on normal crawling and indexing" ki salah di (S17).

---

## Sources (sab 29 Nov – 3 Dec 2026 ke beech khol kar padhe gaye)

- **S1** Google: Spam policies for Google web search: https://developers.google.com/search/docs/essentials/spam-policies
- **S2** Google: Creating helpful, reliable, people-first content: https://developers.google.com/search/docs/fundamentals/creating-helpful-content
- **S3** Google: Guidance on using generative AI content: https://developers.google.com/search/docs/fundamentals/using-gen-ai-content
- **S4** Google: General structured data guidelines: https://developers.google.com/search/docs/appearance/structured-data/sd-policies
- **S5** Google: Core updates: https://developers.google.com/search/updates/core-updates
- **S6** Google: Debugging drops in Google Search traffic: https://developers.google.com/search/docs/monitor-debug/debugging-search-traffic-drops
- **S7** Google: Build and submit a sitemap (lastmod): https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap
- **S8** Google: Influence your byline dates: https://developers.google.com/search/docs/appearance/publication-dates
- **S9** Google: Redirects and Google Search: https://developers.google.com/search/docs/crawling-indexing/301-redirects
- **S10** Google blog (2016): A reminder about widget links: https://developers.google.com/search/blog/2016/09/a-reminder-about-widget-links
- **S11** Google blog (2017): A reminder about links in large-scale article campaigns: https://developers.google.com/search/blog/2017/05/a-reminder-about-links-in-large-scale
- **S12** Google: Link best practices: https://developers.google.com/search/docs/crawling-indexing/links-crawlable
- **S13** Google Search Status Dashboard: ranking history https://status.search.google.com/products/rGHU1u87FJnkP6W2GwMi/history, November 2026 core update https://status.search.google.com/incidents/WLxcJyC6jMWMfryxsKMc, December 2026 core update https://status.search.google.com/incidents/AXrqxXXdtSjj3672ux7X
- **S14** GSQi (Glenn Gabe, 30 Nov 2026): November 2026 core update case studies: https://www.gsqi.com/marketing-blog/twas-the-core-before-core-google-november-2026-core-update-analysis-case-studies/
- **S15** Search Engine Journal (24 Nov 2026): December 2026 core update pre-announced: https://www.searchenginejournal.com/google-december-2026-core-update/598760/
- **S16** Search Engine Roundtable (18 Mar 2022): site with quality issues switched domains, got a temporary boost, dropped again (Mueller): https://www.seroundtable.com/site-quality-google-ranking-migration-33100.html
- **S17** Search Engine Roundtable (10 Nov 2026): Mueller on new sites: "it can take time for the systems to understand the unique value": https://www.seroundtable.com/google-new-sites-time-value-42489.html
- **S18** Search Engine Journal (16 Jun 2020): rankings for new sites can fluctuate for up to a year (Mueller): https://www.searchenginejournal.com/google-rankings-for-new-sites-could-fluctuate-for-up-to-a-year/372109/
- **S19** Search Engine Journal (4 Aug 2026): Cloudflare AI bot blocking and Googlebot: https://www.searchenginejournal.com/report-that-cloudflare-ai-bot-blocking-prevents-googlebot-from-indexing-sites/584673/
- **S20** Cloudflare docs: Workers Static Assets HTML handling (307 redirects in the auto-trailing-slash table): https://developers.cloudflare.com/workers/static-assets/routing/advanced/html-handling/
