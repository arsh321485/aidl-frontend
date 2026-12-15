<template>
<div class="ln ln-hosp" @click="onAnchorClick">
<SiteNav audience="hospitals" />

<section class="ln-hero">
<div class="ln-sun" aria-hidden="true"></div><div class="ln-cloud ln-c1" aria-hidden="true"></div><div class="ln-cloud ln-c2" aria-hidden="true"></div>
<div class="ln-road" aria-hidden="true"></div>
<div class="ln-road-lines" aria-hidden="true"><svg viewBox="0 0 1440 484" preserveAspectRatio="none"><path d="M 720 0 L 720 484"></path><path d="M 720 0 L 200 484" style="animation-duration:1.4s"></path><path d="M 720 0 L 1240 484" style="animation-duration:1.4s"></path></svg></div>
<div class="ln-rs ln-rs-1" aria-hidden="true"><div class="ln-plate ln-hsign">H</div><div class="ln-post"></div></div>
<div class="ln-rs ln-rs-2" aria-hidden="true"><div class="ln-plate ln-round">24/7</div><div class="ln-post"></div></div>
<div class="ln-rs ln-rs-3" aria-hidden="true"><div class="ln-plate ln-white">AGREE<br>LEARN<br>LICENSE</div><div class="ln-post"></div></div>
<div class="ln-rs ln-rs-4" aria-hidden="true"><div class="ln-plate ln-red">VERIFY<br>FIRST</div><div class="ln-post"></div></div>
<div class="ln-hh">
<div class="ln-heye"><i></i>NOW FOR HOSPITALS · CLINICAL &amp; NON-CLINICAL STAFF</div>
<h1 class="ln-htitle">HOSPITAL ZONE:<span>DRIVE AI SAFELY</span></h1>
<p class="ln-hsub">One AI policy for everyone who works in your hospital, one rule for patient data, and a dated licence that proves each person learned it — inside Microsoft Teams, Slack or Google Workspace.</p>
</div>
<!-- Steering-wheel dashboard, same as the companies home hero, with hospital readouts -->
<div class="ln-hdash" aria-hidden="true"><div class="ln-hdash-bg"></div>
<div class="ln-hdash-in">
<div class="ln-gauges">
<div class="ln-gauge"><i class="ln-tick" style="transform:rotate(-90deg)"></i><i class="ln-tick" style="transform:rotate(-60deg)"></i><i class="ln-tick" style="transform:rotate(-30deg)"></i><i class="ln-tick" style="transform:rotate(0deg)"></i><i class="ln-tick" style="transform:rotate(30deg)"></i><i class="ln-tick" style="transform:rotate(60deg)"></i><i class="ln-tick" style="transform:rotate(90deg)"></i><i class="ln-needle"></i><i class="ln-center"></i><span class="ln-glabel">AGREED · 212/240</span></div>
<div class="ln-gauge ln-g2"><i class="ln-tick" style="transform:rotate(-60deg)"></i><i class="ln-tick" style="transform:rotate(-30deg)"></i><i class="ln-tick" style="transform:rotate(0deg)"></i><i class="ln-tick" style="transform:rotate(30deg)"></i><i class="ln-tick" style="transform:rotate(60deg)"></i><i class="ln-needle"></i><i class="ln-center"></i><span class="ln-glabel">LICENSED · 88%</span></div>
</div>
<div class="ln-wheel"><div class="ln-wheel-stitch"></div><div class="ln-wheel-hub"><div class="ln-wheel-hub-inner"><img :src="aidlLogo" alt="" /></div></div></div>
<div class="ln-screen">
<div class="ln-srow"><span>ADMIN CENTER</span><span>● LIVE</span></div>
<div class="ln-sbig">WARD 4B · 18/24</div>
<div class="ln-srow"><span>Clinical lane</span><span>6 to go</span></div>
<div class="ln-sbar"><i></i></div>
<div class="ln-srow" style="margin-top:14px"><span>NEXT</span><span>NIGHT SHIFT</span></div>
</div>
</div></div>
</section>

<div class="ln-mq" aria-hidden="true"><div><span>STAFF LICENSED IN 10 MINUTES</span><i>●</i><span>PATIENT DATA STAYS OUT OF UNAPPROVED AI</span><i>●</i><span>FITS AROUND SHIFTS</span><i>●</i><span>A DATED RECORD FOR EVERY CLINICIAN</span><i>●</i><span>AIDL NEVER ASKS FOR PATIENT DATA</span><i>●</i><span>STAFF LICENSED IN 10 MINUTES</span><i>●</i><span>PATIENT DATA STAYS OUT OF UNAPPROVED AI</span><i>●</i><span>FITS AROUND SHIFTS</span><i>●</i><span>A DATED RECORD FOR EVERY CLINICIAN</span><i>●</i><span>AIDL NEVER ASKS FOR PATIENT DATA</span><i>●</i></div></div>

<section class="ln-band">
<div class="ln-wrap">
<span class="ln-eb">▼ TWO LANES, ONE HOSPITAL</span>
<h2 class="ln-h2">Pick your lane.</h2>
<p class="ln-lede">Clinicians use AI to write notes, letters and summaries. The front desk, finance and HR use it to draft and sort. Each group needs its own rules for patient data, and the hospital needs proof that everyone learned them. AIDL gives each its own route to a licence, run from the same Admin Center.</p>
<div class="ln-lanes">
<a class="ln-lane-card ln-k" href="#clinical">
<span class="ln-tag">LANE 1 · CLINICAL STAFF</span>
<h3>The Clinical Licence.</h3>
<p>Doctors, nurses, pharmacists and allied health professionals agree to your Hospital AI Policy point by point, learn what patient information may go where, and how to check AI output before it reaches a patient.</p>
<div class="ln-lstats"><div><b>10 MIN</b><span>TO LICENSED</span></div><div><b>14</b><span>POLICY CARDS</span></div><div><b>5</b><span>CLINICAL RULES</span></div></div>
<span class="ln-go">Explore the clinical lane →</span>
</a>
<a class="ln-lane-card" href="#nonclinical">
<span class="ln-tag">LANE 2 · NON-CLINICAL STAFF</span>
<h3>The Hospital Staff Licence.</h3>
<p>Patient access, finance, HR, operations, IT and leaders learn the same policy with examples from their own jobs, plus how to spot AI-made scams aimed at hospitals.</p>
<div class="ln-lstats"><div><b>4</b><span>ROLE TRACKS</span></div><div><b>10 MIN</b><span>TO LICENSED</span></div><div><b>1</b><span>SHARED RULEBOOK</span></div></div>
<span class="ln-go">Explore the non-clinical lane →</span>
</a>
</div>
</div>
</section>

<section class="ln-band ln-alt" id="why">
<div class="ln-wrap">
<span class="ln-eb">▼ WHY HOSPITALS, WHY NOW</span>
<h2 class="ln-h2">AI is already on the ward.</h2>
<p class="ln-lede">Staff are using AI with or without permission, and regulators and accreditors now expect hospitals to govern it and train the people using it.</p>
<div class="ln-stat-strip">
<div><b>40%</b><span>of healthcare professionals have come across unauthorised AI tools at work</span></div>
<div><b>~20%</b><span>admit using them, including for direct patient care</span></div>
<div><b>1 in 2</b><span>who used them did so to work faster</span></div>
</div>
<p class="ln-note">SOURCE: WOLTERS KLUWER HEALTH SURVEY OF US HEALTHCARE PROFESSIONALS AND ADMINISTRATORS, JANUARY 2026.</p>
<div class="ln-why">
<div class="ln-whc"><span class="ln-rct">US · SEP 2025</span><h3>Joint Commission &amp; CHAI guidance</h3><p>Seven elements for responsible AI use in hospitals, from governance to staff education. Voluntary today, and expected to shape future accreditation.</p></div>
<div class="ln-whc"><span class="ln-rct">US · SINCE MAY 2025</span><h3>Section 1557 decision-support rule</h3><p>Covered providers must take reasonable steps to identify and reduce discrimination when using patient care decision support tools, including AI.</p></div>
<div class="ln-whc"><span class="ln-rct">US STATES · IN FORCE</span><h3>Telling patients about AI</h3><p>Texas (SB 1188 and TRAIGA) and California (AB 3030) require providers to disclose certain uses of AI in patient care and communications.</p></div>
<div class="ln-whc"><span class="ln-rct">UK · NHS ENGLAND</span><h3>Ambient scribe guidance</h3><p>Organisations using AI scribes should train staff on approved use and remind clinicians they remain responsible for reviewing every note.</p></div>
<div class="ln-whc"><span class="ln-rct">EU · IN FORCE</span><h3>AI Act, Article 4</h3><p>Hospitals that deploy AI must take measures to support AI literacy among the staff who use it.</p></div>
<div class="ln-whc"><span class="ln-rct ln-b">WHO · GLOBAL</span><h3>Guidance on generative AI in health</h3><p>Over 40 recommendations on large multi-modal models, warning that they can produce false, biased or incomplete statements.</p></div>
</div>
<p class="ln-note">A SUMMARY FOR PLANNING, NOT LEGAL ADVICE. CHECK THE RULES THAT APPLY TO YOUR HOSPITAL WITH YOUR OWN COUNSEL.</p>
</div>
</section>

<!-- ============ CLINICAL ============ -->
<section class="ln-band ln-dark" id="clinical">
<div class="ln-wrap">
<span class="ln-eb">▼ LANE 1 · FOR CLINICAL STAFF</span>
<h2 class="ln-h2">Ten minutes between patients.</h2>
<p class="ln-lede">Each clinician gets a private message in Teams or Slack, on any shift and any device. Three short cards, a quick check after each, and the licence arrives. Pick a step to see it.</p>
<div class="ln-stp">
<div ref="stepList" class="ln-stl" role="tablist" aria-label="Clinical onboarding steps" @keydown="onStepKey">
<button v-for="(s, i) in steps" :key="s.t" type="button" class="ln-st-b" role="tab" :id="'tt' + i" aria-controls="tPanel" :aria-selected="i === step ? 'true' : 'false'" :tabindex="i === step ? 0 : -1" @click="step = i"><span class="ln-n">{{ i + 1 }}</span><span>{{ s.t }}<small>{{ s.s }}</small></span></button>
</div>
<div class="ln-pane"><div class="ln-det" role="tabpanel" id="tPanel" :aria-labelledby="'tt' + step" aria-live="polite"><div class="ln-det-hd"><span class="ln-av">AI</span>AIDL · clinical onboarding<span class="ln-mt">{{ steps[step]!.tag }}</span></div><div class="ln-det-b" v-html="steps[step]!.h"></div></div></div>
</div>
</div>
</section>

<section class="ln-band">
<div class="ln-wrap">
<span class="ln-eb">▼ AFTER THE CLINICAL LICENCE</span>
<h2 class="ln-h2">One short card a week.</h2>
<p class="ln-lede">The licence is the start. Short learning cards follow, written around the AI that clinicians actually meet: scribes, summaries, decision support and patient-facing messages.</p>
<div class="ln-split">
<div class="ln-box">
<span class="ln-tag">CLINICAL LEARNING CARDS · 8 TOPICS</span>
<h3>Written for the ward.</h3>
<p>Two minutes each, read on a phone between tasks. The governance track goes to clinical leaders only.</p>
<ul class="ln-topics">
<li><i>01</i>AI basics for clinicians</li>
<li><i>02</i>Ambient scribes &amp; notes</li>
<li><i>03</i>Checking AI output</li>
<li><i>04</i>Bias &amp; fair care</li>
<li><i>05</i>Telling patients about AI</li>
<li><i>06</i>Patient data &amp; de-identifying</li>
<li><i>07</i>Reporting AI problems</li>
<li class="ln-ld"><i>08</i>Governance (leaders only)</li>
</ul>
<div class="ln-types"><span>REFERENCE</span><span>CHECKLIST</span><span>CASE EXAMPLES</span><span>DRILL</span></div>
</div>
<div class="ln-box">
<span class="ln-tag">LAUNCH KIT</span>
<h3>From policy to 80% licensed.</h3>
<p>Ready-made messages from the chief medical and nursing officers, a Welcome card, one reminder and a 10-minute huddle plan for every ward.</p>
<ol class="ln-wk ln-wk-plain">
<li><span><strong>Prepare.</strong> Fill in the 14 policy cards with your AI governance group and approve onboarding.</span></li>
<li><span><strong>Launch.</strong> Press Start, run ward huddles, Welcome cards go out to every shift.</span></li>
<li><span><strong>Complete.</strong> One day-7 reminder, ward managers nudge their teams, licences are issued.<span class="ln-gate">GATE · 80% OF STAFF LICENSED (SUGGESTED)</span></span></li>
<li><span><strong>Embed.</strong> First learning cards, coverage export by department, report to the board.</span></li>
</ol>
</div>
</div>
<div class="ln-roles" aria-label="Hospital admin roles">
<div class="ln-role"><b>CMIO or CNIO</b><span>Main admin. Approves the policy and presses Start.</span></div>
<div class="ln-role"><b>AI governance lead</b><span>Runs the rollout and keeps the policy current.</span></div>
<div class="ln-role"><b>Privacy officer</b><span>Decides requests for new AI tools.</span></div>
<div class="ln-role"><b>Patient safety lead</b><span>Sees AI problems staff report through AIDL.</span></div>
<div class="ln-role"><b>CISO or IT lead</b><span>Installs AIDL and keeps the approved-tools list.</span></div>
</div>
</div>
</section>

<!-- ============ NON-CLINICAL ============ -->
<section class="ln-band ln-alt" id="nonclinical">
<div class="ln-wrap">
<span class="ln-eb">▼ LANE 2 · FOR NON-CLINICAL STAFF</span>
<h2 class="ln-h2">Same rules, your examples.</h2>
<p class="ln-lede">Everyone agrees to the same Hospital AI Policy. The examples, checks and learning cards change with the job, so the rule about patient data makes sense at the front desk as much as in finance. Pick a role.</p>
<div ref="trackList" class="ln-gbs ln-gbs4" role="tablist" aria-label="Role tracks" @keydown="onTrackKey">
<button v-for="(b, i) in tracks" :key="b.k" type="button" class="ln-gb" role="tab" :id="'gt' + i" aria-controls="gPanel" :aria-selected="i === current ? 'true' : 'false'" :tabindex="i === current ? 0 : -1" @click="current = i"><span class="ln-t">TRACK {{ i + 1 }}</span><b>{{ b.k }}</b><span>{{ b.sub }}</span></button>
</div>
<div v-if="track" class="ln-gpanel" role="tabpanel" id="gPanel" :aria-labelledby="'gt' + current" aria-live="polite">
<div><span class="ln-tag">TRACK {{ current + 1 }} &middot; {{ track.sub.toUpperCase() }}</span><h3>{{ track.k }}</h3><p v-html="track.p"></p><div class="ln-facts"><div v-for="x in track.f" :key="x[0]"><span>{{ x[0] }}</span><b>{{ x[1] }}</b></div></div><span class="ln-tag" style="display:block;margin-bottom:8px">LEARNING CARDS INCLUDE</span><ul class="ln-chk"><li v-for="x in track.l" :key="x" v-html="x"></li></ul></div><div><div v-html="lic(track.role)"></div><p class="ln-side-note">Same 14-card policy and 10-minute onboarding as clinical staff; examples and cards change with the role.</p></div>
</div>
</div>
</section>

<section class="ln-band">
<div class="ln-wrap">
<span class="ln-eb">▼ WHAT EVERY ROLE LEARNS</span>
<h2 class="ln-h2">Green means go. Red means never.</h2>
<p class="ln-lede">One rule for every piece of information that could go into an AI tool, and five habits that keep patients and the hospital safe.</p>
<div class="ln-stu-tl">
<div class="ln-lt ln-g"><span class="ln-l">GREEN · GO</span><h3>No patient or staff details</h3><p>Drafting a general email, rewording a policy, summarising a public guideline, planning a meeting.</p></div>
<div class="ln-lt ln-a"><span class="ln-l">AMBER · APPROVED TOOLS ONLY</span><h3>Internal or de-identified</h3><p>Internal documents, rotas or de-identified data, only in a tool the hospital has approved and contracted.</p></div>
<div class="ln-lt ln-r"><span class="ln-l">RED · NEVER</span><h3>Identifiable information</h3><p>Patient names, record numbers, dates of birth, insurance details, staff HR files and passwords in any unapproved tool.</p></div>
</div>
<div class="ln-shc" aria-label="Hospital Staff Highway Code">
<div><i>1</i><b>Patient data stays out</b>Unless the tool is approved for it.</div>
<div><i>2</i><b>Ask before you try</b>Request a new tool instead of signing up quietly.</div>
<div><i>3</i><b>Check before you send</b>AI can be wrong. Read every word.</div>
<div><i>4</i><b>Spot AI-made scams</b>Fake voices, emails and invoices aimed at hospitals.</div>
<div><i>5</i><b>Report it fast</b>A slip reported today is a smaller problem tomorrow.</div>
</div>
<p class="ln-note">HOSPITAL STAFF HIGHWAY CODE · CLINICAL STAFF LEARN THE CLINICIAN’S HIGHWAY CODE IN LANE 1</p>
</div>
</section>

<!-- ============ GUIDANCE MAP ============ -->
<section class="ln-band ln-alt" id="guidance">
<div class="ln-wrap">
<span class="ln-eb">▼ GUIDANCE MAP</span>
<h2 class="ln-h2">Covers the people side of AI governance.</h2>
<p class="ln-lede">The Joint Commission and CHAI guidance asks hospitals to govern AI tools and educate the people using them. AIDL covers the staff-facing parts. It does not validate, monitor or audit the AI tools themselves.</p>
<div class="ln-map">
<div class="ln-map-r ln-map-h"><span>What the guidance asks</span><span>How AIDL helps</span></div>
<div class="ln-map-r"><span><b>AI policies and governance</b>A formal, risk-based structure for AI across the organisation.</span><span>A 14-card Hospital AI Policy every member of staff agrees to point by point, with versioning, named admins and a coverage export for the board.</span></div>
<div class="ln-map-r"><span><b>Patient privacy and transparency</b>Policies on data use, telling patients about AI, and educating staff on how tools work.</span><span>The Traffic Light rule, the Clinician’s Highway Code rule on telling patients, and learning cards on disclosure.</span></div>
<div class="ln-map-r"><span><b>Data security and data-use protections</b>Strong controls and agreements with vendors.</span><span>App requests: staff ask for a tool instead of using it quietly; the privacy officer approves, rejects or asks back, and staff see the approved list.</span></div>
<div class="ln-map-r"><span><b>Risk and bias</b>Spotting risks and biases that threaten patient safety or access to care.</span><span>Learning cards on bias and fair care, and on checking AI output before it reaches a patient.</span></div>
<div class="ln-map-r"><span><b>Safety reporting</b>Learning from AI-related safety events.</span><span>Staff learn to report AI problems through your existing incident process; the patient safety lead sees reports raised through AIDL.</span></div>
</div>
<p class="ln-note">BASED ON THE JOINT COMMISSION AND CHAI “GUIDANCE ON THE RESPONSIBLE USE OF AI IN HEALTHCARE”, SEPTEMBER 2025. AIDL IS NOT ENDORSED BY EITHER ORGANISATION.</p>
</div>
</section>

<!-- ============ PLATFORMS ============ -->
<section class="ln-band" id="platforms">
<div class="ln-wrap">
<span class="ln-eb">▼ WHERE IT RUNS</span>
<h2 class="ln-h2">Built for shifts, not desks.</h2>
<p class="ln-lede">No new portal and no classroom time. AIDL runs in the tools your hospital already uses, on a phone or a ward computer, at any hour.</p>
<div class="ln-plat">
<div class="ln-pl"><span class="ln-s ln-live">LIVE</span><h3 class="ln-pl-h"><span class="ln-pl-ic" aria-hidden="true" v-html="getPlatform('teams').icon"></span>Microsoft Teams</h3><p>The full Admin Center and staff flow as Adaptive Cards, with Microsoft Entra sign-in. Works on Teams mobile for staff away from a desk.</p><span class="ln-for">ALL STAFF</span></div>
<div class="ln-pl"><span class="ln-s ln-live">LIVE</span><h3 class="ln-pl-h"><span class="ln-pl-ic" aria-hidden="true" v-html="getPlatform('slack').icon"></span>Slack</h3><p>The same flow in a dedicated AIDL channel and private messages, for hospitals and research teams that use Slack.</p><span class="ln-for">ALL STAFF</span></div>
<div class="ln-pl"><span class="ln-s ln-soon">NEW</span><h3 class="ln-pl-h"><span class="ln-pl-ic" aria-hidden="true" v-html="getPlatform('gworkspace').icon"></span>Google Workspace</h3><p>The same flow for hospitals that work in Google Workspace: staff sign in with their Google account, and every step arrives in Gmail.</p><span class="ln-for">ALL STAFF</span></div>
</div>
</div>
</section>

<!-- ============ PRIVACY ============ -->
<section class="ln-band ln-dark" id="privacy">
<div class="ln-wrap">
<span class="ln-eb">▼ PATIENT DATA &amp; SECURITY</span>
<h2 class="ln-h2">AIDL never needs a patient record.</h2>
<p class="ln-lede">AIDL trains and records your staff. It has no reason to touch patient information, and it is designed so it never does.</p>
<div class="ln-priv">
<div class="ln-pv">
<h3>How AIDL handles data</h3>
<ul>
<li><span><b>No patient data, ever.</b> AIDL never asks for it and has no field to hold it.</span></li>
<li><span><b>AIDL never sees what anyone types into AI.</b> It records agreements, cards read and quiz results only.</span></li>
<li><span><b>Staff records stay minimal:</b> name, role, department and licence status.</span></li>
<li><span><b>One-click export and deletion</b> of your hospital’s data.</span></li>
<li><span><b>Admins are scoped:</b> each co-admin gets only the rights they need, and the main admin is told about every change.</span></li>
</ul>
</div>
<div>
<span class="ln-tag" style="color:var(--yellow)">RULES YOUR STAFF LEARN TO RESPECT</span>
<div class="ln-laws" style="margin-top:12px"><span>HIPAA</span><span>SECTION 1557</span><span>STATE AI DISCLOSURE LAWS</span><span>GDPR HEALTH DATA</span><span>UK GDPR</span><span>EU AI ACT ART. 4</span></div>
<span class="ln-tag" style="color:var(--yellow)">FOR YOUR PROCUREMENT TEAM</span>
<ul class="ln-cert-l" style="margin-top:8px">
<li>Security questionnaire answers <span>ON REQUEST</span></li>
<li>Data processing agreement <span>ON REQUEST</span></li>
<li>Sub-processor list and hosting regions <span>ON REQUEST</span></li>
<li>Accessibility statement <span>ON REQUEST</span></li>
</ul>
<p class="ln-note">NOT LEGAL ADVICE. AIDL HELPS STAFF UNDERSTAND THESE RULES; COMPLIANCE REMAINS WITH YOUR HOSPITAL.</p>
</div>
</div>
</div>
</section>

<!-- ============ PRICING ============ -->
<section class="ln-band" id="pricing">
<div class="ln-wrap">
<span class="ln-eb">▼ PRICING FOR HOSPITALS</span>
<h2 class="ln-h2">The more people you license, the less each one costs.</h2>
<p class="ln-lede">One rate for everyone in your hospital, set by how many people use AIDL. From 10 to 10,000 users, the price per person drops at every step. Admins are always free.</p>
<VolumePricing audience="hospitals" plan-href="/home#start" policy-href="#policy" />
</div>
</section>

<!-- ============ AI POLICY, BUILT FOR YOU ============ -->
<!-- Same service as the Companies page (#policy), worded for hospitals; sends to /api/policy-request/. -->
<section class="ln-pilot" id="policy">
<div class="ln-wrap ln-pilot-in">
<div>
<span class="ln-eb">▼ AI POLICY, BUILT FOR YOU</span>
<h2 class="ln-h2">Don’t have a policy? We build it for you.</h2>
<p class="ln-lede">No AI policy yet? Our team writes your Hospital AI Policy: which AI tools are approved, what patient information never goes in, and who approves new tools. Then AIDL turns it into point-by-point agreements and a licence for every member of staff.</p>
<ul>
<li><b>Tell us about your hospital.</b> A short questionnaire or a 30-minute call about how clinical and non-clinical staff use AI today.</li>
<li><b>We draft your policy.</b> Tailored to healthcare, the patient-privacy rules where you operate and the AI tools your staff already use.</li>
<li><b>Your governance group signs off.</b> Your AI governance group comments and we revise until it’s approved.</li>
<li><b>It goes live in AIDL.</b> Every member of staff agrees to it point by point and earns a verifiable licence.</li>
</ul>
</div>
<form class="ln-pf" novalidate @submit.prevent="submitPolicy">
<div class="ln-f"><label for="hpName">YOUR NAME</label><input id="hpName" v-model.trim="pol.name" autocomplete="name" required :disabled="polLocked"></div>
<div class="ln-f"><label for="hpEmail">WORK EMAIL</label><input id="hpEmail" v-model.trim="pol.email" type="email" autocomplete="email" required :disabled="polLocked"></div>
<div class="ln-f"><label for="hpRole">YOUR ROLE</label><select id="hpRole" v-model="pol.role" :disabled="polLocked"><option v-for="r in POL_ROLES" :key="r">{{ r }}</option></select></div>
<div class="ln-f"><label for="hpOrg">HOSPITAL OR HEALTH SYSTEM</label><input id="hpOrg" v-model.trim="pol.company" autocomplete="organization" required :disabled="polLocked"></div>
<div class="ln-f"><label for="hpCountry">COUNTRY</label><input id="hpCountry" v-model.trim="pol.country" autocomplete="country-name" :disabled="polLocked"></div>
<div class="ln-f"><label for="hpSize">NUMBER OF STAFF</label><select id="hpSize" v-model="pol.employees" :disabled="polLocked"><option v-for="n in POL_SIZES" :key="n">{{ n }}</option></select></div>
<fieldset class="ln-f ln-full"><legend>WHAT DO YOU NEED?</legend><div class="ln-ck"><label v-for="n in POL_NEEDS" :key="n"><input v-model="pol.needs" type="checkbox" :value="n" :disabled="polLocked"> {{ n }}</label></div></fieldset>
<button class="ln-btn" type="submit" :disabled="polLocked">{{ polState === 'sending' ? 'Sending…' : 'Build my policy →' }}</button>
<div class="ln-thanks" :class="{ 'ln-on': polState === 'done' }" role="status">Thanks — we’ve got your request. We’ll be in touch within two working days to start your Hospital AI Policy.</div>
<div v-if="polState === 'error'" class="ln-formerr" role="alert">{{ polMsg }}</div>
</form>
</div>
</section>

<SiteFooter audience="hospitals" />
</div>
</template>

<script setup lang="ts">
// /hospitals — AIDL for Hospitals: the clinical lane and the non-clinical role tracks.
// Built from AIDL-new-content; styles live in assets/landing.css (all ln- prefixed).
import { computed, reactive, ref } from 'vue'
import '../assets/landing.css'
import SiteNav from '../components/SiteNav.vue'
import SiteFooter from '../components/SiteFooter.vue'
import VolumePricing from '../components/VolumePricing.vue'
import { sendPolicyRequest } from '../lib/policyRequestApi'
import { getPlatform } from '../lib/platforms'
import aidlLogo from '../assets/images/aidl-logo-licence.png'
import { useLandingPage, useTabs } from '../lib/landingPage'

const { onAnchorClick } = useLandingPage('AIDL for Hospitals — AI Driving License for clinical and non-clinical staff')

const T=[
{t:'Our Hospital AI Policy',s:'14 cards · agree point by point',tag:'CARD 1 OF 3',h:
'<h4>Our Hospital AI Policy</h4><p>Your hospital&rsquo;s AI policy, split into 14 short cards. Each has the rule, a clinical example and an &ldquo;I agree&rdquo; sentence. Your AI governance group fills in the placeholders once; every clinician agrees to the same version.</p>'+
'<div class="ln-pc"><span class="ln-k">POLICY CARD 3 OF 14</span><b>Use only hospital-approved AI tools with patient information.</b><p><strong>Example:</strong> you want help drafting a referral letter. Use the approved tool inside the record system, and never paste notes into a personal chatbot.</p><span class="ln-agree">I agree</span></div>'+
'<p style="font-size:13px;color:#5c5b5c;margin:0">Placeholders to fill in: [Hospital], [AI governance lead], [Privacy officer], [link to approved tools], [incident reporting route].</p>'},
{t:'The Clinical Traffic Light',s:'What patient information can go where',tag:'CARD 2 OF 3',h:
'<h4>The Clinical Traffic Light</h4><p>One rule to run before anything goes into an AI tool.</p><ul class="ln-tl">'+
'<li><span class="ln-l ln-g">GREEN</span><span>General medical questions, summarising published guidelines, drafting patient leaflets with no patient details.</span></li>'+
'<li><span class="ln-l ln-a">AMBER</span><span>Notes and letters only in approved, contracted tools such as your hospital&rsquo;s ambient scribe, reviewed before you sign. De-identified cases for teaching.</span></li>'+
'<li><span class="ln-l ln-r">RED</span><span>Identifiable patient information in any unapproved tool. Acting on AI output for diagnosis or treatment without your own clinical review.</span></li></ul>'+
'<div class="ln-quiz"><b>QUICK CHECK</b>A colleague pastes a discharge summary, with the patient&rsquo;s name, into a free chatbot to simplify it for the family. Which light is that?</div>'},
{t:"The Clinician's Highway Code",s:'5 rules for AI in patient care',tag:'CARD 3 OF 3',h:
'<h4>The Clinician&rsquo;s Highway Code</h4><p>Five rules that apply to every AI tool, now and later.</p><ol class="ln-hc">'+
'<li><span><b>You&rsquo;re the clinician</b>AI drafts and suggests; you decide, and you sign.</span></li>'+
'<li><span><b>Protect every patient&rsquo;s data</b>Run the Traffic Light every time.</span></li>'+
'<li><span><b>Verify before you act</b>Check AI output against the record, guidelines and your own judgement. Watch for errors and bias.</span></li>'+
'<li><span><b>Tell patients when AI helps</b>Follow your hospital&rsquo;s disclosure rules; in some places the law requires it.</span></li>'+
'<li><span><b>Report AI problems</b>Wrong output, near misses and data slips go through incident reporting the same day.</span></li></ol>'+
'<div class="ln-quiz"><b>QUICK CHECK</b>One clinical scenario question to finish, then the licence is issued.</div>'},
{t:'Your Clinical Licence',s:'Valid for one year',tag:'LICENSED',h:
'<h4>Congratulations, [Name].</h4><p>You&rsquo;re licensed to use AI at [Hospital] until [date]. Download it or add it to your professional development record.</p>'+
'<div class="ln-lic"><div class="ln-lic-hd"><span>AI DRIVING LICENCE &middot; CLINICAL</span><span>[HOSPITAL]</span></div><div class="ln-lic-b"><div class="ln-lic-av" aria-hidden="true"><svg width="44" height="52" viewBox="0 0 44 52"><circle cx="22" cy="17" r="10" fill="#e9b07a" stroke="#14140f" stroke-width="2"/><path d="M4 50c2-12 10-17 18-17s16 5 18 17" fill="#2e8a7a" stroke="#14140f" stroke-width="2"/></svg></div>'+
'<dl><dt>NAME</dt><dd>[Name]</dd><dt>ROLE</dt><dd>Registered nurse</dd><dt>ISSUED</dt><dd>[Date]</dd><dt>VALID TO</dt><dd>[Date + 1 year]</dd><dt>NO.</dt><dd class="ln-m">AIDL-C-xxxx-xxxx</dd></dl></div>'+
'<div class="ln-lic-ft">AGREED TO [HOSPITAL] AI POLICY V[X] &middot; CLINICAL TRAFFIC LIGHT &middot; CLINICIAN&rsquo;S HIGHWAY CODE</div></div>'+
'<p style="font-size:13px;color:#5c5b5c;margin:14px 0 0">Renewal every year: re-agree to changed points only, plus a 3-question refresher. New starters complete it during induction.</p>'}
];

function lic(role: string): string {
  return '<div class="ln-lic"><div class="ln-lic-hd"><span>AI DRIVING LICENCE &middot; HOSPITAL STAFF</span><span>[HOSPITAL]</span></div><div class="ln-lic-b"><div class="ln-lic-av" aria-hidden="true"><svg width="44" height="52" viewBox="0 0 44 52"><circle cx="22" cy="17" r="10" fill="#c98c4a" stroke="#14140f" stroke-width="2"/><path d="M12 13c2-6 18-6 20 0" fill="#14140f"/><path d="M4 50c2-12 10-17 18-17s16 5 18 17" fill="#ffcc00" stroke="#14140f" stroke-width="2"/></svg></div><dl><dt>NAME</dt><dd>[Name]</dd><dt>ROLE</dt><dd>'+role+'</dd><dt>VALID TO</dt><dd>[Date + 1 year]</dd><dt>NO.</dt><dd class="ln-m">AIDL-H-xxxx-xxxx</dd></dl></div><div class="ln-lic-ft">AGREED TO [HOSPITAL] AI POLICY V[X] &middot; TRAFFIC LIGHT &middot; HOSPITAL STAFF HIGHWAY CODE</div></div>'}

const G=[
{k:'Patient access',sub:'Front desk, scheduling, call centre',p:'The people patients meet first handle names, dates of birth and insurance details all day. They learn where that information can and can&rsquo;t go, and how to spot a fake caller.',
f:[['RED EXAMPLE','Pasting a patient list into a chatbot'],['GREEN EXAMPLE','Rewording a general appointment letter'],['WATCH FOR','Voice-cloned calls asking for records']],
l:['Phone and email scams using AI-cloned voices of doctors or patients','Writing clear patient messages with approved tools','When to pass a question to a clinician'],role:'Patient access'},
{k:'Finance',sub:'Revenue cycle, billing, coding, purchasing',p:'Claims and invoices carry identifiers that must never leave approved systems. Finance staff learn safe uses of AI for coding queries and how to catch AI-made invoice fraud.',
f:[['RED EXAMPLE','A claim with patient identifiers in a free tool'],['AMBER EXAMPLE','A de-identified coding query in an approved tool'],['WATCH FOR','Fake supplier invoices and bank-detail changes']],
l:['Coding and documentation queries without identifiers','Spotting AI-written invoice and payment fraud','Approving AI features inside finance software'],role:'Revenue cycle'},
{k:'HR & operations',sub:'HR, rotas, facilities, communications',p:'Staff records are confidential too. HR and operations teams learn to use AI for drafting and planning without exposing colleagues&rsquo; personal data.',
f:[['RED EXAMPLE','Staff HR files or sickness records in AI'],['GREEN EXAMPLE','Drafting a job advert or newsletter'],['WATCH FOR','AI-made fake job applicants and documents']],
l:['Writing job adverts and policies with AI, safely','Keeping rota and HR data out of unapproved tools','Checking AI-written public statements before they go out'],role:'Human resources'},
{k:'IT & leaders',sub:'IT, security, executives, board',p:'Leaders set the rules and approve the tools. This track covers deciding app requests, shadow AI, vendor data agreements and reporting AI governance to the board.',
f:[['DECIDES','App requests: approve, reject or ask'],['OWNS','The approved-tools list'],['REPORTS','Coverage by department to the board']],
l:['Finding and replacing shadow AI with approved tools','Vendor agreements that cover patient data','What to report to the board, and how often'],role:'IT security'}
];

// Onboarding step-through (left list, right card).
const steps = T
const { current: step, listEl: stepList, onKey: onStepKey } = useTabs(T.length)

// Role tracks (buttons, then one panel).
const tracks = G
const { current, listEl: trackList, onKey: onTrackKey } = useTabs(G.length)
const track = computed(() => G[current.value])

// "Build my AI policy" form (#policy): same request as the Companies page, marked as from Hospitals.
const POL_ROLES = ['Chief medical or nursing information officer', 'Chief nursing or medical officer', 'AI governance lead', 'Privacy or compliance officer', 'CISO or IT lead', 'Education or training lead', 'Other']
const POL_SIZES = ['Under 500', '500–1,999', '2,000–9,999', '10,000+', 'Several hospitals']
const POL_NEEDS = ['A new Hospital AI Policy', 'A review of our current policy', 'AIDL licences for our staff']
const pol = reactive({ name: '', email: '', role: POL_ROLES[0]!, company: '', country: '', employees: POL_SIZES[0]!, needs: [POL_NEEDS[0]!] })
const polState = ref<'idle' | 'sending' | 'done' | 'error'>('idle')
const polMsg = ref('')
const polLocked = computed(() => polState.value === 'sending' || polState.value === 'done')

async function submitPolicy() {
  if (!pol.name || !pol.company) {
    polState.value = 'error'
    polMsg.value = 'Please fill in your name and hospital.'
    return
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(pol.email)) {
    polState.value = 'error'
    polMsg.value = 'Please enter a valid work email.'
    return
  }
  polState.value = 'sending'
  try {
    await sendPolicyRequest({ ...pol, needs: [...pol.needs] }, 'hospitals-page')
    polState.value = 'done'
  } catch (e) {
    polState.value = 'error'
    polMsg.value = e instanceof Error ? e.message : 'Could not send your request. Please try again later.'
  }
}
</script>
