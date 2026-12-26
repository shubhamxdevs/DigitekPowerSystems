import { PDFDocument, StandardFonts, rgb } from 'pdf-lib'
import { readFile, writeFile, mkdir } from 'node:fs/promises'
import { products } from '../src/products.js'
import { business } from '../config.js'
import { known } from '../src/content.js'
const directory = 'public/downloads'
await mkdir(directory, { recursive: true })
const all = await PDFDocument.create()
all.setTitle('Digitek Power Systems | Product catalogue')
const ink = rgb(0.035, 0.09, 0.18),
  blue = rgb(0.42, 0.67, 1),
  mute = rgb(0.28, 0.35, 0.46),
  grey = rgb(0.93, 0.96, 1),
  white = rgb(1, 1, 1)
for (const item of products) {
  const doc = await PDFDocument.create()
  doc.setTitle(item.name + ' | Digitek Power Systems')
  const page = doc.addPage([595, 842])
  const regular = await doc.embedFont(StandardFonts.Helvetica)
  const bold = await doc.embedFont(StandardFonts.HelveticaBold)
  function text(value, x, y, size = 11, font = regular, color = ink, width = 510) {
    while (size > 6 && font.widthOfTextAtSize(value, size) > width) size -= 0.5
    page.drawText(value, { x, y, size, font, color, lineHeight: size + 4 })
  }
  function box(x, y, width, height, color) {
    page.drawRectangle({ x, y, width, height, color })
  }
  box(0, 750, 595, 92, ink)
  box(0, 746, 595, 4, blue)
  text('DIGITEK', 40, 793, 24, bold, blue)
  text('POWER SYSTEMS', 41, 775, 10, bold, white)
  text('PRODUCT DATA SHEET', 440, 790, 10, bold, white)
  text(item.category.toUpperCase(), 40, 695, 10, bold, mute)
  text(item.name, 40, 652, 29, bold, ink, 318)
  text(item.rating, 40, 624, 15, regular, mute, 310)
  if (item.image) {
    const img = await doc.embedJpg(await readFile('public' + item.image))
    const { width, height } = img.scaleToFit(160, 120)
    page.drawImage(img, { x: 469 - width / 2, y: 662 - height / 2, width, height })
  }
  page.drawText(item.description, {
    x: 40,
    y: 569,
    font: regular,
    size: 12,
    lineHeight: 18,
    maxWidth: 510,
    color: mute,
  })
  text('TECHNICAL SPECIFICATIONS', 40, 495, 11, bold)
  Object.entries(item.specs).forEach(([key, value], i) => {
    if (i % 2 === 0) box(40, 451 - 33 * i, 515, 33, grey)
    text(key, 52, 463 - 33 * i, 11, regular, mute)
    text(known(value) ? value : 'Confirm with Digitek', 236, 463 - 33 * i, 11, bold)
  })
  text('FEATURES', 40, 251, 11, bold)
  item.features.filter(known).forEach((feature, i) => {
    box(41, 221 - 19 * i, 6, 6, blue)
    text(feature, 58, 220 - 19 * i)
  })
  text('APPLICATIONS', 40, 151, 11, bold)
  text(item.uses, 40, 125, 11, regular, mute)
  box(0, 0, 595, 87, ink)
  text('Confirm model, fit and availability with Digitek before ordering.', 40, 53, 11, bold, white)
  text(
    [business.email, business.phone].filter(known).join('   /   ') ||
      'Digitek Power Systems   /   Product enquiries',
    40,
    28,
    10,
    regular,
    blue,
  )
  await writeFile(directory + '/' + item.slug + '.pdf', await doc.save())
  const [copy] = await all.copyPages(doc, [0])
  all.addPage(copy)
}
await writeFile(directory + '/digitek-catalogue.pdf', await all.save())
