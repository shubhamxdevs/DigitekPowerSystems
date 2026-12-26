// This file is public in the browser. Never enter private keys or passwords.
export const business = {
  phone: 'XXXX',
  whatsapp: 'XXXX', // international digits, including country code
  email: 'XXXX',
  address: 'XXXX',
  established: 'XXXX',
  services: 'XXXX',
  history: 'XXXX',
  mission: 'XXXX',
  infrastructure: 'XXXX',
  certifications: 'XXXX',
  stats: [
    ['Years in business', 'XXXX'],
    ['Systems installed', 'XXXX'],
    ['Customers', 'XXXX'],
    ['Cities served', 'XXXX'],
  ],
  // Set to false before launch to hide unfinished proof sections and services.
  showDrafts: true,
  confirmedServices: [], // add ids from src/content.js when confirmed
  locations: [{ city: 'XXXX', address: 'XXXX', lat: null, lng: null }],
  clients: [
    { name: 'XXXX', logo: '' },
    { name: 'XXXX', logo: '' },
    { name: 'XXXX', logo: '' },
    { name: 'XXXX', logo: '' },
  ],
  projects: [
    { name: 'XXXX', city: 'XXXX', challenge: 'XXXX', solution: 'XXXX', result: 'XXXX', photo: '' },
  ],
  emailjs: {
    serviceId: 'XXXX',
    templateId: 'XXXX',
    publicKey: 'XXXX',
  },
}
