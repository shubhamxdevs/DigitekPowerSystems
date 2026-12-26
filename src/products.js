// Image paths start at public/. Leave image as null until a matching photo is available.
export const products = [
  {
    slug: 'smart-ups-1500va',
    specs: {
      'Rated power': '1000 W',
      'Apparent power': '1500 VA',
      Technology: 'Line-interactive',
      Waveform: 'Pure sine wave',
      Regulation: 'Automatic (AVR)',
      Batteries: 'Hot-swappable',
    },
    uses: 'Servers, network switches and office IT equipment.',
    question: 'How long will it back up my equipment?',
    answer:
      'Runtime varies with load and battery condition. Include total watts and the runtime you need in your enquiry.',
    name: 'Smart-UPS 1500VA',
    category: 'UPS systems',
    rating: '1.5 kVA · 1000 W',
    image: '/images/p-006.jpg',
    description:
      'Line-interactive UPS with pure sine wave output for servers and networking equipment.',
    features: [
      'Automatic voltage regulation',
      'Battery self-tests and replacement alerts',
      'Hot-swappable batteries',
    ],
  },
  {
    slug: 'exide-powersafe-75ah',
    specs: {
      Voltage: '12 V',
      Capacity: '75 Ah',
      Technology: 'VRLA / AGM',
      Maintenance: 'Sealed, no water top-ups',
      Housing: 'PPCP',
    },
    uses: 'UPS battery banks and backup cabinets.',
    question: 'Which details help identify a replacement?',
    answer:
      'Provide the battery label, cabinet dimensions, terminal layout and the number of batteries in the existing bank.',
    name: 'Exide Powersafe 75 Ah',
    category: 'SMF batteries',
    rating: '12 V · 75 Ah',
    image: '/images/p-000.jpg',
    description: 'Sealed maintenance-free VRLA battery for backup installations.',
    features: ['Absorbent glass mat construction', 'Corrosion-resistant grids'],
  },
  {
    slug: 'apc-rbc44',
    specs: {
      Brand: 'APC',
      Model: 'RBC44',
      Technology: 'VRLA / AGM',
      Assembly: 'Dual trays with connectors',
      Compatibility: 'Selected Smart-UPS RT models',
    },
    uses: 'Replacement battery trays in compatible APC Smart-UPS RT units.',
    question: 'Will this fit any APC UPS?',
    answer:
      'Compatibility depends on the exact model. Send the complete UPS model number and the existing cartridge code.',
    name: 'APC RBC44',
    category: 'Battery cartridges',
    rating: 'Replacement battery cartridge',
    image: '/images/p-002.jpg',
    description:
      'Replacement battery trays for compatible APC Smart-UPS RT units. Include your UPS model in the enquiry to confirm fit.',
    features: ['Sealed lead-acid batteries', 'Pre-assembled connectors and wiring'],
  },
  {
    slug: 'exide-powersafe-9ah',
    specs: {
      Voltage: '12 V',
      Capacity: '9 Ah',
      Technology: 'VRLA / AGM',
      Maintenance: 'Sealed, no water top-ups',
      Construction: 'Pressure relief valves',
    },
    uses: 'Desktop UPS units and compact emergency backup equipment.',
    question: 'Is a matching voltage enough to confirm fit?',
    answer:
      'Also check the capacity, dimensions, terminal type and approved battery specification for your UPS model.',
    name: 'Exide Powersafe 9 Ah',
    category: 'SMF batteries',
    rating: '12 V · 9 Ah',
    image: '/images/p-001.jpg',
    description: 'Compact VRLA battery for desktop UPS systems and emergency backup.',
    features: ['Sealed AGM construction', 'Low self-discharge'],
  },
  {
    slug: 'smf-battery-4-5ah',
    specs: {
      Brand: 'XXXX',
      Voltage: '12 V',
      Capacity: '4.5 Ah',
      Technology: 'VRLA / AGM',
      Maintenance: 'Sealed, no water top-ups',
    },
    uses: 'Emergency lighting, alarms and compact standby equipment.',
    question: 'How can I confirm the brand and dimensions?',
    answer:
      'Request a quote with the original model, battery label and available space so Digitek can confirm the exact replacement.',
    name: 'SMF Battery 4.5 Ah',
    category: 'SMF batteries',
    rating: '12 V · 4.5 Ah',
    image: null,
    description: 'Compact standby battery for emergency lights, alarms and desktop UPS units.',
    features: ['Brand: XXXX', 'Sealed VRLA construction'],
  },
  {
    slug: 'automatic-transfer-switch',
    specs: {
      Model: 'XXXX',
      Voltage: '230 V',
      'Current options': '16 A / 32 A',
      Inputs: 'Two AC feeds',
      Mounting: 'Rack',
    },
    uses: 'Rack equipment with a single power inlet and access to two power feeds.',
    question: 'Does a transfer switch provide battery backup?',
    answer:
      'It selects between two power feeds. Backup time depends on the sources connected to the switch.',
    name: 'Automatic Transfer Switch',
    category: 'Transfer switches',
    rating: '230 V · 16 A / 32 A',
    image: null,
    description: 'Rack ATS for switching between two independent AC power sources.',
    features: ['Dual AC inputs', 'Rack mounting', 'Model: XXXX'],
  },
]

export const groups = [...new Set(products.map((item) => item.category))]
export const general = 'General enquiry'
