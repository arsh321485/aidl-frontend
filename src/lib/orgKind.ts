// "What kind of organization are you?": asked once, here at sign-up. The answer travels with the
// login (?sector=) and the backend saves it, so Slack, Teams and Google never ask it again.
// Schools aren't in the list: they sign up with Google Classroom.
import Swal from 'sweetalert2'

export type OrgKind = 'company' | 'hospital'

// The person's answer, or null when they closed the question (nothing starts then).
export async function askOrgKind(): Promise<OrgKind | null> {
  const answer = await Swal.fire({
    title: 'What kind of organization are you?',
    text: 'Hospitals get their own policy and cards for each job. You choose this once.',
    background: '#f5ecd2',
    color: '#14140f',
    showCloseButton: true,
    showDenyButton: true,
    confirmButtonText: 'Company',
    denyButtonText: 'Hospital',
    confirmButtonColor: '#14140f',
    denyButtonColor: '#14140f',
    didOpen: (popup) => { popup.style.fontFamily = '"Space Grotesk", system-ui, sans-serif' },
  })
  if (answer.isConfirmed) return 'company'
  if (answer.isDenied) return 'hospital'
  return null
}
