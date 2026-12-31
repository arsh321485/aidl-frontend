// "What kind of organization are you?": asked once, here at sign-up. The answer travels with the
// login (?sector=) and the backend saves it, so Slack, Teams and Google never ask it again.
// A page made for one of them (Companies, Hospitals, Schools) already knows the answer and doesn't ask.
// A school's AIDL is Google Classroom, so 'school' is offered only for a Google sign-up and never sent as ?sector=.
import Swal from 'sweetalert2'

export type OrgKind = 'company' | 'hospital'
export type SignupKind = OrgKind | 'school'

// The person's answer, or null when they closed the question (nothing starts then).
export function askOrgKind(): Promise<OrgKind | null>
export function askOrgKind(withSchool: boolean): Promise<SignupKind | null>
export async function askOrgKind(withSchool = false): Promise<SignupKind | null> {
  const answer = await Swal.fire({
    title: 'What kind of organization are you?',
    text: 'Hospitals get their own policy and cards for each job. You choose this once.',
    background: '#f5ecd2',
    color: '#14140f',
    showCloseButton: true,
    showDenyButton: true,
    showCancelButton: withSchool,
    confirmButtonText: 'Company',
    denyButtonText: 'Hospital',
    cancelButtonText: 'School',
    confirmButtonColor: '#14140f',
    denyButtonColor: '#14140f',
    cancelButtonColor: '#14140f',
    didOpen: (popup) => { popup.style.fontFamily = '"Space Grotesk", system-ui, sans-serif' },
  })
  if (answer.isConfirmed) return 'company'
  if (answer.isDenied) return 'hospital'
  if (withSchool && answer.dismiss === Swal.DismissReason.cancel) return 'school' // the button, not ✕ or Esc
  return null
}
