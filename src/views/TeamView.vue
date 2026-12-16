<template>
<SitePageShell>
<main class="tm">
  <section class="tm-hero">
    <span class="tm-eyebrow">Our team</span>
    <h1>Meet the<br><span class="tm-hl">crew</span></h1>
    <p>The team giving every employee a licence to drive AI.</p>
  </section>
  <ul class="tm-grid" aria-label="Team members">
    <li v-for="m in TEAM" :key="m.photo" class="tm-card">
      <img class="tm-pic" :src="photos[m.photo]" :alt="m.name" width="168" height="168" loading="lazy" />
      <span class="tm-name">{{ m.name }}</span>
      <span class="tm-role">{{ m.role }}</span>
    </li>
  </ul>
</main>
</SitePageShell>
</template>

<script setup lang="ts">
// /team — "Meet the crew": each team member's round photo, name and role.
// Built from Sir's handoff "aidl-team-page.html" (Dec 2026, AIDL theme); photos in src/assets/team/.
// Nav and footer come from SitePageShell; "Team" is in the top bar next to Brandkit.
import SitePageShell from '../components/SitePageShell.vue'
import { useLandingPage } from '../lib/landingPage'

useLandingPage('Meet the AIDL team | aidrivinglicence.ai')

// src/assets/team/<photo>.jpg, bundled (and fingerprinted) by Vite.
const files = import.meta.glob('../assets/team/*.jpg', { eager: true, import: 'default' }) as Record<string, string>
const photos: Record<string, string> = Object.fromEntries(
  Object.entries(files).map(([path, url]) => [path.split('/').pop()!.replace('.jpg', ''), url]),
)

const TEAM = [
  { name: 'Ashish Sharma', role: 'Founder', photo: 'ashish' },
  { name: 'Subeer Mishra', role: 'Head Compliance', photo: 'subeer' },
  { name: 'Abdu Nafih', role: 'Consultant', photo: 'abdu' },
  { name: 'Rohit Sehrawat', role: 'Lead assurance services', photo: 'rohit' },
  { name: 'Arsh Mittal', role: 'AI Engineer Lead', photo: 'arsh' },
  { name: 'Yash Rohatgi', role: 'CX Products Lead', photo: 'yash' },
  { name: 'Asha Singh', role: 'GTM Lead', photo: 'asha' },
  { name: 'Priyanshi Arora', role: 'Product specialist', photo: 'priyanshi' },
  { name: 'Khushi', role: 'Product specialist', photo: 'khushi' },
  { name: 'Anshul Chutani', role: 'AI Engineer', photo: 'anshul' },
  { name: 'Shivraj Choudhary', role: 'AI Engineer', photo: 'shivraj' },
  { name: 'Sakshi Vanjare', role: 'System Engineer', photo: 'sakshi' },
  { name: 'Bharti Mali', role: 'Software Engineer', photo: 'bharti' },
  { name: 'Ritika Bhikonde', role: 'System Engineer', photo: 'ritika' },
  { name: 'Dikshika Manker', role: 'System Engineer', photo: 'dikshika' },
  { name: 'Neha Alapati', role: 'AI Developer', photo: 'neha' },
  { name: 'Anmol Gupta', role: 'VAPT Engineer', photo: 'anmol' },
  { name: 'Miriam', role: 'Sales', photo: 'miriam' },
  { name: 'Khder', role: 'Sales', photo: 'khder' },
]
</script>

<style scoped>
/* The handoff's AIDL theme: cream page, Bungee headline with a yellow shadow, black-ringed photos with a red offset shadow. */
.tm { background: #F5ECD2; color: #14140F; font-family: 'Space Grotesk', sans-serif; padding-bottom: 96px; flex: 1; }
.tm-hero { max-width: 1200px; margin: 0 auto; padding: 88px 32px 64px; display: flex; flex-direction: column; align-items: center;
  text-align: center; gap: 20px; }
.tm-eyebrow { display: inline-flex; align-items: center; gap: 10px; background: #14140F; color: #FFCC00;
  font: 700 13px/1 'JetBrains Mono', monospace; text-transform: uppercase; padding: 8px 14px; box-shadow: 4px 4px 0 #E23A2E; }
.tm-eyebrow::before { content: ""; width: 8px; height: 8px; border-radius: 50%; background: #E23A2E; }
.tm-hero h1 { margin: 0; font: 400 clamp(46px, 7vw, 88px)/1 Bungee, sans-serif; color: #14140F; text-shadow: 4px 4px 0 #FFCC00; }
.tm-hl { color: #E23A2E; text-shadow: 4px 4px 0 #14140F; }
.tm-hero p { margin: 0; max-width: 640px; font-size: 18px; line-height: 1.55; color: #3D3B30; }
.tm-grid { list-style: none; max-width: calc(5 * 248px + 64px); margin: 0 auto; padding: 0 32px; display: flex; flex-wrap: wrap;
  justify-content: center; gap: 48px; }
.tm-card { width: 200px; display: flex; flex-direction: column; align-items: center; gap: 4px; text-align: center; }
.tm-pic { width: 168px; height: 168px; border-radius: 50%; object-fit: cover; background: #FFD400; border: 4px solid #000;
  box-shadow: 7px 7px 0 #E8302F; margin-bottom: 12px; }
.tm-name { font: 700 18px/1.3 'Space Grotesk', sans-serif; color: #14140F; }
.tm-role { font: 500 12px/1.4 'JetBrains Mono', monospace; color: #5F5843; text-transform: uppercase; }
@media (max-width: 640px) {
  .tm-hero { padding: 56px 20px 40px; }
  .tm-grid { gap: 36px 16px; padding: 0 12px; }
  .tm-card { width: 156px; }
  .tm-pic { width: 132px; height: 132px; }
}
</style>
