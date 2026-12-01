<template>
<div class="lp-root" :class="{ 'lp-pf-teams': platform === 'teams', 'lp-pf-gchat': platform === 'gchat' }">
<SiteNav audience="companies" :on-signup="signUp" />

<section class="lp-hero">
<div class="lp-sun"></div><div class="lp-cloud lp-c1"></div><div class="lp-cloud lp-c2"></div><div class="lp-cloud lp-c3"></div>
<div class="lp-mtn lp-m1"></div><div class="lp-mtn lp-m2"></div><div class="lp-mtn lp-m3"></div>
<div class="lp-road"></div>
<div class="lp-road-dash"><svg viewBox="0 0 1440 484" preserveAspectRatio="none"><path class="lp-dash-stroke" d="M 720 0 L 720 484"></path><path class="lp-dash-stroke" d="M 720 0 L 200 484" style="animation-duration:1.4s"></path><path class="lp-dash-stroke" d="M 720 0 L 1240 484" style="animation-duration:1.4s"></path></svg></div>
<div class="lp-road-sign lp-rs-1"><div class="lp-plate lp-diamond"><span>NEXT EXIT<br>AI POLICY</span></div><div class="lp-post"></div></div>
<div class="lp-road-sign lp-rs-2"><div class="lp-plate lp-round lp-green">START</div><div class="lp-post"></div></div>
<div class="lp-road-sign lp-rs-3"><div class="lp-plate lp-white">AGREE<br>LEARN<br>LICENCE</div><div class="lp-post"></div></div>
<div class="lp-road-sign lp-rs-4"><div class="lp-plate lp-red">10 MIN<br>AHEAD</div><div class="lp-post"></div></div>
<div class="lp-hero-headline">
<div class="lp-hero-eyebrow"><span class="lp-blink"></span><span class="lp-v-s">NOW LIVE IN SLACK</span><span class="lp-v-t">NOW LIVE IN MICROSOFT TEAMS</span><span class="lp-v-g">COMING SOON TO GOOGLE WORKSPACE</span></div>
<h1 class="lp-hero-title">LICENCE TO<span class="lp-l2">DRIVE&nbsp;AI</span></h1>
<p class="lp-hero-sub">Write your AI policy, get every employee to agree to it point by point, and issue each one a verifiable AI Driving Licence — about ten minutes per person, without leaving <span class="lp-v-s">Slack</span><span class="lp-v-t">Teams</span><span class="lp-v-g">Google Workspace</span>.</p>
</div>
<div class="lp-dashboard"><div class="lp-dash-bg"></div>
<div class="lp-dash-inner">
<div class="lp-gauge-cluster">
<div class="lp-gauge lp-kmh"><div class="lp-tick" style="transform:rotate(0deg)"></div><div class="lp-tick" style="transform:rotate(30deg)"></div><div class="lp-tick" style="transform:rotate(60deg)"></div><div class="lp-tick" style="transform:rotate(90deg)"></div><div class="lp-tick" style="transform:rotate(-30deg)"></div><div class="lp-tick" style="transform:rotate(-60deg)"></div><div class="lp-tick" style="transform:rotate(-90deg)"></div><div class="lp-needle"></div><div class="lp-center"></div><div class="lp-label">AGREED · 8/12</div></div>
<div class="lp-gauge lp-lvl"><div class="lp-tick" style="transform:rotate(-60deg)"></div><div class="lp-tick" style="transform:rotate(-30deg)"></div><div class="lp-tick" style="transform:rotate(0deg)"></div><div class="lp-tick" style="transform:rotate(30deg)"></div><div class="lp-tick" style="transform:rotate(60deg)"></div><div class="lp-needle"></div><div class="lp-center"></div><div class="lp-label">ACK · 81%</div></div>
</div>
<div class="lp-wheel"><div class="lp-wheel-stitch"></div><div class="lp-wheel-hub"><div class="lp-wheel-hub-inner"><img :src="aidlLogo" alt="AIDL logo" /></div></div></div>
<div class="lp-infotainment">
<div class="lp-row"><span>ADMIN CENTER</span><span>● LIVE</span></div>
<div class="lp-big">STEP 3 OF 6</div>
<div class="lp-row"><span>Add team</span><span>3 seats free</span></div>
<div class="lp-bar"><i></i></div>
<div class="lp-row" style="margin-top:14px"><span>NEXT</span><span>APPROVE CARDS</span></div>
</div>
</div></div>
</section>

<section class="lp-band" style="background:var(--cream-2)">
<div class="lp-wrap lp-acp">
<div>
<span class="lp-eb">▼ THE ADMIN CENTER</span>
<h2 class="lp-h2">One message runs the whole road.</h2>
<p class="lp-lede">AIDL posts a single Admin Center in its own channel and keeps updating it in place — plan, seats, progress and the next step to take. The channel never fills up.</p>
<div class="lp-hstats"><div><b>10 MIN</b><span>TO LICENSED</span></div><div><b>14</b><span>POLICY POINTS</span></div><div><b>1</b><span>CHANNEL MESSAGE</span></div></div>
</div>
<div class="lp-win" aria-label="AIDL Admin Center">
<div class="lp-win-sb"><div class="lp-ws">Northwind</div><div class="lp-sec"><span class="lp-v-s">Channels</span><span class="lp-v-t">Teams › AIDL</span><span class="lp-v-g">Spaces</span></div><div class="lp-ch"><span class="lp-v-s"># general</span><span class="lp-v-t">Announcements</span><span class="lp-v-g">General</span></div><div class="lp-ch lp-on"><span class="lp-v-s"># aidl</span><span class="lp-v-t">General</span><span class="lp-v-g">AIDL</span></div><div class="lp-ch"><span class="lp-v-s"># design</span><span class="lp-v-t">Design</span><span class="lp-v-g">Design</span></div><div class="lp-ch"><span class="lp-v-s"># sales</span><span class="lp-v-t">Sales</span><span class="lp-v-g">Sales</span></div><div class="lp-sec">Apps</div><div class="lp-ch">AIDL</div></div>
<div class="lp-win-main">
<div class="lp-win-top"><span class="lp-v-s"># aidl</span><span class="lp-v-t">AIDL › General</span><span class="lp-v-g">AIDL</span> <small>· 14 members</small><span class="lp-pin"><span class="lp-v-s">PINNED</span><span class="lp-v-t">ADAPTIVE CARD</span><span class="lp-v-g">CARD</span> · UPDATES IN PLACE</span></div>
<div class="lp-msg"><span class="lp-av">AI</span><div style="flex:1;min-width:0">
<div class="lp-mh"><strong>AIDL</strong><span class="lp-app"><span class="lp-v-s">APP</span><span class="lp-v-t">BOT</span><span class="lp-v-g">APP</span></span><span class="lp-mt">9:02 AM · edited</span></div>
<div class="lp-ac">
<div class="lp-ac-hd"><span class="lp-d">AIDL ADMIN CENTER</span><span class="lp-m">MASTER ADMIN</span></div>
<div class="lp-ac-plan"><span>Plan <b>Team</b></span><span><b>48</b> cards</span><span><b>2</b> / week</span><span><b>12 of 15</b> users</span></div>
<div class="lp-prog"><div class="lp-bar"><i style="width:33%"></i></div><div class="lp-lb">2 of 6 setup steps done</div></div>
<div class="lp-steps">
<div v-for="(s, i) in heroSteps" :key="s.title" class="lp-st" :class="'lp-' + s.state"><span class="lp-dot">{{ s.state === 'done' ? '✓' : s.state === 'now' ? i + 1 : '' }}</span><div class="lp-tx">{{ i + 1 }}. {{ s.title }}<small v-if="s.note">{{ s.note }}</small></div><span v-if="s.action" class="lp-sb lp-pri">{{ s.action }}</span></div>
</div>
</div>
</div></div>
</div>
</div>
</div></section>

<div class="lp-mq" aria-hidden="true"><div class="lp-mq-t"><span>AI POLICY IN 14 SHORT CARDS</span><i>●</i><span>AGREED POINT BY POINT</span><i>●</i><span>LICENSED IN 10 MINUTES</span><i>●</i><span>NOTHING SENT UNTIL APPROVED</span><i>●</i><span>COVERAGE EXPORT IN ONE CLICK</span><i>●</i><span>AI POLICY IN 14 SHORT CARDS</span><i>●</i><span>AGREED POINT BY POINT</span><i>●</i><span>LICENSED IN 10 MINUTES</span><i>●</i><span>NOTHING SENT UNTIL APPROVED</span><i>●</i><span>COVERAGE EXPORT IN ONE CLICK</span><i>●</i></div></div>

<section class="lp-band" id="how">
<div class="lp-wrap">
<span class="lp-eb">▼ HOW IT WORKS</span>
<h2 class="lp-h2">One channel. Two seats in the car.</h2>
<p class="lp-lede">Admins steer from a single Admin Center message that keeps updating instead of flooding the channel. Employees get everything privately, one card at a time.</p>
<div class="lp-sides">
<div class="lp-side lp-k"><span class="lp-tag">ADMIN · THE INSTRUCTOR</span><h3>Set the rules, then watch the road.</h3><p>Click <span class="lp-v-s">“Add to Slack”</span><span class="lp-v-t">“Add to Teams”</span><span class="lp-v-g">“Add to Google Workspace”</span> and AIDL creates its own <span class="lp-v-s">#aidl channel</span><span class="lp-v-t">AIDL team and channel</span><span class="lp-v-g">AIDL space</span>, makes you Master admin and posts your Admin Center. Six steps unlock one after another.</p>
<ol><li>Create and approve your AI policy</li><li>Add co-admins with only the rights they need</li><li>Add your team, up to your seats</li><li>Approve the cards before anything is sent</li><li>Start — everyone gets their Welcome</li><li>Track licences and card reads</li></ol></div>
<div class="lp-side"><span class="lp-tag">EMPLOYEE · THE DRIVER</span><h3>Ten minutes to road-ready.</h3><p>A private Welcome message walks each person through three cards. Finish them, save an avatar, and the licence arrives — valid for as long as your plan runs: the 7-day Trial, or a year on a paid plan.</p>
<ol><li>Open the Welcome card</li><li>Agree to the 14 policy points</li><li>Learn the Traffic Light rule</li><li>Learn the 5-rule Highway Code</li><li>Create an avatar</li><li>Download or share the licence</li></ol></div>
</div>
</div>
</section>

<section class="lp-band lp-dark" id="admins">
<div class="lp-wrap">
<span class="lp-eb">▼ FOR ADMINS</span>
<h2 class="lp-h2">Six steps. One message.</h2>
<p class="lp-lede" style="color:#e9e0c4">Every step lives in the same Admin Center. Pick one to see what it looks like.</p>
<div class="lp-stp">
<div class="lp-stl" role="tablist">
<button v-for="(d, i) in ADMIN" :key="i" type="button" class="lp-sbtn" role="tab" :aria-selected="i === adminStep" @click="adminStep = i"><span class="lp-n"><span>{{ i + 1 }}</span></span><span><b v-html="d.t"></b><small v-html="d.s"></small></span></button>
</div>
<div class="lp-pane"><div class="lp-det"><div class="lp-det-hd"><span class="lp-av" style="width:24px;height:24px;font-size:9px;border-radius:4px">AI</span>AIDL Admin Center<span class="lp-m">STEP {{ adminStep + 1 }} OF {{ ADMIN.length }}</span></div><div class="lp-det-body">
<h4 v-html="adminCur.h"></h4><p class="lp-why" v-html="adminCur.w"></p><div v-html="adminCur.m"></div>
<ul v-if="adminCur.f" class="lp-facts"><li v-for="x in adminCur.f" :key="x" v-html="x"></li></ul>
</div></div></div>
</div>
</div>
</section>

<section class="lp-band" id="drivers">
<div class="lp-wrap">
<span class="lp-eb">▼ FOR YOUR TEAM</span>
<h2 class="lp-h2">From Welcome to licence.</h2>
<p class="lp-lede">Each step is a private message that updates in place, with a progress bar — not a course portal, not a login.</p>
<div class="lp-stp">
<div class="lp-stl" role="tablist">
<button v-for="(d, i) in USER" :key="i" type="button" class="lp-sbtn" role="tab" :aria-selected="i === userStep" @click="userStep = i"><span class="lp-n"><span>{{ i + 1 }}</span></span><span><b v-html="d.t"></b><small v-html="d.s"></small></span></button>
</div>
<div class="lp-pane"><div class="lp-det"><div class="lp-det-hd"><span class="lp-av" style="width:24px;height:24px;font-size:9px;border-radius:4px">AI</span>AIDL · <span class="lp-v-s">direct message</span><span class="lp-v-t">bot chat</span><span class="lp-v-g">direct message</span><span class="lp-m">STOP {{ userStep + 1 }} OF {{ USER.length }}</span></div><div class="lp-det-body">
<h4 v-html="userCur.h"></h4><p class="lp-why" v-html="userCur.w"></p><div v-html="userCur.m"></div>
<ul v-if="userCur.f" class="lp-facts"><li v-for="x in userCur.f" :key="x" v-html="x"></li></ul>
</div></div></div>
</div>
</div>
</section>

<section class="lp-band" style="background:var(--cream-2)">
<div class="lp-wrap">
<span class="lp-eb">▼ AFTER THE LICENCE</span>
<h2 class="lp-h2">The learning keeps arriving.</h2>
<p class="lp-lede">The licence is the start. Short learning cards follow on your plan’s schedule, and everyone keeps their own garage of what they’ve read.</p>
<div class="lp-g3">
<div class="lp-tile"><span class="lp-sign"><svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="4.5" width="19" height="13" rx="2"></rect><path d="M10.4 8.6 L15 11 L10.4 13.4 Z"></path><path d="M8 20.5 h8"></path></svg></span><h3>Learning cards</h3><p>The first card lands right after the licence; the rest follow the plan, in each person’s own time zone.</p><ul><li>“Card 5 of 48” with topic, picture and company info</li><li>“Got it” turns into “Acknowledged · 22 Oct” — the admin sees it</li><li>One reminder after 7 days, never more</li></ul></div>
<div class="lp-tile"><span class="lp-sign"><svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="4.5" width="17" height="15" rx="1.5"></rect><path d="M8.6 4.5 V19.5"></path><path d="M11.4 9.2 h6.4"></path><path d="M11.4 12.6 h6.4"></path><path d="M11.4 16 h4.4"></path><path d="M6 9.2 h.01"></path><path d="M6 12.6 h.01"></path><path d="M6 16 h.01"></path></svg></span><h3>Your licence</h3><p>Yours to keep and show, straight from the licence card.</p><ul><li>Download it as an image</li><li>Share the link, or post it on LinkedIn</li><li>Change your avatar once, from the Menu</li></ul></div>
<div class="lp-tile"><span class="lp-sign"><svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21 V13"></path><path d="M12 13 L6 7"></path><path d="M12 13 L18 7"></path><path d="M6 7 h3.1"></path><path d="M6 7 v3.1"></path><path d="M18 7 h-3.1"></path><path d="M18 7 v3.1"></path></svg></span><h3>Request an app</h3><p>Name the app, the site, what it’s for and what data it would touch. AIDL answers before an admin has to.</p><ul><li>Already allowed? “Go ahead.”</li><li>Already requested? You’re added to that request</li><li>Otherwise it goes to an admin, and the answer comes back by message</li></ul></div>
</div>
</div>
</section>

<section class="lp-band" id="cards">
<div class="lp-wrap">
<span class="lp-eb">▼ THE CARDS</span>
<h2 class="lp-h2">See the cards your team will get.</h2>
<p class="lp-lede">{{ LIBRARY_SIZE }} short cards across {{ CARD_TOPICS.length }} topics. Pick a plan and your topics to preview what lands in Slack or Teams.</p>
<div class="lp-pp" role="radiogroup" aria-label="Plan"><button v-for="p in PLANS" :key="p.key" type="button" role="radio" class="lp-pp-tab" :aria-checked="plan === p.key" @click="setPlan(p.key)"><b>{{ p.label }}</b><span class="lp-pp-n">{{ p.cards }} cards</span><span class="lp-pp-c">{{ p.cadence }}</span><span class="lp-pp-t">{{ p.topics }}</span></button></div>
<div class="lp-tp-bar"><span class="lp-tp-lbl">{{ topicNote }}</span><template v-if="plan === 'basic'"><button type="button" class="lp-tp-act" @click="pickAllTopics">Pick all</button><button type="button" class="lp-tp-act" :disabled="!pickedTopics.length" @click="clearTopics">Clear</button></template></div>
<div id="lp-topics" class="lp-tp" :class="{ 'lp-tp-locked': plan !== 'basic' }" role="group" aria-label="Card topics"><button v-for="t in CARD_TOPICS" :key="t.code" type="button" class="lp-tp-chip" :disabled="plan !== 'basic'" :aria-pressed="topicOn(t.title)" :title="t.covers" @click="toggleTopic(t.title)"><i aria-hidden="true">{{ topicOn(t.title) ? '✓' : '+' }}</i><span class="lp-tp-name">{{ t.title }}</span><span class="lp-tp-n">{{ t.count }}</span></button></div>
<p class="lp-tp-swipe" aria-hidden="true">Swipe for all {{ CARD_TOPICS.length }} topics →</p>
<p v-if="!previewCards.length" class="lp-tp-empty">Pick at least one topic to preview your cards.</p>
<template v-else>
<div class="lp-cg">
<article v-for="c in visibleCards" :key="c.no" class="lp-xc">
<div class="lp-xc-top"><span class="lp-xc-topic">{{ c.topic }}</span><span class="lp-xc-type">{{ c.type }}</span></div>
<div class="lp-xc-body">
<h3>{{ c.title }}</h3>
<div class="lp-xc-veil">
<div class="lp-xc-blur" aria-hidden="true"><span></span><span></span><span class="lp-short"></span><span></span><span></span><span class="lp-short"></span><span class="lp-do"></span></div>
<span class="lp-xc-lock">🔒 Full card in Slack or Teams</span>
</div>
</div>
<div class="lp-xc-foot">AIDL · Card {{ c.no }}</div>
</article>
</div>
<div v-if="cardsShown < previewCards.length" class="lp-cg-more"><button type="button" class="lp-btn lp-ghost" @click="cardsShown += 6">Show more titles ({{ previewCards.length - cardsShown }} more) ↓</button></div>
</template>
<div class="lp-ap"><div class="lp-ap-b" aria-hidden="true"><span>✅ Approve</span><span>⏭ Skip</span><span>🔄 Swap</span></div><p><b>Nothing is sent until you approve.</b> Preview every card first, then approve it, skip it or swap it for another.</p></div>
<div class="lp-xc-cta"><div><b>{{ planInfo.label }} · {{ planInfo.cards }} cards · {{ planInfo.cadence }}</b><span>{{ planLine }}</span></div><div class="lp-hcta"><a class="lp-btn lp-y" href="#start" @click.prevent="addTo(platform)"><span class="lp-v-s">Add to Slack →</span><span class="lp-v-t">Add to Teams →</span><span class="lp-v-g">Google Workspace · coming soon</span></a><a class="lp-btn" href="#pricing">See plans</a></div></div>
</div>
</section>

<section class="lp-band lp-dark" id="control">
<div class="lp-wrap">
<span class="lp-eb">▼ OVERSIGHT</span>
<h2 class="lp-h2">Runs itself. Reports to you.</h2>
<p class="lp-lede" style="color:#e9e0c4">Team changes are handled automatically, app requests arrive as one-tap decisions, and the Master admin hears about every change another admin makes.</p>
<div class="lp-ov">
<div class="lp-panel"><h3>When the team changes</h3><p>Channel membership is the switch. No spreadsheets to keep in sync.</p>
<div class="lp-ev"><div>JOINS #AIDL</div><div>Set up automatically and sent their Welcome message.</div></div>
<div class="lp-ev"><div>LEAVES OR REMOVED</div><div>Licence paused, future cards stop, Master admin notified.</div></div>
<div class="lp-ev"><div>ADDED BACK</div><div>Licence returns; cards continue from where they stopped.</div></div>
<div class="lp-ev"><div>PLAN IS FULL</div><div>Taken back out of the channel — both they and the Master admin are told why.</div></div>
<div class="lp-ev"><div>OTHER ADMIN ACTS</div><div>Master admin gets a message: new admin, policy change, card approval, app decision.</div></div>
</div>
<div class="lp-panel"><h3>App requests, decided in Slack</h3><p>No ticket queue. The request arrives with everything needed to decide.</p>
<div class="lp-flow">
<div class="lp-fl"><span class="lp-k">1</span><div><b>Employee asks</b><span>App, website, what it’s for, and what data it would use.</span></div></div>
<div class="lp-fl"><span class="lp-k">2</span><div><b>Admin decides</b><span>One message, three buttons.</span><div class="lp-outs"><div><b>APPROVE</b>Added to the allowed apps list</div><div><b>REJECT</b>With a reason the employee sees</div><div><b>ASK</b>A question goes back for more info</div></div></div></div>
<div class="lp-fl"><span class="lp-k">3</span><div><b>Employee hears back</b><span>By message — including which data is allowed in the approved app.</span></div></div>
</div>
</div>
</div>
</div>
</section>

<section class="lp-band" id="compliance" style="background:var(--cream-2)">
<div class="lp-wrap">
<span class="lp-eb">▼ REGULATORY &amp; COMPLIANCE</span>
<h2 class="lp-h2">Meet regulatory and compliance requirements.</h2>
<p class="lp-lede">AI literacy is becoming a legal requirement. Every AIDL licence is a dated, per-person record of what each employee learned and agreed to, ready to show an auditor.</p>
<div class="lp-rc">
<div class="lp-rcc"><span class="lp-rct">EU · IN FORCE</span><h3>EU AI Act, Article 4</h3><p>Organisations that deploy AI must make sure staff using it have sufficient AI literacy. Applies since 2&nbsp;Feb&nbsp;2025.</p></div>
<div class="lp-rcc"><span class="lp-rct">ITALY · IN FORCE</span><h3>Law 132/2025</h3><p>Employers must tell workers when AI is used in their work. Decrees extend AI training across public bodies and the professions.</p></div>
<div class="lp-rcc"><span class="lp-rct">TEXAS · ANNUAL</span><h3>HB 3512</h3><p>Public employees who use a computer for 25%+ of their work complete certified AI training every year.</p></div>
<div class="lp-rcc"><span class="lp-rct">AUSTRALIA · 2026</span><h3>APS AI policy v2.0</h3><p>Foundational AI training becomes mandatory for all Australian Public Service staff.</p></div>
</div>
<div class="lp-rcp"><div><b>What auditors ask for, already on file</b><span>Policy version agreed · date of each employee’s agreement · lessons and assessments completed · renewal history · list of approved apps</span></div><RouterLink class="lp-btn lp-y" to="/ai-requirements">See all requirements →</RouterLink></div>
</div>
</section>

<section class="lp-band">
<div class="lp-wrap">
<span class="lp-eb">▼ WHERE IT RUNS</span>
<h2 class="lp-h2">Wherever your team already talks.</h2>
<div class="lp-plat lp-three">
<div class="lp-pl"><span class="lp-s lp-live">LIVE</span><h3>Slack</h3><p>Block Kit messages in a dedicated #aidl channel and private DMs from the AIDL app. Admin Center pinned and updated in place.</p></div>
<div class="lp-pl"><span class="lp-s lp-live">LIVE</span><h3>Microsoft Teams</h3><p>The same admin and employee flow as Adaptive Cards in an AIDL team channel and bot chats. Follows light, dark and high-contrast themes; signs in with Microsoft Entra.</p></div>
<div class="lp-pl"><span class="lp-s lp-soon">COMING SOON</span><h3>Google Workspace</h3><p>The same admin and employee flow for teams that work in Google Workspace, with sign-in through their Google account.</p></div>
</div>
<div class="lp-plat-cta"><SignUpMenu @pick="signUp" /><a class="lp-btn lp-ghost" href="#pricing">See plans</a></div>
</div>
</section>

<!-- Companies pricing (design: AIDL-new-content/"aidl – AI Driving License v5 (Companies & Hospitals).html", #pricing) -->
<section class="lp-band" id="pricing">
<div class="lp-wrap">
<span class="lp-eb">▼ PRICING FOR COMPANIES</span>
<h2 class="lp-h2">Simple per-user pricing.</h2>
<p class="lp-lede">Try AIDL with your team for free, then choose Basic or Advanced for everyone. Admins are always free.</p>
<div class="lp-ppx">
<div class="lp-ppc"><span class="lp-pptag">TRIAL</span><h3>Trial</h3><div class="lp-ppamt">Free</div><span class="lp-ppper">TRY BEFORE YOU BUY</span><ul><li>Up to 5 users and 1 admin</li><li>Company AI Policy template</li><li>Onboarding and licence</li><li>12 learning cards</li></ul><a class="lp-btn lp-ghost" href="#start">Start a trial</a></div>
<div class="lp-ppc"><span class="lp-pptag">BASIC</span><h3>Basic</h3><div class="lp-ppamt">$5</div><span class="lp-ppper">PER USER / MONTH</span><ul><li>Everything in Trial, for every employee</li><li>Point-by-point policy agreement and licence for each user</li><li>Runs in Slack or Microsoft Teams (Google Workspace coming soon)</li><li>104 learning cards a year</li><li>Completion dashboard</li></ul><a class="lp-btn lp-ghost" href="#start">Choose Basic</a></div>
<div class="lp-ppc lp-hl"><span class="lp-pptag">MOST POPULAR</span><h3>Advanced</h3><div class="lp-ppamt">$15</div><span class="lp-ppper">PER USER / MONTH</span><ul><li>Everything in Basic</li><li>208 learning cards a year</li><li>Oversight dashboards and audit-ready compliance export</li><li>Single sign-on and directory sync</li><li>Custom policy rules by team or role</li><li>Priority support</li></ul><a class="lp-btn" href="#start">Choose Advanced →</a></div>
</div>
<div class="lp-ppbill"><div><b>Buying the way companies buy</b><span>Billed monthly per active user · invoice or card · local currency · security questionnaire and data processing agreement ready for procurement · seats follow channel membership, so leavers stop counting automatically</span></div><a class="lp-btn lp-y" href="#policy">Need a policy first? →</a></div>
<p class="lp-ppnote">PRICES IN US DOLLARS, BEFORE LOCAL TAXES.</p>
</div>
</section>

<!-- "AI policy, built for you" (design: AIDL-new-content/"aidl – AI Driving License v5 (Companies & Hospitals).html", #policy) -->
<section class="lp-pol" id="policy">
<div class="lp-wrap lp-pol-in">
<div>
<span class="lp-eb">▼ AI POLICY, BUILT FOR YOU</span>
<h2>Don’t have a policy? We build it for you.</h2>
<p class="lp-pol-lede">No AI policy yet? Our team writes one for your company: which AI tools are allowed, what data never goes in, and who approves new tools. Then AIDL turns it into point-by-point agreements and a licence for every employee.</p>
<ol>
<li><div><b>Tell us about you</b><span>A short questionnaire or a 30-minute call about how your employees use AI today.</span></div></li>
<li><div><b>We draft your policy</b><span>Tailored to your industry, the laws where you operate and the AI tools your teams already use.</span></div></li>
<li><div><b>You review and sign off</b><span>Your leaders comment and we revise until it’s approved.</span></div></li>
<li><div><b>It goes live in AIDL</b><span>Every person agrees to it point by point and earns a verifiable licence.</span></div></li>
</ol>
</div>
<form class="lp-polf" novalidate @submit.prevent="submitPolicy">
<h3>Build my AI policy</h3>
<div class="lp-pf2"><label for="lp-pol-name">YOUR NAME</label><input id="lp-pol-name" v-model.trim="pol.name" type="text" autocomplete="name" required :disabled="polLocked" /></div>
<div class="lp-pf2"><label for="lp-pol-email">WORK EMAIL</label><input id="lp-pol-email" v-model.trim="pol.email" type="email" autocomplete="email" required :disabled="polLocked" /></div>
<div class="lp-pf2"><label for="lp-pol-role">YOUR ROLE</label><select id="lp-pol-role" v-model="pol.role" :disabled="polLocked"><option v-for="r in POL_ROLES" :key="r">{{ r }}</option></select></div>
<div class="lp-pf2"><label for="lp-pol-org">COMPANY</label><input id="lp-pol-org" v-model.trim="pol.company" type="text" autocomplete="organization" required :disabled="polLocked" /></div>
<div class="lp-pf2"><label for="lp-pol-country">COUNTRY</label><input id="lp-pol-country" v-model.trim="pol.country" type="text" autocomplete="country-name" :disabled="polLocked" /></div>
<div class="lp-pf2"><label for="lp-pol-size">EMPLOYEES</label><select id="lp-pol-size" v-model="pol.employees" :disabled="polLocked"><option v-for="n in POL_SIZES" :key="n">{{ n }}</option></select></div>
<fieldset class="lp-full"><legend>WHAT DO YOU NEED?</legend><div class="lp-ck"><label v-for="n in POL_NEEDS" :key="n"><input v-model="pol.needs" type="checkbox" :value="n" :disabled="polLocked" /> {{ n }}</label></div></fieldset>
<button class="lp-btn" type="submit" :disabled="polLocked">{{ polState === 'sending' ? 'Sending…' : 'Build my policy →' }}</button>
<div v-if="polState === 'done'" class="lp-polok" role="status">Thanks — we’ve got your request. We’ll be in touch within two working days to start your policy.</div>
<div v-else-if="polState === 'error'" class="lp-polerr" role="alert">{{ polMsg }}</div>
</form>
</div>
</section>

<section class="lp-cta" id="start">
<div class="lp-wrap">
<h2 class="lp-h2">Your team, road-ready this week.</h2>
<p class="lp-lede">Slack or Microsoft Teams: approve your policy and three starter cards, and press Start. Google Workspace is coming soon.</p>
<div class="lp-hcta"><a class="lp-btn" href="#start" @click.prevent="addTo('slack')">Slack →</a><a class="lp-btn" href="#start" @click.prevent="addTo('teams')">Teams →</a><a class="lp-btn" href="#start" @click.prevent="addTo('gchat')">Google Workspace · coming soon</a><a class="lp-btn lp-ghost" href="#pricing">See plans</a></div>
<form id="waitlist" class="lp-wl" novalidate @submit.prevent="submitWaitlist">
<label for="lp-wl-email">Not a company? Join the waitlist</label>
<div class="lp-wl-row"><input id="lp-wl-email" v-model.trim="wlEmail" type="email" placeholder="you@example.com" autocomplete="email" :disabled="wlState === 'sending' || wlState === 'done'" /><button type="submit" class="lp-btn" :disabled="wlState === 'sending' || wlState === 'done'">{{ wlState === 'sending' ? 'Joining…' : wlState === 'done' ? 'Joined ✓' : 'Join' }}</button></div>
<p class="lp-wl-msg" :class="{ 'lp-err': wlState === 'error' }" role="status" aria-live="polite">{{ wlMsg }}</p>
</form>
</div>
</section>

<section class="lp-band lp-vf" id="licences">
<div class="lp-wrap">
<span class="lp-eb">▼ SAMPLE LICENCE</span>
<h2 class="lp-h2">One licence, your colours</h2>
<p class="lp-lede">Every person who finishes the onboarding cards gets an AI Driving Licence with their name, your organization and a unique licence number, valid for as long as your plan runs (the 7-day Trial, or a year on a paid plan).</p>
<div class="lp-vf-grid">
<div v-for="(c, i) in licenceSamples" :key="i" class="lp-vf-card" v-html="c"></div>
</div>
</div>
</section>

<SiteFooter audience="companies" />
</div>
</template>

<script setup lang="ts">
import { ref, computed, reactive, watch } from 'vue'
import { RouterLink } from 'vue-router'
import SignUpMenu from '../components/SignUpMenu.vue'
import SiteNav from '../components/SiteNav.vue'
import SiteFooter from '../components/SiteFooter.vue'
import {
  addToPlatform, isChatPlatform, loadSavedPlatform, savePlatform,
  type ChatPlatformId, type PlatformId,
} from '../lib/platforms'
import aidlLogo from '../assets/images/aidl-logo-licence.png'
import licenceAvatar from '../assets/images/licence-avatar.svg'
import licenceAvatar2 from '../assets/images/licence-avatar-2.svg'
import licenceAvatar3 from '../assets/images/licence-avatar-3.svg'
import { PRESETS, buildAvatarLayers, type ShapeNode } from '../lib/avatar-parts'
import { licenceSvg } from '../lib/licenceSvg'
import { CARD_TOPICS, LIBRARY_SIZE, PLANS, STARTER_CARDS, type PlanKey } from '../lib/landingCards'
import { joinWaitlist } from '../lib/waitlistApi'
import { sendPolicyRequest } from '../lib/policyRequestApi'

type Platform = ChatPlatformId

// "AI policy, built for you" — the "Build my AI policy" form (#policy).
const POL_ROLES = ['CEO / founder', 'CIO / CTO', 'CISO / IT security', 'Legal / compliance', 'HR / people', 'Operations', 'Other']
const POL_SIZES = ['Under 50', '50–249', '250–999', '1,000–4,999', '5,000+']
const POL_NEEDS = ['A new AI policy', 'A review of our current policy', 'AIDL licences for our employees']
const pol = reactive({ name: '', email: '', role: POL_ROLES[0]!, company: '', country: '', employees: POL_SIZES[0]!, needs: [POL_NEEDS[0]!] })
const polState = ref<'idle' | 'sending' | 'done' | 'error'>('idle')
const polMsg = ref('')
const polLocked = computed(() => polState.value === 'sending' || polState.value === 'done')

async function submitPolicy() {
  if (!pol.name || !pol.company) {
    polState.value = 'error'
    polMsg.value = 'Please fill in your name and company.'
    return
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(pol.email)) {
    polState.value = 'error'
    polMsg.value = 'Please enter a valid work email.'
    return
  }
  polState.value = 'sending'
  try {
    await sendPolicyRequest({ ...pol, needs: [...pol.needs] })
    polState.value = 'done'
  } catch (e) {
    polState.value = 'error'
    polMsg.value = e instanceof Error ? e.message : 'Could not send your request. Please try again later.'
  }
}

// "Not a company? Join the waitlist" box (bottom CTA) — individuals only;
// the old individual pages stay on /classic but aren't linked from here.
const wlEmail = ref('')
const wlState = ref<'idle' | 'sending' | 'done' | 'error'>('idle')
const wlMsg = ref('')

async function submitWaitlist() {
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(wlEmail.value)) {
    wlState.value = 'error'
    wlMsg.value = 'Please enter a valid email address.'
    return
  }
  wlState.value = 'sending'
  wlMsg.value = ''
  try {
    await joinWaitlist(wlEmail.value)
    wlState.value = 'done'
    wlMsg.value = "You're on the list — we'll email you when personal licences open."
  } catch (e) {
    wlState.value = 'error'
    wlMsg.value = e instanceof Error ? e.message : 'Could not join the waitlist. Please try again later.'
  }
}

// Sample licences in the licence designs (LicenseIssuedModal) other than
// Road Sign, each with a different avatar (above the footer).
const svgNode = (n: ShapeNode): string =>
  `<${n.tag}${Object.entries(n.attrs ?? {}).map(([k, v]) => ` ${k}="${v}"`).join('')}>${(n.children ?? []).map(svgNode).join('')}</${n.tag}>`
const owen = PRESETS.find(p => p.name === 'Owen')!
const owenAvatar = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 220">${buildAvatarLayers(owen).map(svgNode).join('')}</svg>`)
const licenceSamples = [
  { bg: '#16233a', ink: '#e8eef7', accent: '#ffcc00', numColor: '#ffcc00', number: 'AIDL-4417-0932', avatar: owenAvatar },
  { bg: ['#f7f6f2', '#d9d7cd', '#f2f0e9'], ink: '#14140f', accent: '#e23a2e', numColor: '#c62f24', number: 'AIDL-5120-1187', avatar: licenceAvatar },
  { bg: ['#ff9d00', '#e23a2e', '#7a1f2b'], ink: '#fff4dd', accent: '#ff9d00', numColor: '#fff4dd', number: 'AIDL-6083-2245', avatar: licenceAvatar2 },
  { bg: '#12613c', ink: '#f2f7f2', accent: '#f5ecd2', numColor: '#f5ecd2', number: 'AIDL-7391-3306', avatar: licenceAvatar3 },
].map(t => licenceSvg({ name: 'Your Name', org: 'YOUR ORG NAME', issued: '22/10/2026', expires: '22/10/2027', logo: aidlLogo, ...t }))

// "See the cards" — a plan switch (Trial / Basic / Enterprise), the 15 real
// topics and blurred previews of real card titles, like /plans in the product.
const plan = ref<PlanKey>('basic')
const pickedTopics = ref<string[]>(['Data Protection & Confidentiality', 'Output Verification & Model Limits', 'AI-Enabled Security Threats'])
const cardsShown = ref(6)
const planInfo = computed(() => PLANS.find(p => p.key === plan.value)!)
// Trial: a card with each licence, then two a week for its 7 days: the first 3 starter cards.
const TRIAL_CARDS = STARTER_CARDS.slice(0, 3)
const STARTER_TOPICS = [...new Set(TRIAL_CARDS.map(c => c.topic))]

interface ShownCard { no: string; title: string; type: string; topic: string }

// Trial is the fixed starter set; Basic uses the picked topics; Enterprise all of them.
function topicOn(topic: string) {
  if (plan.value === 'trial') return STARTER_TOPICS.includes(topic)
  if (plan.value === 'enterprise') return true
  return pickedTopics.value.includes(topic)
}

// Trial shows its 3 cards; otherwise titles are taken in turn from each topic.
const previewCards = computed<ShownCard[]>(() => {
  if (plan.value === 'trial') return TRIAL_CARDS
  const topics = CARD_TOPICS.filter(t => topicOn(t.title))
  const out: ShownCard[] = []
  const most = Math.max(0, ...topics.map(t => t.cards.length))
  for (let i = 0; i < most; i++) {
    for (const t of topics) {
      const c = t.cards[i]
      if (c) out.push({ ...c, topic: t.title })
    }
  }
  return out
})
const visibleCards = computed(() => previewCards.value.slice(0, cardsShown.value))

const topicNote = computed(() => {
  if (plan.value === 'trial') return `Trial sends 3 starter cards in its 7 days · ${STARTER_TOPICS.length} topics`
  if (plan.value === 'enterprise') return `All ${CARD_TOPICS.length} topics included`
  return `${pickedTopics.value.length} of ${CARD_TOPICS.length} topics picked`
})
const planLine = computed(() => {
  if (plan.value === 'trial') return 'The first 3 starter cards, two a week while your 7-day Trial lasts. Pick your own topics on Basic.'
  if (plan.value === 'enterprise') return `The starter set plus cards from all ${CARD_TOPICS.length} topics, on the days and time you choose.`
  return 'The starter set plus cards from the topics you pick, every Monday and Thursday.'
})

function setPlan(p: PlanKey) {
  plan.value = p
  cardsShown.value = 6
}
function toggleTopic(topic: string) {
  if (plan.value !== 'basic') return
  const i = pickedTopics.value.indexOf(topic)
  if (i >= 0) pickedTopics.value.splice(i, 1)
  else pickedTopics.value.push(topic)
  cardsShown.value = 6
}
function pickAllTopics() {
  pickedTopics.value = CARD_TOPICS.map(t => t.title)
  cardsShown.value = 6
}
function clearTopics() {
  pickedTopics.value = []
  cardsShown.value = 6
}

// Navbar platform picker. `target` is any platform (what "Add" signs in to);
// `platform` is the chat app whose look the page previews (.lp-pf-* classes
// and the .lp-v-s / .lp-v-t / .lp-v-g text spans). Picking a learning
// platform keeps the last chat preview.
const PLATFORM_KEY = 'aidl-v2-pf'
const platform = ref<Platform>('slack')
try {
  const saved = localStorage.getItem(PLATFORM_KEY)
  if (saved === 'teams' || saved === 'gchat') platform.value = saved
} catch (e) {}

function setPlatform(p: Platform) {
  platform.value = p
  try { localStorage.setItem(PLATFORM_KEY, p) } catch (e) {}
}

const target = ref<PlatformId>(loadSavedPlatform(platform.value))
if (isChatPlatform(target.value)) platform.value = target.value
watch(target, (id) => {
  savePlatform(id)
  if (isChatPlatform(id)) setPlatform(id)
})

// "Add to …" — the navbar picker, the "Where it runs" cards and the bottom
// CTA all use the same organization sign-in (lib/platforms.ts).
function addTo(p: PlatformId) {
  return addToPlatform(p)
}

// "Sign up ▾" in the navbar: remember the platform (the page previews it), then sign up there.
function signUp(p: PlatformId) {
  target.value = p
  return addTo(p)
}

const heroSteps = [
  { title: 'AI policy', note: 'Approved · v1', state: 'done' },
  { title: 'Add admins', note: '2 admins', state: 'done' },
  { title: 'Add team', note: '3 free seats', state: 'now', action: 'Add people' },
  { title: 'Approve cards', note: '3 starter cards waiting', state: 'lock' },
  { title: 'Start', note: 'Needs starter cards approved', state: 'lock' },
  { title: 'Licences & cards', note: '', state: 'lock' },
]

// Steppers: t/s = tab title/subtitle, h/w = heading/why, m = mock message
// markup, f = facts. All static HTML, rendered with v-html.
interface Step { t: string; s: string; h: string; w: string; m: string; f?: string[] }

function B(t: string, p?: number) {
  return '<span class="lp-sb' + (p ? ' lp-pri' : '') + '">' + t + '</span>'
}
// One row of the "Add a policy card" picker: emoji, topic, point no., status, Choose/Edit
function PC(e: string, t: string, n: number, sub: string, sent?: number) {
  return '<div class="lp-pc"><span><b>' + e + ' ' + t + '</b> <i>&middot; point ' + n + '</i><small>' + sub + '</small></span>' + B(sent ? 'Edit' : 'Choose', sent ? 0 : 1) + '</div>'
}

const ADMIN: Step[] = [
{t:'AI policy',s:'One policy card at a time',h:'Build your AI policy one card at a time',w:'14 short topics, about a minute each. Each topic is one short card your team agrees to &mdash; send as many as you like, in any order.',
 m:'<div class="lp-card"><p class="lp-ct">Add a policy card</p><div class="lp-aupb"><div class="lp-aupb-r"><b>AI POLICY</b><span>2 OF 14 SENT</span></div><div class="lp-aupb-r"><span>PICK ONE TOPIC &middot; ABOUT 1 MINUTE</span><span class="lp-aupb-org">NORTHWIND</span></div><div class="lp-aupb-bar lp-aupb-14"><i></i><i class="lp-on"></i><i class="lp-on"></i>'+'<i></i>'.repeat(11)+'</div></div><div class="lp-pcl">'+PC('&#128241;','Personal devices (BYOD)',1,'1 question')+PC('&#128064;','Monitoring',2,'<span class="lp-ok">&#10003;</span> Sent &middot; 1 agreed',1)+'<p class="lp-cs" style="margin:8px 0 0">+ 12 more topics &middot; email &amp; chat, working remotely, leaving the company&hellip;</p></div><div class="lp-btns" style="margin-top:12px">'+B('&#128228; Upload your own AUP instead')+B('&#127963;&#65039; Your regulators')+'</div></div><div class="lp-card"><p class="lp-ct">&#9989; 1 &middot; Your AI policy <span style="font-weight:400;color:#616061">&middot; 2 of 14 policy cards approved</span></p><div class="lp-row">&#9989; &#128064; <span><b>Monitoring</b> <span style="color:#616061">&middot; approved &middot; goes out when you start</span></span></div><div class="lp-row">&#9989; &#128450;&#65039; <span><b>Privacy on company devices</b> <span style="color:#616061">&middot; approved &middot; goes out when you start</span></span></div><p class="lp-cs" style="margin:8px 0 10px">9 of 9 AI apps approved</p><div class="lp-btns">'+B('&#128204; Add a policy card',1)+B('&#128228; Upload your own AUP')+B('&#127963;&#65039; Your regulators')+B('&#128196; View policy')+B('&#129302; AI apps')+B('&#128187; IT apps')+'</div></div>',
 f:['Choose a topic to write its card; Edit any card you already sent','Already have a policy? Upload your own AUP instead','Your regulators shows the rules that apply to your company','AI apps and IT apps lists show what is allowed or blocked, and what data each may use']},
{t:'Add admins',s:'Optional &middot; scoped rights',h:'Co-admins with only the keys they need',w:'Pick a person and tick what they may do. They join the channel and get their own Admin Center showing only those rights.',
 m:'<div class="lp-card"><p class="lp-ct">Add another admin &middot; Dan Okafor</p><p class="lp-cs">Permissions (optional)</p><div class="lp-perms"><span class="lp-perm lp-on"><b>Approve Apps</b> &mdash; change the AI / IT app lists</span><span class="lp-perm lp-on"><b>Access Cards</b> &mdash; view and send reference cards</span><span class="lp-perm"><b>Request New Cards</b> &mdash; request new awareness cards for review</span><span class="lp-perm"><b>Manage admins</b> &mdash; add, edit and remove admins</span><span class="lp-perm"><b>Manage plan &amp; billing</b> &mdash; upgrade the plan</span><span class="lp-perm lp-on"><b>Approve cards</b> &mdash; approve the cards sent to the team</span></div><p class="lp-cs" style="margin:10px 0 0">You can only give the permissions you have yourself. &middot; 5 of 50 admin seats used</p><div class="lp-btns" style="margin-top:12px">'+B('Send Admin Invite',1)+'</div></div>',
 f:['Edit or Remove next to any admin','A removed admin is taken out of AIDL completely','The Master admin can never be removed']},
{t:'Add team',s:'Invite up to your seats',h:'Bring people into #aidl',w:'AIDL lists Slack people not yet in the channel. Select some or all &mdash; never more than your free seats.',
 m:'<div class="lp-card"><p class="lp-ct">Add your team</p><p class="lp-cs">Pick the people who should earn an AI licence</p><div class="lp-row"><span class="lp-chip">&#9989; Select all people (4)</span></div><div class="lp-row"><span class="lp-chip lp-on">Aisha Khan</span></div><div class="lp-row"><span class="lp-chip lp-on">Marcus Webb</span></div><div class="lp-row"><span class="lp-chip lp-on">Lena Fischer</span></div><div class="lp-row"><span class="lp-chip">Sam Ortiz</span></div><p class="lp-cs" style="margin:10px 0 0">3 seats left on your Trial plan (2 of 5 used)</p><div class="lp-btns" style="margin-top:10px">'+B('Add people',1)+'</div></div>',
 f:['Each person gets an AIDL account and a private Welcome message','If AIDL can&rsquo;t message someone, you get a private warning','Plan full? Anyone added to the channel is taken out again, and told why']},
{t:'Approve cards',s:'Nothing goes out unapproved',h:'You decide every card that reaches the team',w:'Start with the 3 onboarding cards, then work through the awareness cards month by month. Preview every card exactly as your team will see it.',
 m:'<div class="lp-card"><p class="lp-ct">Onboarding cards</p><div class="lp-row">AI Acceptable Use Policy<span class="lp-r"><span class="lp-st-tag lp-g">APPROVED</span></span></div><div class="lp-row">Traffic Light Check<span class="lp-r"><span class="lp-st-tag lp-g">APPROVED</span></span></div><div class="lp-row">The Highway Code<span class="lp-r">'+B('Preview')+' '+B('Approve',1)+'</span></div></div><div class="lp-card"><p class="lp-ct">Awareness cards &middot; Month 2 of 12</p><p class="lp-cs">Cards 9&ndash;16 &middot; each card: Preview, Approve, Skip or Swap</p><div class="lp-btns">'+B('Approve month 2',1)+B('&larr; Month 1')+B('Month 3 &rarr;')+'</div></div>',
 f:['Approve all, a month, or card by card &mdash; Preview, Approve, Skip or Swap','A late approval never blocks the team: the next approved card goes instead','Approvers are warned before approved cards run out','See most and least read, and % who tapped Got it']},
{t:'Start',s:'One button for everyone',h:'Press Start, and everyone gets their Welcome',w:'Unlocks once your team is added and the 3 onboarding cards are approved. People who join later start automatically.',
 m:'<div class="lp-card"><p class="lp-ct">Ready to start</p><p class="lp-cs">12 people in #aidl</p><div class="lp-btns">'+B('Start for 12',1)+'</div></div><div class="lp-card"><p class="lp-ct">Progress</p><div class="lp-row">Agreed to the policy<span class="lp-r">8 of 12</span></div><div class="lp-bar2"><i style="width:67%"></i></div><div class="lp-row">Licensed<span class="lp-r">5 of 12</span></div><div class="lp-bar2"><i style="width:42%"></i></div><div class="lp-btns" style="margin-top:10px">'+B('Remind people who haven&rsquo;t finished')+'</div></div>',
 f:['A reminder re-sends each person the exact card they&rsquo;re stuck on','Changed the policy? Approve the new version, then Send new version so everyone agrees again']},
{t:'Licences &amp; cards',s:'Coverage you can prove',h:'Who is licensed, who has read what',w:'Licensed counts, people waiting for a seat, and this month&rsquo;s card reads &mdash; in the same message.',
 m:'<div class="lp-card"><div class="lp-row"><b>Cards acknowledged this month</b><span class="lp-r"><b style="color:#1d1c1d;font-size:15px">81%</b></span></div><div class="lp-row">Licensed<span class="lp-r"><span class="lp-st-tag lp-g">9 of 12</span></span></div><div class="lp-row">Waiting for a seat<span class="lp-r"><span class="lp-st-tag lp-a">1</span></span></div><div class="lp-row">Last week<span class="lp-r">24 sent &middot; 20 acknowledged</span></div><div class="lp-btns" style="margin-top:10px">'+B('View team progress',1)+B('Export coverage')+B('Acknowledgement alerts')+'</div></div><div class="lp-card"><p class="lp-ct">Overdue &middot; reminded 3+ days ago</p><div class="lp-row">Sam Ortiz &middot; Card 7<span class="lp-r">'+B('Remind')+'</span></div><div class="lp-row">Lena Fischer &middot; Card 6<span class="lp-r">&#9989; Reminded by an admin</span></div></div>',
 f:['Export coverage as CSV &mdash; a copy also arrives by message','Remind tells the person the admin asked','Alerts: none, one a day, or every Got it &mdash; plus late-person alerts']}
];
const USER: Step[] = [
{t:'Welcome',s:'About 10 minutes',h:'&ldquo;Hi Your Name, welcome to your AI Driving Licence&rdquo;',w:'A private message with the three steps ahead. If the admin hasn&rsquo;t started yet, it says the first card arrives soon.',
 m:'<div class="lp-card"><p class="lp-ct">Welcome to your AI Driving Licence</p><p class="lp-cs">About 10 minutes &middot; 3 cards</p><div class="lp-row">1 &middot; AI policy</div><div class="lp-row">2 &middot; Traffic Light</div><div class="lp-row">3 &middot; Highway Code</div><div class="lp-btns" style="margin-top:10px">'+B('Let&rsquo;s go',1)+'</div></div>'},
{t:'AI policy',s:'Card 1 of 3 &middot; 14 points',h:'Agree to the policy, point by point',w:'Each point is a picture in the same message, with a progress bar. One tap per point.',
 m:'<div class="lp-card"><p class="lp-ct">Card 1 of 3 &middot; AI policy</p><p class="lp-cs">Point 6 of 14 &middot; Only use approved apps</p><div class="lp-bar2"><i style="width:43%"></i></div><div class="lp-btns" style="margin-top:10px">'+B('I agree to point 6',1)+'</div></div><div class="lp-card"><p class="lp-ct"><span class="lp-ok">&#10003;</span> I agreed to all 14 points</p><p class="lp-cs" style="margin:0">Card turns green &middot; AGREED</p></div>'},
{t:'Traffic Light',s:'Card 2 of 3',h:'What&rsquo;s safe to share with AI',w:'Three colours, one decision before every prompt.',
 m:'<div class="lp-card"><p class="lp-ct">Card 2 of 3 &middot; Traffic Light</p><div class="lp-tl" style="margin:8px 0 12px"><div class="lp-g"><b>Green</b>Safe to share</div><div class="lp-a"><b>Amber</b>Be careful</div><div class="lp-r"><b>Red</b>Never share with AI</div></div><div class="lp-btns">'+B('Got it. Next: The Highway Code &rarr;',1)+'</div></div>'},
{t:'Highway Code',s:'Card 3 of 3 &middot; 5 rules',h:'The five everyday rules',w:'The rules every new driver follows when using AI at work.',
 m:'<div class="lp-card"><p class="lp-ct">Card 3 of 3 &middot; Highway Code</p><p class="lp-cs">5 everyday rules for using AI</p><div class="lp-bar2"><i style="width:100%"></i></div><div class="lp-btns" style="margin-top:10px">'+B('Got it. Get my licence',1)+'</div></div><div class="lp-card"><p class="lp-ct">Your next card is on its way</p><p class="lp-cs" style="margin:0">Shown if the admin hasn&rsquo;t approved the next card yet &mdash; it arrives by itself.</p></div>'},
{t:'Avatar',s:'One quick step',h:'Create your avatar',w:'It goes on your licence. Make it from the Welcome message or after the cards &mdash; your licence arrives as soon as it&rsquo;s saved.',
 m:'<div class="lp-card" style="display:flex;gap:14px;align-items:center"><img class="lp-lic-av" style="flex:none" src="'+licenceAvatar+'" alt="" /><div><p class="lp-ct">Create my avatar</p><p class="lp-cs">Shown on your licence</p><div class="lp-btns">'+B('Create my avatar',1)+'</div></div></div><div class="lp-card"><p class="lp-ct">Almost there</p><p class="lp-cs" style="margin:0">No free seat? The licence is issued as soon as one opens.</p></div>'},
{t:'Licence',s:'Valid for your plan: 7 days on Trial, 1 year paid',h:'&ldquo;You&rsquo;re road-ready!&rdquo;',w:'Name, avatar, licence number, company and logo &mdash; ready to download or post. The same message says when your next card arrives.',
 m:'<div class="lp-card"><p class="lp-ct">&#127881; You&rsquo;re road-ready, Your Name!</p><p class="lp-cs">All three cards done and the policy agreed &middot; <b style="color:#1a7f37">ISSUED</b> &middot; valid till <b>22 October 2027</b></p><div class="lp-lic-img">'+licenceSvg({name:'Your Name',org:'YOUR ORG NAME',number:'AIDL-4417-0932',issued:'22/10/2026',expires:'22/10/2027',logo:aidlLogo,avatar:licenceAvatar})+'</div><div class="lp-row" style="margin-top:10px">&#9989; Northwind AUP agreed &middot; &#9989; Traffic Light Check &middot; &#9989; The Highway Code</div><p class="lp-cs" style="margin:6px 0 0">&#128467;&#65039; Your next card arrives <b>Tuesday, 27 October</b>.</p><div class="lp-btns" style="margin-top:12px">'+B('Download licence',1)+B('Share')+B('Share on LinkedIn')+B('☰ Menu')+'</div></div>'}
];

const adminStep = ref(0)
const userStep = ref(0)
const adminCur = computed(() => ADMIN[adminStep.value]!)
const userCur = computed(() => USER[userStep.value]!)
</script>

<style>
/* Landing page — "AI Driving Licence v2" design. Every class is prefixed
   lp- so the global portal / classic-site stylesheets can't leak in. */
.lp-root{--cream:#f5ecd2;--cream-2:#f0e3bd;--cream-3:#e6d8a8;--asphalt:#14140f;--asphalt-2:#1f1e16;--yellow:#ffcc00;--amber:#ff9d00;--red:#e23a2e;--green:#2ec866;--green-ink:#0d6b38;--sky:#6fb3e0;--ink:#14140f;--muted:#5f5843;--line:#d8c98f}
:where(.lp-root),:where(.lp-root) *,:where(.lp-root) *::before,:where(.lp-root) *::after{box-sizing:border-box}
.lp-root{min-height:100vh;background:var(--cream);color:var(--ink);font-family:"Space Grotesk",system-ui,sans-serif}
.lp-root{overflow-x:clip}
:where(.lp-root) a{color:var(--ink)}
:where(.lp-root) a:hover{color:var(--red)}
.lp-wrap{max-width:1320px;margin:0 auto;padding:0 48px}
.lp-d{font-family:"Bungee",sans-serif;font-weight:400;letter-spacing:.01em}
.lp-m{font-family:"JetBrains Mono",monospace}
.lp-btn{display:inline-flex;align-items:center;gap:10px;padding:13px 22px;background:var(--ink);color:var(--cream);border:3px solid var(--ink);font-family:"Bungee",sans-serif;font-size:14px;text-decoration:none;box-shadow:4px 4px 0 var(--yellow);transition:transform .12s,box-shadow .12s;cursor:pointer}
.lp-btn:hover{transform:translate(-2px,-2px);box-shadow:6px 6px 0 var(--yellow);color:var(--cream)}
.lp-btn.lp-y{background:var(--yellow);color:var(--ink);box-shadow:4px 4px 0 var(--ink)}
.lp-btn.lp-y:hover{box-shadow:6px 6px 0 var(--ink);color:var(--ink)}
.lp-btn.lp-ghost{background:transparent;color:var(--ink);box-shadow:none}
.lp-btn.lp-ghost:hover{background:var(--cream-2)}
.lp-eb{display:inline-block;font-family:"JetBrains Mono",monospace;font-size:12px;letter-spacing:.16em;background:var(--ink);color:var(--yellow);padding:6px 11px;margin-bottom:18px}
.lp-h2{font-family:"Bungee",sans-serif;font-weight:400;font-size:clamp(34px,4.6vw,60px);line-height:1;margin:0 0 16px;text-wrap:balance}
.lp-lede{font-size:19px;line-height:1.55;max-width:62ch;margin:0;text-wrap:pretty}
.lp-band{padding:110px 0;border-bottom:4px solid var(--ink)}
.lp-band.lp-dark{background:var(--asphalt);color:var(--cream)}
.lp-band.lp-dark .lp-eb{background:var(--yellow);color:var(--ink)}
.lp-band.lp-dark a{color:var(--yellow)}
/* NAV */
.lp-nav{position:sticky;top:0;z-index:50;background:var(--cream);border-bottom:3px solid var(--ink)}
.lp-nav-in{display:flex;align-items:center;gap:30px;height:74px}
.lp-brand{display:flex;align-items:center;gap:11px;font-family:"Bungee",sans-serif;font-size:20px;text-decoration:none;color:var(--ink)}
.lp-bm{width:46px;height:46px;display:block;object-fit:contain;flex:none}
.lp-nl{display:flex;gap:26px}
.lp-nl a{text-decoration:none;font-weight:600;font-size:15px;white-space:nowrap}
.lp-nl a.lp-active{color:var(--red);text-decoration:underline;text-decoration-thickness:3px;text-underline-offset:6px}
.lp-ncta{margin-left:auto;display:flex;gap:12px;align-items:center}
.lp-ncta .lp-btn{padding:9px 14px;font-size:12px;gap:8px;white-space:nowrap;box-shadow:3px 3px 0 var(--ink)}
.lp-ncta .lp-btn:hover{box-shadow:5px 5px 0 var(--ink)}
.lp-burger{display:none;flex:none;width:44px;height:44px;padding:0;background:var(--yellow);border:3px solid var(--ink);box-shadow:3px 3px 0 var(--ink);cursor:pointer;flex-direction:column;align-items:center;justify-content:center;gap:5px}
.lp-burger i{display:block;width:20px;height:3px;background:var(--ink);transition:transform .15s,opacity .15s}
.lp-burger.lp-open{background:var(--ink)}
.lp-burger.lp-open i{background:var(--yellow)}
.lp-burger.lp-open i:nth-child(1){transform:translateY(8px) rotate(45deg)}
.lp-burger.lp-open i:nth-child(2){opacity:0}
.lp-burger.lp-open i:nth-child(3){transform:translateY(-8px) rotate(-45deg)}
.lp-mnav{position:absolute;left:0;right:0;top:100%;background:var(--cream);border-top:3px solid var(--ink);border-bottom:4px solid var(--ink);box-shadow:0 8px 0 rgba(20,20,15,.15);max-height:calc(100vh - 74px);overflow-y:auto}
.lp-mnav .lp-wrap{display:flex;flex-direction:column;padding-top:8px;padding-bottom:12px}
.lp-mnav a{display:block;padding:14px 0;font-family:"Bungee",sans-serif;font-size:17px;text-decoration:none;border-bottom:2px dashed var(--line)}
.lp-mnav a:last-child{border-bottom:0}
.lp-mnav a.lp-active{color:var(--red)}
.lp-mnav a.lp-active::before{content:"▶ ";font-size:12px;vertical-align:2px}
@media(min-width:1241px){.lp-mnav{display:none!important}}
@media(max-width:1240px){.lp-nl{display:none}.lp-burger{display:flex}}
@media(min-width:1241px) and (max-width:1400px){.lp-nav-in{gap:22px}.lp-nl{gap:18px}.lp-nl a{font-size:14px}}
/* Schools / Hospitals landing pages: two small buttons in the bar, inside the menu on smaller screens */
.lp-seg{display:flex;gap:8px;flex:none}
.lp-seg-btn{display:inline-flex;align-items:center;padding:7px 12px;background:var(--cream);color:var(--ink);border:2px solid var(--ink);box-shadow:2px 2px 0 var(--ink);font-family:"Bungee",sans-serif;font-size:11px;letter-spacing:.02em;text-decoration:none;cursor:pointer;justify-content:center;white-space:nowrap;transition:transform .12s,box-shadow .12s}
.lp-seg-btn:hover{transform:translate(-1px,-1px);box-shadow:3px 3px 0 var(--ink);background:var(--yellow);color:var(--ink)}
.lp-mseg{display:flex;gap:10px;padding:14px 0 4px}
.lp-mnav .lp-mseg .lp-seg-btn{flex:1;text-align:center;padding:12px;font-size:14px;border-bottom:2px solid var(--ink)}
@media(min-width:1241px) and (max-width:1400px){.lp-seg{gap:6px}.lp-seg-btn{padding:6px 9px;font-size:10px}}
@media(max-width:1240px){.lp-seg{display:none}}
/* HERO / WINDSHIELD */
.lp-hero{position:relative;height:880px;overflow:hidden;background:linear-gradient(180deg,#98c8eb 0%,#c8e0f0 45%,#e9d398 60%,#c98c4a 75%,#4a3a25 100%);border-bottom:6px solid var(--ink)}
.lp-sun{position:absolute;left:50%;top:38%;transform:translate(-50%,-50%);width:220px;height:220px;border-radius:50%;background:radial-gradient(circle,#ffdd55 0%,#ff9d00 60%,transparent 70%);filter:blur(2px)}
.lp-cloud{position:absolute;background:var(--cream);border:3px solid var(--ink);border-radius:40px;animation:lp-drift 40s linear infinite alternate}
.lp-cloud.lp-c1{width:120px;height:40px;top:80px;left:12%}
.lp-cloud.lp-c2{width:90px;height:30px;top:140px;left:70%;animation-duration:52s}
.lp-cloud.lp-c3{width:160px;height:44px;top:60px;left:60%;animation-duration:64s}
@keyframes lp-drift{to{transform:translateX(60px)}}
.lp-mtn{position:absolute;bottom:38%;width:0;height:0;border-style:solid}
.lp-mtn.lp-m1{left:8%;border-width:0 90px 80px 90px;border-color:transparent transparent #6e5a3a transparent}
.lp-mtn.lp-m2{left:22%;border-width:0 120px 110px 120px;border-color:transparent transparent #5a4830 transparent}
.lp-mtn.lp-m3{right:12%;border-width:0 140px 130px 140px;border-color:transparent transparent #6e5a3a transparent}
.lp-road{position:absolute;left:50%;bottom:0;transform:translateX(-50%);width:100%;height:55%;background:var(--asphalt);clip-path:polygon(38% 0,62% 0,100% 100%,0% 100%)}
.lp-road-dash{position:absolute;left:0;right:0;bottom:0;height:55%;pointer-events:none}
.lp-road-dash svg{width:100%;height:100%;overflow:visible}
.lp-dash-stroke{stroke:#f6f1de;stroke-width:14;stroke-dasharray:36 44;stroke-linecap:square;fill:none;animation:lp-dashmove 1.8s linear infinite}
@keyframes lp-dashmove{from{stroke-dashoffset:0}to{stroke-dashoffset:-80}}
.lp-road-sign{position:absolute;display:flex;flex-direction:column;align-items:center}
.lp-road-sign .lp-post{width:5px;background:#6b5b3e;height:60px}
.lp-road-sign .lp-plate{background:var(--yellow);color:var(--ink);border:4px solid var(--ink);padding:10px 14px;font-family:"Bungee",sans-serif;font-size:13px;box-shadow:4px 4px 0 rgba(0,0,0,.4);text-align:center;line-height:1.05}
.lp-road-sign .lp-plate.lp-diamond{width:100px;height:100px;transform:rotate(45deg);display:grid;place-items:center;padding:0}
.lp-road-sign .lp-plate.lp-diamond>span{display:block;transform:rotate(-45deg);font-size:11px}
.lp-road-sign .lp-plate.lp-round{border-radius:50%;width:84px;height:84px;display:grid;place-items:center;padding:0}
.lp-road-sign .lp-plate.lp-green{background:var(--green)}
.lp-road-sign .lp-plate.lp-red{background:var(--red);color:var(--cream)}
.lp-road-sign .lp-plate.lp-white{background:var(--cream)}
.lp-rs-1{left:6%;bottom:30%}
.lp-rs-1 .lp-post{height:80px}
.lp-rs-2{right:7%;bottom:26%}
.lp-rs-2 .lp-post{height:100px}
.lp-rs-3{left:16%;bottom:18%}
.lp-rs-3 .lp-post{height:110px}
.lp-rs-4{right:18%;bottom:14%}
.lp-rs-4 .lp-post{height:130px}
.lp-hero-headline{position:absolute;left:50%;top:96px;transform:translateX(-50%);text-align:center;z-index:9;width:min(1100px,92%)}
.lp-hero-eyebrow{display:inline-flex;align-items:center;gap:10px;background:var(--ink);color:var(--yellow);padding:8px 18px;font-family:"Bungee",sans-serif;font-size:13px;border:3px solid var(--ink);box-shadow:4px 4px 0 var(--red);margin-bottom:22px}
.lp-hero-eyebrow .lp-blink{width:10px;height:10px;border-radius:50%;background:var(--red);animation:lp-blink 1s steps(2) infinite}
@keyframes lp-blink{50%{opacity:.15}}
.lp-hero-title{font-family:"Bungee",sans-serif;font-weight:400;font-size:clamp(56px,9vw,132px);line-height:.92;color:var(--ink);text-shadow:6px 6px 0 var(--yellow);margin:0}
.lp-hero-title .lp-l2{display:block;color:var(--red);text-shadow:6px 6px 0 var(--ink)}
.lp-hero-sub{margin-top:24px;font-size:19px;line-height:1.5;max-width:640px;color:var(--ink);font-weight:500;background:rgba(245,236,210,.82);padding:10px 18px;border:2px solid var(--ink);display:inline-block;text-wrap:pretty}
.lp-dashboard{position:absolute;left:0;right:0;bottom:0;height:280px;z-index:8}
.lp-dash-bg{position:absolute;inset:0;background:linear-gradient(180deg,#2a2820 0%,#14140f 60%,#0a0a07 100%);clip-path:polygon(0 30%,12% 12%,88% 12%,100% 30%,100% 100%,0 100%);border-top:4px solid var(--ink)}
.lp-dash-inner{position:absolute;inset:0;display:grid;grid-template-columns:1fr auto 1fr;align-items:center;padding:70px 80px 30px;color:var(--cream)}
.lp-gauge-cluster{display:flex;gap:30px;align-items:center}
.lp-gauge{width:110px;height:110px;border-radius:50%;background:radial-gradient(circle at 50% 50%,#1e1c16,#0a0a07 70%);border:4px solid #3a3528;position:relative;box-shadow:inset 0 0 18px rgba(0,0,0,.7)}
.lp-gauge .lp-tick{position:absolute;left:50%;top:6px;width:2px;height:8px;background:var(--cream-2);opacity:.6;transform-origin:50% 49px}
.lp-gauge .lp-needle{position:absolute;left:50%;bottom:50%;width:3px;height:42px;background:var(--red);transform-origin:50% 100%;transform:translateX(-50%) rotate(35deg);border-radius:2px;animation:lp-needle 3.2s ease-in-out infinite alternate}
.lp-gauge.lp-lvl .lp-needle{background:var(--green);animation-duration:4.4s}
@keyframes lp-needle{from{transform:translateX(-50%) rotate(-40deg)}to{transform:translateX(-50%) rotate(55deg)}}
.lp-gauge .lp-center{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:14px;height:14px;border-radius:50%;background:var(--yellow);border:2px solid var(--ink)}
.lp-gauge .lp-label{position:absolute;left:50%;bottom:-22px;transform:translateX(-50%);font-family:"JetBrains Mono",monospace;font-size:10px;color:var(--cream-2);white-space:nowrap}
.lp-wheel{width:320px;height:320px;border-radius:50%;border:22px solid var(--yellow);background:radial-gradient(circle at 50% 50%,transparent 0 70px,var(--ink) 71px 75px,transparent 76px);position:relative;box-shadow:0 -10px 30px rgba(0,0,0,.5),0 0 0 4px var(--ink),inset 0 0 0 4px var(--ink),inset 0 0 22px rgba(0,0,0,.45);margin-top:-120px;animation:lp-steer 6s ease-in-out infinite}
.lp-wheel-stitch{position:absolute;inset:-12px;border-radius:50%;border:2px dashed rgba(20,20,15,.45);pointer-events:none}
@keyframes lp-steer{0%,100%{transform:rotate(-6deg)}50%{transform:rotate(6deg)}}
.lp-wheel::before,.lp-wheel::after{content:"";position:absolute;left:50%;top:50%;background:var(--cream);border:3px solid var(--ink);transform:translate(-50%,-50%);border-radius:8px;box-shadow:0 3px 0 rgba(0,0,0,.35)}
.lp-wheel::before{width:20px;height:204px}
.lp-wheel::after{width:204px;height:20px}
.lp-wheel-hub{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:116px;height:116px;border-radius:50%;background:var(--ink);border:3px solid var(--cream);display:grid;place-items:center;box-shadow:0 0 0 3px var(--ink),0 6px 14px rgba(0,0,0,.5);z-index:2}
.lp-wheel-hub-inner{width:94px;height:94px;border-radius:50%;background:var(--yellow);border:3px solid var(--ink);display:grid;place-items:center;overflow:hidden}
.lp-wheel-hub-inner img{width:100%;height:100%;object-fit:contain;display:block;transform:scale(1.12)}
.lp-infotainment{background:#0a0a07;border:3px solid #3a3528;border-radius:10px;padding:16px 18px;color:var(--green);font-family:"JetBrains Mono",monospace;width:290px;margin-left:auto;box-shadow:inset 0 0 20px rgba(0,0,0,.8)}
.lp-infotainment .lp-row{display:flex;justify-content:space-between;font-size:11px;color:var(--cream-2)}
.lp-infotainment .lp-big{font-family:"Bungee",sans-serif;color:var(--yellow);font-size:20px;margin:6px 0 8px}
.lp-infotainment .lp-bar{height:8px;background:#2a2820;border-radius:4px;overflow:hidden;margin-top:10px}
.lp-infotainment .lp-bar>i{display:block;height:100%;width:33%;background:var(--green);animation:lp-fill 6s ease-in-out infinite alternate}
@keyframes lp-fill{to{width:83%}}
.lp-hcta{display:flex;gap:14px;flex-wrap:wrap}
.lp-acp{display:grid;grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr);gap:56px;align-items:center}
.lp-hstats{display:flex;border:3px solid var(--ink);background:var(--cream);box-shadow:5px 5px 0 var(--ink);width:fit-content;max-width:100%;flex-wrap:wrap;margin-top:26px}
.lp-hstats div{padding:12px 18px;border-right:3px solid var(--ink)}
.lp-hstats div:last-child{border-right:0}
.lp-hstats b{display:block;font-family:"Bungee",sans-serif;font-weight:400;font-size:24px;line-height:1}
.lp-hstats span{font-family:"JetBrains Mono",monospace;font-size:10.5px;letter-spacing:.1em;color:var(--muted)}
@media(max-width:1000px){.lp-rs-3,.lp-rs-4{display:none}.lp-dash-inner{grid-template-columns:1fr auto 1fr;padding:70px 24px 30px}.lp-infotainment{width:220px}.lp-wheel{width:200px;height:200px;margin-top:-60px}.lp-acp{grid-template-columns:1fr}}
@media(max-width:640px){.lp-hero{height:820px}.lp-rs-1,.lp-rs-2,.lp-infotainment,.lp-gauge-cluster{display:none}.lp-dash-inner{grid-template-columns:1fr;justify-items:center}.lp-wheel{margin:-15px auto 0}.lp-hero-sub{font-size:16px}}
/* SLACK WINDOW MOCK */
.lp-win{background:#fff;border:3px solid var(--ink);box-shadow:10px 10px 0 var(--ink);display:grid;grid-template-columns:150px minmax(0,1fr);min-height:520px;font-size:13.5px;color:#1d1c1d}
.lp-win-sb{background:#3f0e40;color:#cfc3cf;padding:14px 0;font-size:13px}
.lp-win-sb .lp-ws{color:#fff;font-weight:700;padding:0 14px 12px;border-bottom:1px solid rgba(255,255,255,.12);margin-bottom:10px}
.lp-win-sb .lp-ch{padding:4px 14px}
.lp-win-sb .lp-ch.lp-on{background:#1164a3;color:#fff;font-weight:700}
.lp-win-sb .lp-sec{padding:12px 14px 4px;font-size:11px;opacity:.7}
.lp-win-main{display:flex;flex-direction:column;min-width:0}
.lp-win-top{border-bottom:1px solid #e2e2e2;padding:11px 16px;font-weight:800;display:flex;align-items:center;gap:8px}
.lp-win-top small{font-weight:400;color:#616061;font-size:12px}
.lp-win-top .lp-pin{margin-left:auto;font-family:"JetBrains Mono",monospace;font-size:10px;letter-spacing:.08em;background:#fff6cc;border:1px solid #e8d16a;padding:2px 6px;color:#5c4b00}
.lp-msg{padding:16px;display:flex;gap:10px}
.lp-av{width:36px;height:36px;flex:none;border-radius:6px;background:var(--yellow);border:2px solid var(--ink);display:grid;place-items:center;font-family:"Bungee",sans-serif;font-size:12px;color:var(--ink)}
.lp-mh{display:flex;gap:7px;align-items:center;margin-bottom:6px}
.lp-mh strong{font-weight:800}
.lp-app{font-size:9.5px;font-weight:700;background:#e8e8e8;color:#616061;padding:1px 4px;border-radius:2px}
.lp-mt{font-size:11.5px;color:#616061}
.lp-ac{border:1px solid #e2e2e2;border-radius:8px;overflow:hidden}
.lp-ac-hd{background:var(--asphalt);color:var(--cream);padding:12px 14px;display:flex;align-items:center;gap:10px}
.lp-ac-hd .lp-d{font-size:14px;color:var(--yellow)}
.lp-ac-hd .lp-m{font-size:10px;letter-spacing:.08em;margin-left:auto;opacity:.8}
.lp-ac-plan{padding:10px 14px;background:#fafafa;border-bottom:1px solid #eee;font-size:12px;color:#454245;display:flex;gap:14px;flex-wrap:wrap}
.lp-ac-plan b{color:#1d1c1d}
.lp-prog{padding:10px 14px 4px}
.lp-prog .lp-bar{height:8px;background:#eee;border-radius:4px;overflow:hidden}
.lp-prog .lp-bar i{display:block;height:100%;background:var(--green);width:33%}
.lp-prog .lp-lb{font-size:11.5px;color:#616061;margin-top:6px}
.lp-steps{padding:4px 14px 12px}
.lp-st{display:flex;align-items:center;gap:10px;padding:8px 0;border-bottom:1px solid #f1f1f1}
.lp-st:last-child{border-bottom:0}
.lp-st .lp-dot{width:20px;height:20px;flex:none;border-radius:50%;border:2px solid #c9c9c9;display:grid;place-items:center;font-size:11px;font-weight:800;color:#fff}
.lp-st.lp-done .lp-dot{background:var(--green-ink);border-color:var(--green-ink)}
.lp-st.lp-now .lp-dot{border-color:#1264a3;background:#fff;color:#1264a3}
.lp-st.lp-lock{color:#9b9b9b}
.lp-st .lp-tx{flex:1;min-width:0}
.lp-st .lp-tx small{display:block;font-size:11.5px;color:#616061}
.lp-sb{font-size:12px;font-weight:700;padding:5px 10px;border-radius:4px;border:1px solid rgba(29,28,29,.3);background:#fff;color:#1d1c1d;white-space:nowrap}
.lp-sb.lp-pri{background:#007a5a;border-color:#007a5a;color:#fff}
/* MARQUEE */
.lp-mq{background:var(--yellow);border-bottom:4px solid var(--ink);overflow:hidden;white-space:nowrap}
.lp-mq-t{display:inline-flex;gap:36px;padding:15px 0;animation:lp-mq 38s linear infinite;font-family:"Bungee",sans-serif;font-size:17px}
.lp-mq-t i{font-style:normal;color:var(--red)}
@keyframes lp-mq{to{transform:translateX(-50%)}}
/* TWO SIDES */
.lp-sides{display:grid;grid-template-columns:1fr 1fr;gap:28px;margin-top:52px}
.lp-side{border:3px solid var(--ink);background:var(--cream-2);box-shadow:7px 7px 0 var(--ink);padding:30px}
.lp-side.lp-k{background:var(--asphalt);color:var(--cream);box-shadow:7px 7px 0 var(--yellow)}
.lp-side .lp-tag{font-family:"JetBrains Mono",monospace;font-size:11px;letter-spacing:.14em;color:var(--muted)}
.lp-side.lp-k .lp-tag{color:var(--yellow)}
.lp-side h3{font-family:"Bungee",sans-serif;font-weight:400;font-size:28px;line-height:1.05;margin:8px 0 12px}
.lp-side p{font-size:16px;line-height:1.55;margin:0 0 18px;text-wrap:pretty}
.lp-side ol{margin:0;padding:0;list-style:none;display:grid;gap:8px;counter-reset:s}
.lp-side li{counter-increment:s;display:flex;gap:12px;align-items:baseline;font-size:15px}
.lp-side li::before{content:counter(s,decimal-leading-zero);font-family:"JetBrains Mono",monospace;font-size:11px;font-weight:700;background:var(--yellow);color:var(--ink);border:2px solid var(--ink);padding:1px 5px;flex:none}
/* STEPPERS */
.lp-stp{display:grid;grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr);gap:44px;margin-top:52px;align-items:start}
.lp-stl{display:grid;gap:10px}
.lp-sbtn{all:unset;cursor:pointer;display:grid;grid-template-columns:56px minmax(0,1fr);gap:16px;align-items:center;border:3px solid var(--ink);background:var(--cream);padding:12px 16px 12px 12px;transition:transform .12s,box-shadow .12s}
.lp-sbtn:hover{transform:translate(-2px,-2px);box-shadow:4px 4px 0 var(--ink)}
.lp-sbtn .lp-n{width:56px;height:56px;display:grid;place-items:center;font-family:"Bungee",sans-serif;font-size:20px;background:var(--cream-2);border:3px solid var(--ink);transform:rotate(45deg) scale(.74)}
.lp-sbtn .lp-n span{transform:rotate(-45deg)}
.lp-sbtn b{font-family:"Bungee",sans-serif;font-weight:400;font-size:17px;display:block}
.lp-sbtn small{font-size:13.5px;color:var(--muted)}
.lp-sbtn[aria-selected="true"]{background:var(--yellow);box-shadow:6px 6px 0 var(--ink);transform:translate(-3px,-3px)}
.lp-sbtn[aria-selected="true"] .lp-n{background:var(--ink);color:var(--yellow)}
.lp-dark .lp-sbtn{background:var(--asphalt-2);border-color:var(--cream);color:var(--cream)}
.lp-dark .lp-sbtn small{color:#cfc49c}
.lp-dark .lp-sbtn .lp-n{background:var(--asphalt);border-color:var(--cream)}
.lp-dark .lp-sbtn:hover{box-shadow:4px 4px 0 var(--yellow)}
.lp-dark .lp-sbtn[aria-selected="true"]{background:var(--yellow);color:var(--ink);border-color:var(--ink);box-shadow:6px 6px 0 var(--cream)}
.lp-dark .lp-sbtn[aria-selected="true"] small{color:var(--ink)}
.lp-dark .lp-sbtn[aria-selected="true"] .lp-n{background:var(--ink);color:var(--yellow);border-color:var(--ink)}
.lp-pane{position:sticky;top:100px}
.lp-det{border:3px solid var(--ink);background:#fff;box-shadow:10px 10px 0 var(--ink);color:#1d1c1d}
.lp-dark .lp-det{box-shadow:10px 10px 0 var(--yellow)}
.lp-det-hd{display:flex;align-items:center;gap:10px;padding:11px 16px;border-bottom:1px solid #e2e2e2;font-weight:800;font-size:14px}
.lp-det-hd .lp-m{margin-left:auto;font-size:10px;letter-spacing:.1em;color:#616061;font-weight:400}
.lp-det-body{padding:18px}
.lp-det-body h4{font-family:"Bungee",sans-serif;font-weight:400;font-size:19px;margin:0 0 6px;color:var(--ink)}
.lp-det-body .lp-why{font-size:14.5px;line-height:1.5;color:#3a3a3a;margin:0 0 14px;text-wrap:pretty}
.lp-card{border:1px solid #e2e2e2;border-radius:8px;padding:14px;background:#fff}
.lp-card+.lp-card{margin-top:10px}
.lp-ct{font-weight:800;font-size:14px;margin:0 0 4px}
.lp-cs{font-size:12.5px;color:#616061;margin:0 0 10px}
.lp-btns{display:flex;gap:7px;flex-wrap:wrap}
.lp-row{display:flex;align-items:center;gap:10px;padding:7px 0;border-bottom:1px solid #f2f2f2;font-size:13px}
.lp-row:last-child{border-bottom:0}
.lp-row .lp-r{margin-left:auto;font-size:12px;color:#616061}
.lp-chips{display:flex;gap:6px;flex-wrap:wrap}
.lp-chip{font-size:12px;border:1px solid #cfcfcf;border-radius:4px;padding:4px 8px;display:flex;gap:6px;align-items:center}
.lp-chip.lp-on{border-color:#007a5a;background:#eaf6f1;color:#00573f;font-weight:700}
.lp-chip.lp-on::before{content:"";width:9px;height:5px;border-left:2px solid currentColor;border-bottom:2px solid currentColor;transform:rotate(-45deg) translateY(-2px)}
/* Add-admin permissions: checkbox list like the Slack "Add another admin" modal */
.lp-perms{display:grid;gap:7px}
.lp-perm{display:flex;gap:8px;align-items:flex-start;font-size:12.5px;line-height:1.35}
.lp-perm::before{content:"";flex:none;width:12px;height:12px;margin-top:1px;border:1.5px solid #8d8d8d;border-radius:3px;background:#fff}
.lp-perm.lp-on::before{border-color:#1264a3;background:#1264a3 url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 12'%3E%3Cpath d='M2.5 6.2 5 8.5l4.5-5' fill='none' stroke='%23fff' stroke-width='1.8'/%3E%3C/svg%3E") center/10px no-repeat}
.lp-root.lp-pf-teams .lp-perm.lp-on::before{border-color:#5b5fc7;background-color:#5b5fc7}
.lp-bar2{height:8px;background:#eee;border-radius:4px;overflow:hidden;margin:6px 0 2px}
.lp-bar2 i{display:block;height:100%;background:var(--green)}
.lp-ok{color:#00573f;font-weight:700}
.lp-no{color:#b3261e;font-weight:700}
.lp-st-tag{font-size:10.5px;font-weight:700;padding:2px 6px;border-radius:3px;background:#f1f1f1;color:#454245}
.lp-st-tag.lp-g{background:#eaf6f1;color:#00573f}
.lp-st-tag.lp-a{background:#fff4d6;color:#7a5600}
.lp-st-tag.lp-r{background:#fdecea;color:#8f1d16}
.lp-facts{margin:16px 0 0;padding:0;list-style:none;display:grid;gap:7px}
.lp-facts li{font-size:13.5px;line-height:1.45;display:flex;gap:9px;color:#3a3a3a}
.lp-facts li::before{content:"";width:8px;height:8px;margin-top:6px;flex:none;background:var(--yellow);border:2px solid var(--ink)}
.lp-tl{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
.lp-tl div{border-radius:6px;padding:10px;font-size:12.5px;line-height:1.35}
.lp-tl b{display:block;font-size:13px;margin-bottom:3px}
.lp-tl .lp-g{background:#e5f6ec;border:1px solid #9fd7b5}
.lp-tl .lp-a{background:#fff4d6;border:1px solid #ebcd7a}
.lp-tl .lp-r{background:#fdecea;border:1px solid #ebaaa4}
/* mini licence */
.lp-lic-av{width:62px;height:62px;border-radius:50%;border:3px solid #f0c14b;background:#3a3020;display:block;object-fit:cover;font-family:"Bungee",sans-serif;font-size:20px;color:#ffcc00}
.lp-lic-img svg{display:block;width:100%;max-width:300px;height:auto}
/* Admin step 1: the AI policy builder popup header */
.lp-aupb{background:#1d1c16;border-radius:8px;padding:12px 14px;color:#f5ecd2;font-family:"JetBrains Mono",monospace;font-size:10px;letter-spacing:.08em}
.lp-aupb-r{display:flex;justify-content:space-between;align-items:center;gap:10px}
.lp-aupb-r+.lp-aupb-r{margin:6px 0 10px}
.lp-aupb-r b{font-family:"Bungee",sans-serif;font-weight:400;font-size:17px;letter-spacing:0;color:#ffcc00}
.lp-aupb-org{color:#ffcc00}
.lp-aupb-bar{display:grid;grid-template-columns:repeat(15,minmax(0,1fr));gap:3px}
.lp-aupb-bar i{height:6px;background:#3d3b30}
.lp-aupb-bar i.lp-on{background:#ffcc00}
.lp-aupb-bar i.lp-cur{box-shadow:0 0 0 1.5px #f5ecd2}
.lp-perm small{display:block;color:#616061;font-size:11.5px}
.lp-aupb-bar.lp-aupb-14{grid-template-columns:repeat(14,minmax(0,1fr))}
/* Admin step 1: "Add a policy card" topic list */
.lp-pcl{margin-top:10px}
.lp-pc{display:flex;align-items:center;gap:10px;padding:6px 0;font-size:13px}
.lp-pc>span{flex:1;min-width:0}
.lp-pc i{color:#616061;font-size:12px}
.lp-pc small{display:block;font-size:12px;color:#616061}
.lp-pc .lp-sb{min-width:64px;text-align:center}
/* AFTER LICENCE */
.lp-g3{display:grid;grid-template-columns:repeat(3,1fr);gap:24px;margin-top:52px}
.lp-tile{border:3px solid var(--ink);background:var(--cream);box-shadow:6px 6px 0 var(--ink);padding:26px;display:flex;flex-direction:column;gap:12px}
.lp-tile .lp-sign{width:58px;height:58px;background:var(--yellow);border:3px solid var(--ink);display:grid;place-items:center}
.lp-tile h3{font-family:"Bungee",sans-serif;font-weight:400;font-size:22px;line-height:1.1;margin:0}
.lp-tile p{margin:0;font-size:15.5px;line-height:1.55;text-wrap:pretty}
.lp-tile ul{margin:4px 0 0;padding:0;list-style:none;display:grid;gap:7px;border-top:2px dashed var(--line);padding-top:12px}
.lp-tile li{font-size:14px;line-height:1.45;display:flex;gap:9px}
.lp-tile li::before{content:"\203A";font-weight:700;color:var(--red)}
/* OVERSIGHT */
.lp-ov{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);gap:28px;margin-top:52px}
.lp-panel{border:3px solid var(--cream);padding:26px;background:var(--asphalt-2)}
.lp-panel h3{font-family:"Bungee",sans-serif;font-weight:400;font-size:21px;margin:0 0 4px;color:var(--yellow)}
.lp-panel>p{margin:0 0 18px;font-size:15px;color:#d9d0b3;line-height:1.5}
.lp-ev{display:grid;grid-template-columns:150px minmax(0,1fr);border-top:2px solid #3a3828}
.lp-ev>div{padding:13px 0;font-size:14.5px;line-height:1.45}
.lp-ev>div:first-child{font-family:"JetBrains Mono",monospace;font-size:11.5px;letter-spacing:.08em;color:var(--yellow);padding-right:14px}
.lp-ev>div:last-child{color:#efe7cc}
.lp-flow{display:grid;gap:10px}
.lp-fl{display:grid;grid-template-columns:34px minmax(0,1fr);gap:12px;align-items:start}
.lp-fl .lp-k{width:34px;height:34px;border:2px solid var(--cream);display:grid;place-items:center;font-family:"Bungee",sans-serif;font-size:13px;background:var(--asphalt)}
.lp-fl b{display:block;font-size:15px;color:#fff;margin-bottom:2px}
.lp-fl span{font-size:13.5px;color:#d9d0b3;line-height:1.45}
.lp-outs{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:6px}
.lp-outs div{border:2px solid var(--cream);padding:8px;font-size:12.5px;line-height:1.35;color:#efe7cc}
.lp-outs b{display:block;font-family:"Bungee",sans-serif;font-weight:400;font-size:12px;color:var(--yellow);margin-bottom:3px}
/* Companies pricing section (#pricing) */
.lp-ppx{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px;margin-top:44px;align-items:stretch}
.lp-ppc{display:flex;flex-direction:column;border:3px solid var(--ink);background:var(--cream);padding:26px;box-shadow:6px 6px 0 var(--ink)}
.lp-ppc.lp-hl{background:var(--yellow);transform:translate(-3px,-3px);box-shadow:9px 9px 0 var(--ink)}
.lp-ppc .lp-pptag{font:500 11px "JetBrains Mono",monospace;letter-spacing:.14em;color:var(--muted)}
.lp-ppc.lp-hl .lp-pptag,.lp-ppc.lp-hl .lp-ppper{color:var(--ink)}
.lp-ppc h3{font:400 24px "Bungee",sans-serif;margin:8px 0 4px}
.lp-ppc .lp-ppamt{font:400 46px/1 "Bungee",sans-serif;margin:10px 0 6px}
.lp-ppc .lp-ppper{font:500 11px "JetBrains Mono",monospace;letter-spacing:.1em;color:var(--muted)}
.lp-ppc ul{margin:18px 0 22px;padding:0;list-style:none;display:grid;gap:8px;font-size:15px;line-height:1.45}
.lp-ppc li::before{content:"\203A  ";font-family:"Bungee",sans-serif;color:var(--red)}
.lp-ppc .lp-btn{margin-top:auto;justify-content:center}
.lp-ppbill{margin-top:28px;display:flex;flex-wrap:wrap;gap:20px;align-items:center;justify-content:space-between;background:var(--ink);color:var(--cream);padding:22px 26px}
.lp-ppbill b{display:block;color:var(--yellow);font:400 16px "Bungee",sans-serif;margin-bottom:6px}
.lp-ppbill span{font-size:15px;line-height:1.5}
.lp-ppnote{margin-top:16px;font:500 12px "JetBrains Mono",monospace;letter-spacing:.06em;color:var(--muted)}
@media(max-width:1000px){.lp-ppx{grid-template-columns:1fr}.lp-ppc.lp-hl{transform:none}}
@media(max-width:640px){.lp-ppc{padding:22px}.lp-ppbill{padding:18px}}
/* "AI policy, built for you" (#policy) */
.lp-pol{background:var(--cream-2);border-top:4px solid var(--ink);border-bottom:4px solid var(--ink);padding:96px 0}
.lp-pol-in{display:grid;grid-template-columns:1fr 1fr;gap:44px;align-items:start}
.lp-pol h2{font:400 clamp(32px,4.2vw,54px)/1 "Bungee",sans-serif;margin:0 0 16px;text-wrap:balance}
.lp-pol .lp-pol-lede{font-size:18px;line-height:1.55;max-width:56ch;margin:0 0 22px}
.lp-pol ol{list-style:none;padding:0;margin:0;display:grid;gap:12px;counter-reset:lp-ps}
.lp-pol ol li{display:grid;grid-template-columns:44px 1fr;gap:14px;align-items:start;border:3px solid var(--ink);background:var(--cream);padding:12px 14px;box-shadow:4px 4px 0 var(--ink)}
.lp-pol ol li::before{counter-increment:lp-ps;content:counter(lp-ps);width:40px;height:40px;display:grid;place-items:center;background:var(--yellow);border:3px solid var(--ink);font:400 18px "Bungee",sans-serif}
.lp-pol ol b{display:block;font-size:16px}
.lp-pol ol span{font-size:14.5px;line-height:1.45}
.lp-polf{border:3px solid var(--ink);background:var(--cream);padding:26px;box-shadow:10px 10px 0 var(--ink);display:grid;grid-template-columns:1fr 1fr;gap:14px}
.lp-polf h3{grid-column:1/-1;margin:0;font:400 20px "Bungee",sans-serif}
.lp-polf .lp-pf2{display:flex;flex-direction:column;gap:5px}
.lp-polf .lp-full{grid-column:1/-1}
.lp-polf label,.lp-polf legend{font:500 11px "JetBrains Mono",monospace;letter-spacing:.1em}
.lp-polf input[type=text],.lp-polf input[type=email],.lp-polf select{font:500 15px "Space Grotesk",sans-serif;padding:11px 12px;border:2px solid var(--ink);background:#fff;width:100%;box-sizing:border-box;color:var(--ink)}
.lp-polf fieldset{border:0;padding:0;margin:0}
.lp-polf .lp-ck{display:flex;flex-wrap:wrap;gap:8px 18px;margin-top:6px}
.lp-polf .lp-ck label{font:500 14px "Space Grotesk",sans-serif;letter-spacing:0;display:flex;gap:8px;align-items:center}
.lp-polf .lp-ck input{width:18px;height:18px;accent-color:#14140f}
.lp-polf button{justify-self:start;font-family:"Bungee",sans-serif}
.lp-polf button:disabled{opacity:.6;cursor:default;transform:none;box-shadow:none}
.lp-polf input:focus,.lp-polf select:focus{outline:3px solid var(--red);outline-offset:2px}
.lp-polok,.lp-polerr{grid-column:1/-1;border:3px solid var(--ink);padding:12px 14px;font-weight:600}
.lp-polok{background:var(--green)}
.lp-polerr{background:#ffd9d4}
@media(max-width:1000px){.lp-pol-in{grid-template-columns:1fr}}
@media(max-width:640px){.lp-pol{padding:72px 0}.lp-polf{grid-template-columns:1fr}}
/* PLATFORMS + CTA */
.lp-plat{display:grid;grid-template-columns:1fr 1fr;gap:28px;margin-top:48px}
.lp-pl{border:3px solid var(--ink);padding:28px;background:var(--cream-2);box-shadow:7px 7px 0 var(--ink)}
.lp-pl .lp-s{display:inline-block;font-family:"JetBrains Mono",monospace;font-size:11px;letter-spacing:.12em;padding:4px 9px;border:2px solid var(--ink);margin-bottom:12px}
.lp-pl .lp-s.lp-live{background:var(--green);}
.lp-pl .lp-s.lp-soon{background:var(--yellow)}
.lp-pl h3{font-family:"Bungee",sans-serif;font-weight:400;font-size:28px;margin:0 0 10px}
.lp-pl p{font-size:16px;line-height:1.55;margin:0;text-wrap:pretty}
/* THE CARDS — plan switch, topic picker, blurred card previews */
.lp-pp{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px;margin-top:40px}
.lp-pp-tab{all:unset;box-sizing:border-box;cursor:pointer;display:flex;flex-direction:column;gap:3px;padding:16px 18px;border:3px solid var(--ink);background:var(--cream);box-shadow:4px 4px 0 var(--ink);transition:transform .12s,box-shadow .12s,background .12s}
.lp-pp-tab b{font-family:"Bungee",sans-serif;font-weight:400;font-size:20px;line-height:1.1}
.lp-pp-n{font-weight:700;font-size:16px}
.lp-pp-c,.lp-pp-t{font-size:14px;color:var(--muted)}
.lp-pp-t{font-family:"JetBrains Mono",monospace;font-size:11px;letter-spacing:.06em;text-transform:uppercase;margin-top:6px}
.lp-pp-tab:hover{transform:translate(-2px,-2px);box-shadow:6px 6px 0 var(--ink)}
.lp-pp-tab[aria-checked="true"]{background:var(--ink);color:var(--cream);box-shadow:4px 4px 0 var(--yellow)}
.lp-pp-tab[aria-checked="true"] b{color:var(--yellow)}
.lp-pp-tab[aria-checked="true"] .lp-pp-c,.lp-pp-tab[aria-checked="true"] .lp-pp-t{color:#cfc49c}
.lp-tp-bar{display:flex;align-items:center;gap:12px;flex-wrap:wrap;margin-top:32px}
.lp-tp-lbl{font-family:"JetBrains Mono",monospace;font-size:12px;letter-spacing:.08em;text-transform:uppercase;margin-right:auto}
.lp-tp-act{all:unset;cursor:pointer;font-weight:700;font-size:14px;text-decoration:underline;text-underline-offset:4px}
.lp-tp-act:hover{color:var(--red)}
.lp-tp-act:disabled{opacity:.4;cursor:default;color:inherit}
.lp-tp{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,270px),1fr));gap:12px;margin-top:14px}
.lp-tp-chip{all:unset;box-sizing:border-box;cursor:pointer;display:flex;width:100%;min-height:48px;align-items:center;gap:8px;padding:9px 14px;border:3px solid var(--ink);background:var(--cream);font-weight:600;font-size:14px;line-height:1.2;box-shadow:3px 3px 0 var(--ink);transition:transform .12s,box-shadow .12s,background .12s,opacity .12s}
.lp-tp-chip i{font-style:normal;font-family:"JetBrains Mono",monospace;font-weight:700;width:18px;height:18px;display:grid;place-items:center;border:2px solid var(--ink);font-size:11px;flex:none}
.lp-tp-name{flex:1}
.lp-tp-n{flex:none;font-family:"JetBrains Mono",monospace;font-size:11px;padding:2px 6px;border:2px solid var(--ink);background:var(--cream-2)}
.lp-tp-chip:hover{transform:translate(-2px,-2px);box-shadow:5px 5px 0 var(--ink)}
.lp-tp-chip[aria-pressed="true"]{background:var(--yellow)}
.lp-tp-chip[aria-pressed="true"] i{background:var(--ink);color:var(--yellow)}
.lp-tp-locked .lp-tp-chip{cursor:default}
.lp-tp-locked .lp-tp-chip:hover{transform:none;box-shadow:3px 3px 0 var(--ink)}
.lp-tp-locked .lp-tp-chip[aria-pressed="false"]{opacity:.45}
.lp-tp-chip:focus-visible,.lp-tp-act:focus-visible,.lp-pp-tab:focus-visible{outline:3px solid var(--red);outline-offset:2px}
.lp-tp-swipe{display:none}
@media(max-width:640px){
.lp-tp{display:grid;grid-auto-flow:column;grid-template-rows:repeat(2,auto);grid-auto-columns:max-content;gap:8px;overflow-x:auto;scroll-snap-type:x proximity;scroll-padding:0 20px;margin:12px -20px 0;padding:2px 20px 8px;scrollbar-width:none;-webkit-overflow-scrolling:touch}
.lp-tp::-webkit-scrollbar{display:none}
.lp-tp-chip{width:auto;min-height:0;padding:8px 11px;gap:6px;font-size:13px;border-width:2px;box-shadow:2px 2px 0 var(--ink);scroll-snap-align:start}
.lp-tp-chip:hover,.lp-tp-locked .lp-tp-chip:hover{transform:none;box-shadow:2px 2px 0 var(--ink)}
.lp-tp-chip i{width:15px;height:15px;font-size:9px;border-width:2px}
.lp-tp-name{flex:none;white-space:nowrap}
.lp-tp-n{padding:0 4px;font-size:10px;border-width:1.5px}
.lp-tp-swipe{display:block;margin:6px 0 0;font-family:"JetBrains Mono",monospace;font-size:11px;letter-spacing:.06em;text-transform:uppercase;color:var(--muted)}
}
.lp-tp-empty{margin:36px 0 0;padding:28px;border:3px dashed var(--ink);text-align:center;font-weight:600}
.lp-cg{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));grid-auto-rows:1fr;gap:24px;margin-top:36px}
.lp-xc{border:3px solid var(--ink);background:#fffdf6;box-shadow:6px 6px 0 var(--ink);display:flex;flex-direction:column}
.lp-xc-top{display:flex;justify-content:space-between;gap:10px;align-items:center;background:var(--ink);color:var(--yellow);padding:9px 14px;font-family:"JetBrains Mono",monospace;font-size:11px;letter-spacing:.06em;text-transform:uppercase}
.lp-xc-topic{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;min-width:0}
.lp-xc-type{flex:none;background:var(--yellow);color:var(--ink);padding:2px 7px}
.lp-xc-body{padding:18px 18px 16px;flex:1;display:flex;flex-direction:column}
.lp-xc h3{font-family:"Bungee",sans-serif;font-weight:400;font-size:21px;line-height:1.1;margin:0}
.lp-xc-veil{position:relative;margin-top:16px;flex:1;display:flex;flex-direction:column;justify-content:center}
.lp-xc-blur{display:flex;flex-direction:column;gap:9px;filter:blur(3px);opacity:.75;user-select:none}
.lp-xc-blur span{display:block;height:11px;background:var(--muted);border-radius:2px}
.lp-xc-blur span.lp-short{width:60%}
.lp-xc-blur span.lp-do{height:40px;margin-top:6px;background:var(--cream-3)}
.lp-xc-lock{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);max-width:calc(100% - 16px);width:max-content;text-align:center;line-height:1.3;background:var(--ink);color:var(--cream);font-family:"Bungee",sans-serif;font-size:12px;padding:8px 12px;box-shadow:3px 3px 0 var(--yellow)}
.lp-xc-foot{border-top:2px dashed var(--line);padding:9px 18px;font-family:"JetBrains Mono",monospace;font-size:11px;color:var(--muted)}
.lp-cg-more{margin-top:28px;text-align:center}
.lp-ap{margin-top:32px;display:flex;flex-wrap:wrap;gap:14px 22px;align-items:center;border:3px solid var(--ink);background:var(--yellow);padding:16px 20px;box-shadow:5px 5px 0 var(--ink)}
.lp-ap-b{display:flex;gap:8px;flex-wrap:wrap}
.lp-ap-b span{font-family:"Bungee",sans-serif;font-size:12px;background:var(--cream);border:2px solid var(--ink);padding:6px 10px}
.lp-ap p{margin:0;font-size:15px;line-height:1.5;flex:1 1 320px}
.lp-xc-cta{margin-top:26px;display:flex;flex-wrap:wrap;gap:20px;align-items:center;justify-content:space-between;background:var(--ink);color:var(--cream);padding:22px 26px}
.lp-xc-cta b{display:block;color:var(--yellow);font-family:"Bungee",sans-serif;font-weight:400;font-size:16px;margin-bottom:6px}
.lp-xc-cta>div:first-child>span{font-size:15px;line-height:1.5}
.lp-xc-cta>div:first-child{flex:1 1 380px}
.lp-xc-cta .lp-hcta{margin:0;display:flex;gap:12px;flex-wrap:wrap}
.lp-xc-cta .lp-btn:not(.lp-y){background:var(--cream);color:var(--ink);border-color:var(--cream)}
@media(max-width:1000px){.lp-cg{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:640px){.lp-pp{grid-template-columns:1fr;gap:10px;margin-top:28px}.lp-pp-tab{flex-direction:row;align-items:baseline;flex-wrap:wrap;gap:4px 10px;padding:12px 14px;box-shadow:3px 3px 0 var(--ink)}.lp-pp-tab b{font-size:16px;min-width:108px}.lp-pp-n{font-size:14px}.lp-pp-c{font-size:13px}.lp-pp-c::before{content:"· "}.lp-pp-t{display:none}.lp-cg{grid-template-columns:minmax(0,1fr);gap:20px}.lp-tp-chip{font-size:13px;padding:8px 11px}.lp-ap{padding:14px 16px}.lp-xc-cta{padding:18px}.lp-xc-cta>div:first-child{flex-basis:100%}.lp-xc-cta .lp-hcta{flex-direction:column;align-items:stretch;width:100%}.lp-xc-cta .lp-btn{justify-content:center}.lp-xc h3{font-size:19px}}
/* REGULATORY & COMPLIANCE */
.lp-rc{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:18px;margin-top:44px}
@media(max-width:1000px){.lp-rc{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:560px){.lp-rc{grid-template-columns:1fr;margin-top:32px}}
.lp-rcc{border:3px solid var(--ink);background:var(--cream);padding:20px;box-shadow:5px 5px 0 var(--ink)}
.lp-rcc h3{margin:12px 0 8px;font-size:20px}.lp-rcc p{margin:0;font-size:15px;line-height:1.5;text-wrap:pretty}
.lp-rct{font-family:"JetBrains Mono",monospace;font-size:11px;letter-spacing:.1em;background:var(--red);color:var(--cream);padding:4px 8px;border:2px solid var(--ink)}
.lp-rcp{margin-top:26px;display:flex;flex-wrap:wrap;gap:20px;align-items:center;justify-content:space-between;background:var(--ink);color:var(--cream);padding:22px 26px}
.lp-rcp b{display:block;color:var(--yellow);font-family:"Bungee",sans-serif;font-weight:400;font-size:16px;margin-bottom:6px}.lp-rcp span{font-size:15px;line-height:1.5}.lp-rcp>div{flex:1 1 380px}
@media(max-width:560px){.lp-rcp{padding:18px}.lp-rcp>div{flex-basis:100%}}
.lp-cta{background:var(--yellow);text-align:center;padding:100px 0;border-bottom:4px solid var(--ink)}
.lp-cta .lp-h2{font-size:clamp(38px,5.4vw,72px)}
.lp-cta .lp-lede{margin:0 auto 30px}
.lp-cta .lp-hcta{justify-content:center;margin:0}
.lp-wl{max-width:460px;margin:48px auto 0;padding-top:26px;border-top:2px dashed rgba(20,20,15,.35)}
.lp-wl label{display:block;font-family:"JetBrains Mono",monospace;font-size:13px;letter-spacing:.08em;text-transform:uppercase;margin-bottom:12px}
.lp-wl-row{display:flex;gap:10px}
.lp-wl input{flex:1;min-width:0;padding:11px 14px;font:inherit;font-size:15px;color:var(--ink);background:var(--cream);border:3px solid var(--ink);border-radius:0;outline:none}
.lp-wl input:focus-visible{box-shadow:3px 3px 0 var(--ink)}
.lp-wl input:disabled{opacity:.7}
.lp-wl .lp-btn{padding:11px 20px;box-shadow:3px 3px 0 var(--cream);flex:none}
.lp-wl .lp-btn:disabled{opacity:.7;cursor:default;transform:none}
.lp-wl-msg{min-height:1.4em;margin:12px 0 0;font-size:14px;font-weight:600}
.lp-wl-msg.lp-err{color:#a3150b}
.lp-vf{background:var(--cream-2)}
.lp-vf-grid{margin:36px auto 0;max-width:860px;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:28px}
.lp-vf-card svg{display:block;width:100%;height:auto}
@media(max-width:760px){.lp-vf-grid{grid-template-columns:minmax(0,1fr);gap:24px}}
.lp-foot{background:var(--asphalt);color:#cfc49c;padding:56px 0 0;font-size:14px;border-top:6px solid var(--yellow)}
.lp-foot-in{display:grid;grid-template-columns:minmax(0,1.6fr) minmax(0,1fr) minmax(0,.8fr);gap:36px 48px;padding-bottom:40px}
.lp-foot a{color:var(--cream);text-decoration:none}
.lp-foot a:hover{color:var(--yellow)}
.lp-foot a.lp-active{color:var(--red)}
.lp-foot .lp-brand{color:var(--cream);width:fit-content}
.lp-foot-tag{margin:16px 0 22px;max-width:38ch;line-height:1.6}
.lp-foot-col h3{margin:0 0 12px;font-family:"JetBrains Mono",monospace;font-size:12px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:var(--yellow)}
.lp-foot-col a{display:block;width:fit-content;padding:5px 0}
.lp-soc{display:flex;flex-wrap:wrap;gap:12px}
.lp-soc a{width:42px;height:42px;display:grid;place-items:center;border:2px solid var(--cream);color:var(--cream);box-shadow:3px 3px 0 var(--yellow);transition:transform .15s,box-shadow .15s,background-color .15s,color .15s}
.lp-soc a:hover,.lp-soc a:focus-visible{background:var(--yellow);border-color:var(--yellow);color:var(--ink);transform:translate(-2px,-2px);box-shadow:5px 5px 0 var(--cream)}
.lp-soc svg{width:20px;height:20px;display:block}
.lp-foot-bot{display:flex;flex-wrap:wrap;justify-content:space-between;gap:8px 24px;border-top:1px solid #3a3726;padding:20px 0 26px;font-size:13px}
@media(max-width:860px){.lp-foot-in{grid-template-columns:repeat(2,minmax(0,1fr))}.lp-foot-about{grid-column:1/-1}}
@media(prefers-reduced-motion:reduce){.lp-soc a{transition:none}.lp-soc a:hover,.lp-soc a:focus-visible{transform:none}}
.lp-v-t{display:none}
.lp-root.lp-pf-teams .lp-v-s{display:none}
.lp-root.lp-pf-teams .lp-v-t{display:inline}
.lp-pf{display:inline-flex;border:3px solid var(--ink);background:var(--cream);box-shadow:3px 3px 0 var(--ink)}
.lp-pf button{all:unset;cursor:pointer;font-family:"Bungee",sans-serif;font-size:12px;padding:8px 13px;display:flex;align-items:center;gap:7px}
.lp-pf button+button{border-left:3px solid var(--ink)}
.lp-pf button[aria-pressed="true"]{background:var(--ink);color:var(--yellow)}
.lp-pf i{width:10px;height:10px;border:2px solid currentColor;border-radius:2px}
.lp-pf button:first-child i{background:#4a154b}
.lp-pf button:nth-child(2) i{background:#5b5fc7}
.lp-pf button:nth-child(3) i{background:#00ac47}
/* Google Chat theme for the switch (.lp-pf-gchat on .lp-root) */
.lp-v-g{display:none}
.lp-root.lp-pf-gchat .lp-v-s{display:none}
.lp-root.lp-pf-gchat .lp-v-g{display:inline}
.lp-root.lp-pf-gchat .lp-perm.lp-on::before{border-color:#0b57d0;background-color:#0b57d0}
.lp-root.lp-pf-gchat .lp-win-sb{background:#f6f8fc;color:#444746}
.lp-root.lp-pf-gchat .lp-win-sb .lp-ws{color:#1f1f1f;border-bottom-color:#e0e3e7}
.lp-root.lp-pf-gchat .lp-win-sb .lp-ch.lp-on{background:#d3e3fd;color:#041e49;font-weight:700;border-radius:0 16px 16px 0}
.lp-root.lp-pf-gchat .lp-win,.lp-root.lp-pf-gchat .lp-det{font-family:Roboto,Arial,system-ui,sans-serif}
.lp-root.lp-pf-gchat .lp-win-top .lp-pin{background:#e6f4ea;border-color:#a8dab5;color:#137333}
.lp-root.lp-pf-gchat .lp-av{border-radius:50%}
.lp-root.lp-pf-gchat .lp-ac,.lp-root.lp-pf-gchat .lp-card{border-radius:12px;box-shadow:0 1px 3px rgba(60,64,67,.15)}
.lp-root.lp-pf-gchat .lp-ac-hd{border-top:5px solid #00ac47}
.lp-root.lp-pf-gchat .lp-sb{border-radius:18px;border-color:#c4c7c5}
.lp-root.lp-pf-gchat .lp-sb.lp-pri{background:#0b57d0;border-color:#0b57d0}
.lp-root.lp-pf-gchat .lp-prog .lp-bar i,.lp-root.lp-pf-gchat .lp-bar2 i{background:#00ac47}
.lp-root.lp-pf-gchat .lp-chip.lp-on{border-color:#0b57d0;background:#d3e3fd;color:#041e49}
.lp-root.lp-pf-gchat .lp-st.lp-now .lp-dot{border-color:#00ac47;color:#00ac47}
.lp-root.lp-pf-gchat .lp-msg{background:#f2f2f2}
.lp-hero .lp-pf{margin-bottom:22px}
.lp-root.lp-pf-teams .lp-win-sb{background:#ebebf5;color:#424242}
.lp-root.lp-pf-teams .lp-win-sb .lp-ws{color:#242424;border-bottom-color:#d6d6e4}
.lp-root.lp-pf-teams .lp-win-sb .lp-ch.lp-on{background:#fff;color:#4f52b2;font-weight:700;box-shadow:inset 3px 0 0 #5b5fc7}
.lp-root.lp-pf-teams .lp-win,.lp-root.lp-pf-teams .lp-det{font-family:"Segoe UI",system-ui,sans-serif}
.lp-root.lp-pf-teams .lp-win-top .lp-pin{background:#eef0ff;border-color:#c5c8f2;color:#3d3f8f}
.lp-root.lp-pf-teams .lp-av{border-radius:50%}
.lp-root.lp-pf-teams .lp-ac,.lp-root.lp-pf-teams .lp-card{border-radius:6px;box-shadow:0 1px 2px rgba(0,0,0,.1)}
.lp-root.lp-pf-teams .lp-ac-hd{border-top:5px solid #5b5fc7}
.lp-root.lp-pf-teams .lp-sb{border-radius:4px;border-color:#d1d1d1}
.lp-root.lp-pf-teams .lp-sb.lp-pri{background:#5b5fc7;border-color:#5b5fc7}
.lp-root.lp-pf-teams .lp-prog .lp-bar i,.lp-root.lp-pf-teams .lp-bar2 i{background:#5b5fc7}
.lp-root.lp-pf-teams .lp-chip.lp-on{border-color:#5b5fc7;background:#eef0ff;color:#3d3f8f}
.lp-root.lp-pf-teams .lp-st.lp-now .lp-dot{border-color:#5b5fc7;color:#5b5fc7}
.lp-root.lp-pf-teams .lp-msg{background:#f5f5f5}
.lp-pl .lp-s.lp-live{background:var(--green)}
@media(max-width:1060px){.lp-hero-in,.lp-stp,.lp-ov,.lp-sides,.lp-plat{grid-template-columns:1fr}.lp-g3{grid-template-columns:1fr}.lp-pane{position:static}.lp-nl{display:none}.lp-burger{display:flex}}
@media(max-width:640px){.lp-wrap{padding:0 20px}.lp-hero-in{padding:56px 20px 130px}.lp-win{grid-template-columns:1fr}.lp-win-sb{display:none}.lp-band{padding:76px 0}.lp-ev{grid-template-columns:1fr}.lp-ev>div:first-child{padding-bottom:0}.lp-outs{grid-template-columns:1fr}.lp-ncta .lp-ghost{display:none}}
.lp-root [id]{scroll-margin-top:80px}

/* Tablets: steps sit above the detail pane, so lay them out 2-up */
@media(max-width:1060px){
.lp-stl{grid-template-columns:repeat(2,minmax(0,1fr))}
}
/* Dashboard gauges: shrink where they'd touch the wheel; one gauge on small tablets */
@media(max-width:860px),(min-width:1001px) and (max-width:1140px){
.lp-gauge-cluster{zoom:.78;gap:22px}
}
@media(max-width:720px){
.lp-gauge.lp-lvl{display:none}
}
@media(max-width:760px){
.lp-infotainment{width:180px;padding:12px 14px}
.lp-infotainment .lp-big{font-size:16px}
}
@media(max-width:690px){
.lp-infotainment{width:156px;padding:10px 12px}
.lp-infotainment .lp-row{font-size:9.5px}
.lp-infotainment .lp-big{font-size:14px}
}
@media(min-width:1001px) and (max-width:1100px){
.lp-infotainment{width:240px}
}

/* Phones / small tablets */
@media(max-width:640px){
.lp-mtn{bottom:40%}
.lp-mtn.lp-m2{border-width:0 120px 95px 120px}
.lp-mtn.lp-m3{border-width:0 140px 100px}
.lp-nav-in{height:64px;gap:10px}
.lp-burger{width:38px;height:38px;border-width:2px;box-shadow:2px 2px 0 var(--ink);gap:4px}
.lp-burger i{width:18px;height:2px}
.lp-burger.lp-open i:nth-child(1){transform:translateY(6px) rotate(45deg)}
.lp-burger.lp-open i:nth-child(3){transform:translateY(-6px) rotate(-45deg)}
.lp-mnav{max-height:calc(100vh - 64px)}
.lp-nav .lp-bm,.lp-foot .lp-bm{width:40px;height:40px}
.lp-ncta{gap:8px}
.lp-ncta .lp-pf{border-width:2px;box-shadow:2px 2px 0 var(--ink)}
.lp-ncta .lp-pf button{font-size:10px;padding:6px 7px;gap:5px}
.lp-ncta .lp-pf button+button{border-left-width:2px}
.lp-ncta .lp-pf i{width:8px;height:8px}
.lp-ncta .lp-btn{padding:7px 10px;font-size:10px;gap:6px;border-width:2px;box-shadow:3px 3px 0 var(--ink)}
.lp-root [id]{scroll-margin-top:70px}
.lp-hero{height:680px}
.lp-cloud.lp-c2,.lp-cloud.lp-c3{display:none}
.lp-cloud.lp-c1{top:10px;left:-40px}
.lp-hero-headline{top:44px}
.lp-hero-title{font-size:clamp(40px,12.5vw,64px);text-shadow:4px 4px 0 var(--yellow)}
.lp-hero-title .lp-l2{text-shadow:4px 4px 0 var(--ink)}
.lp-hero-eyebrow{font-size:11px;padding:7px 12px;margin-bottom:16px}
.lp-hero-sub{margin-top:18px;font-size:15px;padding:9px 14px}
.lp-hstats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));width:100%}
.lp-hstats div{padding:10px 12px}
.lp-hstats b{font-size:19px}
.lp-hstats span{font-size:9.5px;letter-spacing:.06em}
.lp-win,.lp-det{box-shadow:6px 6px 0 var(--ink)}
.lp-dark .lp-det{box-shadow:6px 6px 0 var(--yellow)}
.lp-win-top{flex-wrap:wrap;row-gap:6px}
.lp-win-top .lp-pin{margin-left:0}
.lp-msg{padding:12px;gap:8px}
.lp-stp{margin-top:32px;gap:24px}
.lp-stl{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
.lp-sbtn{grid-template-columns:34px minmax(0,1fr);gap:10px;padding:8px 10px 8px 8px}
.lp-sbtn .lp-n{width:34px;height:34px;font-size:14px;border-width:2px}
.lp-sbtn b{font-size:13px;line-height:1.15}
.lp-sbtn small{display:none}
.lp-sbtn[aria-selected="true"],.lp-dark .lp-sbtn[aria-selected="true"]{box-shadow:4px 4px 0 var(--ink);transform:translate(-2px,-2px)}
.lp-dark .lp-sbtn[aria-selected="true"]{box-shadow:4px 4px 0 var(--cream)}
.lp-det-body{padding:14px}
.lp-tl{grid-template-columns:1fr}
.lp-sides,.lp-g3,.lp-ov,.lp-plat{margin-top:32px;gap:22px}
.lp-side,.lp-tile,.lp-panel,.lp-pl{padding:22px}
.lp-side,.lp-pl{box-shadow:5px 5px 0 var(--ink)}
.lp-side.lp-k{box-shadow:5px 5px 0 var(--yellow)}
.lp-side h3,.lp-pl h3{font-size:23px}
.lp-cta{padding:72px 0}
.lp-cta .lp-hcta{flex-direction:column;align-items:stretch;max-width:300px;margin:0 auto}
.lp-cta .lp-hcta .lp-btn{justify-content:center}
.lp-foot{padding:40px 0 0}
.lp-foot-in{gap:28px 20px;padding-bottom:32px}
.lp-foot-bot{flex-direction:column;padding:18px 0 22px}
}
@media(max-width:480px){
.lp-nav .lp-brand span{display:none}
.lp-msg>.lp-av{display:none}
.lp-det-hd{flex-wrap:wrap;row-gap:4px}
.lp-ac-plan{gap:6px 12px}
}
@media(max-width:360px){
.lp-tp{margin-left:-14px;margin-right:-14px;padding-left:14px;padding-right:14px;scroll-padding:0 14px}
.lp-wrap{padding:0 14px}
.lp-nav .lp-bm,.lp-foot .lp-bm{width:36px;height:36px}
.lp-ncta .lp-pf i,.lp-arr{display:none}
.lp-hstats b{font-size:16px}
}
@media(max-width:340px){
.lp-stl{grid-template-columns:1fr}
}

/* Mobile hero: road + wheel, then gauge card and Admin Center card stacked (aidl-design mobile mock).
   Headline and dashboard flow, so the hero grows with however many lines the headline wraps to;
   the scenery is anchored from the bottom, --lp-scene px above it is the horizon (just under the text box). */
@media(max-width:640px){
.lp-hero{--lp-wheel-y:0px;--lp-scene:648px;height:auto;background:linear-gradient(0deg,#2a2218 0,#2a2218 calc(var(--lp-scene) - 270px),#7a5a32 calc(var(--lp-scene) - 190px),#c98c4a calc(var(--lp-scene) - 100px),#e2b26a calc(var(--lp-scene) - 30px),#efe0b0 calc(var(--lp-scene) + 40px),#c8e0f0 calc(var(--lp-scene) + 160px),#98c8eb 100%)}
.lp-sun{top:auto;bottom:calc(var(--lp-scene) - 60px);transform:translateX(-50%);width:180px;height:180px;opacity:.75}
.lp-mtn{bottom:calc(var(--lp-scene) - 62px)}
.lp-mtn.lp-m1{left:calc(19% - 52px);border-width:0 52px 48px}
.lp-mtn.lp-m2{display:none}
.lp-mtn.lp-m3{right:calc(19% - 52px);border-width:0 52px 48px}
.lp-road{height:var(--lp-scene);clip-path:polygon(48% 0,52% 0,100% 192px,100% 100%,0 100%,0 192px)}
.lp-road-dash{height:220px;bottom:calc(var(--lp-scene) - 220px)}
.lp-hero-headline{position:relative;left:auto;top:auto;transform:none;width:auto;margin:0 auto;padding:44px 16px 0}
.lp-rs-1,.lp-rs-2{display:flex;zoom:.55;bottom:calc((var(--lp-scene) - 117px) / .55)}
.lp-rs-1{left:3%}
.lp-rs-2{right:3%}
.lp-dashboard{position:relative;top:auto;bottom:auto;height:auto;margin-top:36px}
.lp-dash-bg{top:72px;clip-path:polygon(0 56px,12% 0,88% 0,100% 56px,100% 100%,0 100%)}
.lp-dash-inner{position:relative;inset:auto;display:flex;flex-direction:column;align-items:stretch;gap:12px;padding:0 16px 20px}
.lp-wheel{order:-1;width:250px;height:250px;zoom:.71;align-self:center;margin:0 auto 6px;top:calc(var(--lp-wheel-y) / .71)}
.lp-wheel::before{width:20px;height:175px}
.lp-wheel::after{width:180px;height:20px}
.lp-gauge-cluster{display:flex;zoom:1;justify-content:center;gap:clamp(28px,12vw,64px);padding:16px 12px 38px;background:#14130e;border:2px solid #3a3528;border-radius:16px}
.lp-gauge{width:96px;height:96px;border-width:3px}
.lp-gauge .lp-tick{transform-origin:50% 42px}
.lp-gauge .lp-needle{height:36px}
.lp-gauge.lp-lvl{display:block}
.lp-gauge .lp-label{bottom:-28px;font-size:12px;letter-spacing:.06em;color:var(--cream)}
.lp-infotainment{display:block;width:auto;margin:0;padding:16px 18px;border:2px solid #3a3528;border-radius:16px;background:#14130e}
.lp-infotainment .lp-row{font-size:12.5px;letter-spacing:.05em;color:var(--cream)}
.lp-infotainment .lp-row:first-child{padding-bottom:10px;border-bottom:1px solid #4a4434}
.lp-infotainment .lp-row:first-child span:last-child{color:var(--green)}
.lp-infotainment .lp-big{font-size:22px;margin:10px 0 4px}
.lp-infotainment .lp-bar{height:10px;margin-top:12px}
}
@media(max-width:360px){
.lp-rs-1,.lp-rs-2{zoom:.46;bottom:calc((var(--lp-scene) - 100px) / .46)}
.lp-rs-1{left:1.5%}
.lp-rs-2{right:1.5%}
}

/* Schools / Hospitals: navbar links with a NEW tag, and their sections (design: aidl-signup.html) */
.lp-nl .lp-sch,.lp-mnav .lp-sch{display:inline-flex;align-items:center;gap:6px;background:none;border:0;padding:0;color:inherit;cursor:pointer;font:600 15px "Space Grotesk",system-ui,sans-serif;white-space:nowrap}
.lp-nl .lp-sch:hover{color:var(--red)}
.lp-nl .lp-sch.lp-active{color:var(--red);text-decoration:underline;text-decoration-thickness:3px;text-underline-offset:6px}
.lp-sch i{font-style:normal;font:700 10px "JetBrains Mono",monospace;letter-spacing:.1em;background:var(--red);color:var(--cream);padding:2px 5px;border:2px solid var(--ink)}
.lp-mnav .lp-sch{display:flex;width:100%;padding:14px 0;font-family:"Bungee",sans-serif;font-size:17px;border-bottom:2px dashed var(--line);text-align:left}
.lp-mnav .lp-sch.lp-active{color:var(--red)}

/* "Where it runs" (design: aidl-signup.html): three platform cards, then Sign up ▾ + See plans */
.lp-plat.lp-three{grid-template-columns:repeat(3,1fr)}
.lp-plat-cta{margin-top:30px;display:flex;gap:14px;align-items:center;flex-wrap:wrap}
@media(max-width:1000px){.lp-plat.lp-three{grid-template-columns:1fr}}
@media(max-width:640px){.lp-plat-cta>*{flex:1 1 100%}.lp-plat-cta .lp-btn{justify-content:center}.lp-plat-cta .su{display:block}.lp-plat-cta .su-btn{width:100%;justify-content:center}}
</style>
