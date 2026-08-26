export const BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-']

export const REQUEST_STATUSES = ['open', 'in progress', 'fulfilled']

const COMPATIBLE_DONORS = {
  'O-': ['O-'],
  'O+': ['O+', 'O-'],
  'A-': ['A-', 'O-'],
  'A+': ['A+', 'A-', 'O+', 'O-'],
  'B-': ['B-', 'O-'],
  'B+': ['B+', 'B-', 'O+', 'O-'],
  'AB-': ['AB-', 'A-', 'B-', 'O-'],
  'AB+': ['AB+', 'AB-', 'A+', 'A-', 'B+', 'B-', 'O+', 'O-'],
}

function normalize(value) {
  return (value || '').toString().trim().toLowerCase()
}

export function calculateAge(dateOfBirth) {
  if (!dateOfBirth) return null
  const dob = new Date(dateOfBirth)
  if (Number.isNaN(dob.getTime())) return null

  const now = new Date()
  let age = now.getFullYear() - dob.getFullYear()
  const monthDiff = now.getMonth() - dob.getMonth()
  if (monthDiff < 0 || (monthDiff === 0 && now.getDate() < dob.getDate())) {
    age -= 1
  }
  return age
}

export function isEligibleDonor(donor) {
  const age = calculateAge(donor.dateOfBirth)
  return Boolean(donor.available) && age !== null && age >= 18
}

export function getDonorStatus(donor) {
  if (!donor.available) return { label: 'Unavailable', tone: 'warning' }
  const age = calculateAge(donor.dateOfBirth)
  if (age === null) return { label: 'Verify DOB', tone: 'muted' }
  if (age < 18) return { label: 'Underage', tone: 'warning' }
  return { label: 'Eligible', tone: 'success' }
}

export function getCompatibleDonorGroups(bloodGroup) {
  return COMPATIBLE_DONORS[bloodGroup] || []
}

export function recommendDonors(request, donors) {
  if (!request || !request.bloodGroup) return []

  const requestCity = normalize(request.city)
  const compatibleGroups = getCompatibleDonorGroups(request.bloodGroup)

  return donors
    .map((donor) => {
      const donorGroup = donor.bloodGroup
      const donorCity = normalize(donor.city)
      const age = calculateAge(donor.dateOfBirth)
      const eligible = Boolean(donor.available) && (age === null || age >= 18)
      const groupMatch = donorGroup === request.bloodGroup
      const compatibleMatch = compatibleGroups.includes(donorGroup)
      const cityMatch = requestCity && donorCity && requestCity === donorCity
      let score = 0

      if (!donor.available) score -= 100
      if (age !== null && age < 18) score -= 100
      if (groupMatch) score += 50
      else if (compatibleMatch) score += 25
      if (cityMatch) score += 20
      if (donor.phone) score += 5
      if (donor.email) score += 5

      return {
        donor,
        score,
        eligible,
        groupMatch,
        cityMatch,
      }
    })
    .filter((item) => item.eligible && (item.groupMatch || item.score > 0))
    .sort((a, b) => b.score - a.score)
}

export function matchesDonorFilters(donor, filters) {
  const query = normalize(filters.query)
  const city = normalize(filters.city)
  const bloodGroup = normalize(filters.bloodGroup)
  const availability = filters.availability

  const donorText = normalize([donor.name, donor.email, donor.phone, donor.city, donor.bloodGroup].join(' '))
  const age = calculateAge(donor.dateOfBirth)
  const eligible = isEligibleDonor(donor)

  if (query && !donorText.includes(query)) return false
  if (bloodGroup && normalize(donor.bloodGroup) !== bloodGroup) return false
  if (city && normalize(donor.city) !== city) return false

  if (availability === 'available' && !donor.available) return false
  if (availability === 'unavailable' && donor.available) return false
  if (availability === 'eligible' && !eligible) return false
  if (availability === 'underage' && (age === null || age >= 18)) return false

  return true
}

export function summarizeRequestStatus(status) {
  const normalized = normalize(status)
  if (normalized === 'fulfilled') return { label: 'Fulfilled', tone: 'success' }
  if (normalized === 'in progress') return { label: 'In progress', tone: 'warning' }
  return { label: 'Open', tone: 'muted' }
}
