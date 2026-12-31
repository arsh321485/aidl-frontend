// Pictures the design pages use.
import slack from './img/slack.svg'
import teams from './img/teams.svg'
import google from './img/google.svg'
import logo from './img/logo.svg'
import ring from './img/ring.svg'
import faces from './img/faces.webp' // the 37 ready-made avatars, 8 across

const brand = `${import.meta.env.BASE_URL}brand/logos/`
export const IMG = {
  slack, teams, google, logo, ring, faces,
  lockupDark: `${brand}aidl-logo-lockup-dark.svg`,
  lockupLight: `${brand}aidl-logo-lockup-light.svg`,
}
