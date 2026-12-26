// Static entry files let a shared route open on a normal static host.
import { readFile, writeFile, mkdir } from 'node:fs/promises'
import { products } from '../src/products.js'
import { industries, services, modelPath, industryPath } from '../src/content.js'
const pages = [
  ['/products', 'Product catalogue'],
  ['/solutions', 'Industry solutions'],
  ['/company', 'About Digitek'],
  ['/resources', 'Downloads'],
  ['/enquiry', 'Enquiries'],
  ['/services', 'Services'],
  ['/finder', 'Product finder'],
  ...products.map((p) => [modelPath(p), p.name, p.description]),
  ...industries.map((i) => [industryPath(i), i.name, i.focus]),
  ...services.map((s) => ['/services/' + s.id, s.name, s.summary]),
]
const main = await readFile('dist/index.html', 'utf8')
const escape = (s) => s.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;')
for (const [path, title, description] of pages) {
  const html = main
    .replace(/<title>.*?<\/title>/, '<title>' + escape(title) + ' | Digitek Power Systems</title>')
    .replace(/<link rel="preload".*?>/, '')
    .replace(
      /<meta name="description".*?>/,
      '<meta name="description" content="' +
        escape(description || title + ' from Digitek Power Systems.') +
        '" />',
    )
  await mkdir('dist' + path, { recursive: true })
  await writeFile('dist' + path + '/index.html', html)
}
await writeFile('dist/404.html', main)
