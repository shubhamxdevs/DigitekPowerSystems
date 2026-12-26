import { business } from '../config.js'
import { products } from './products.js'

export const known = (value) => !!String(value ?? '').trim() && !String(value).includes('XXXX')
export const industries = [
  [
    'data-centres',
    'Data centres',
    '/images/dc.webp',
    'Servers, storage and network racks',
    'Identify the equipment on each feed, the number of racks and any devices with a single power inlet. Include the cartridge code when replacing existing batteries.',
    [5, 0, 2],
  ],
  [
    'offices',
    'Offices & IT',
    '/images/office.webp',
    'Workstations, routers and switches',
    'List the devices that need to remain online and the time your team needs to save work or shut down. Separate desk equipment from the network closet.',
    [0, 3, 1],
  ],
  [
    'manufacturing',
    'Manufacturing',
    '/images/industrial.webp',
    'Control computers and monitoring stations',
    'Describe the control PCs and monitoring equipment separately from the machinery on the factory floor. Include their ratings and site conditions for review.',
    [0, 1],
  ],
  [
    'retail',
    'Retail & POS',
    '/images/retail.webp',
    'Checkout counters, scanners and routers',
    'Count the checkout terminals and shared network equipment at each store. For replacements, include the voltage and capacity printed on the old battery.',
    [0, 3, 4],
  ],
  [
    'healthcare',
    'Healthcare',
    '/images/healthcare.webp',
    'Reception, billing and administrative IT',
    'Plan continuity for front desk computers, printers and network devices. These examples are for administrative systems only. Clinical equipment needs a separate specialist assessment.',
    [0, 3],
  ],
  [
    'banking',
    'Banking',
    '/images/banking.webp',
    'Branch networks and teller terminals',
    'Group equipment by branch and tell us how many terminals and switches need backup. Include the model of any existing rack UPS.',
    [0, 5, 2],
  ],
  [
    'education',
    'Education',
    '/images/education.webp',
    'Computer labs and campus networks',
    'Share the workstation count per lab and the power ratings for your network cabinets. Specify which rooms need extended runtime.',
    [0, 3, 1],
  ],
].map(([id, name, image, focus, text, ids]) => ({
  id,
  name,
  image,
  focus,
  text,
  items: ids.map((i) => products[i]),
}))

const options = [
  [
    'installation',
    'UPS installation',
    'Plan a new site or a replacement.',
    'Share the site location, equipment ratings, UPS model and preferred installation window.',
  ],
  [
    'maintenance',
    'Annual maintenance',
    'Discuss coverage for an existing UPS fleet.',
    'Include the number of units, their ages, current warranty status and the sites you want covered.',
  ],
  [
    'batteries',
    'Battery replacement',
    'Identify the matching battery or cartridge.',
    'Provide the UPS model, current battery code, capacity, voltage and quantity.',
  ],
  [
    'inspection',
    'Preventive maintenance',
    'Ask about a scheduled inspection.',
    'Include site access hours, the last service date and any recent alarms.',
  ],
  [
    'repair',
    'Repairs & support',
    'Describe a fault or a recurring alarm.',
    'Include the model, serial number if available, displayed error and when the issue started.',
  ],
  [
    'service-call',
    'Service call',
    'Request a call about your equipment.',
    'Include the city, a contact number and the best time to call.',
  ],
]
export const services = options
  .map(([id, name, summary, details]) => ({
    id,
    name,
    summary,
    details,
    confirmed: business.confirmedServices.includes(id),
  }))
  .filter((s) => business.showDrafts || s.confirmed)
export const industryPath = (item) => '/solutions/' + item.id
export const modelPath = (item) => '/products/' + item.slug
export const groupPath = (group) =>
  group === 'All products' ? '/products' : '/products?category=' + encodeURIComponent(group)
export const enquiryPath = (params = {}) => {
  const search = new URLSearchParams(params).toString()
  return '/enquiry' + (search ? '?' + search : '')
}
export const downloads = [{ name: 'Complete catalogue', slug: 'digitek-catalogue' }, ...products]
export const pdfPath = (item) => '/downloads/' + item.slug + '.pdf'
