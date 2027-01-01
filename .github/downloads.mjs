import assert from 'node:assert/strict'
import {writeFile} from 'node:fs/promises'

const api = 'https://api.github.com/repos/fraulan/lurics-releases'
const token = process.env.GITHUB_TOKEN
async function request(url, options = {}) {
  const response = await fetch(url, {
    ...options, signal: AbortSignal.timeout(30000),
    headers: {Accept: 'application/vnd.github+json', ...(token && {Authorization: 'Bearer ' + token})}
  })
  if (!response.ok) throw Error(url + ' HTTP ' + response.status)
  return response.json()
}

export async function count(get = request) {
  let total = 0
  const seen = new Set()
  for (let page = 1; ; page++) {
    const releases = await get(api + '/releases?per_page=100&page=' + page)
    assert(Array.isArray(releases))
    for (const release of releases) {
      if (release.draft || !release.published_at) continue
      for (const asset of release.assets) {
        if (asset.name !== 'Lurics-Setup.exe' || asset.state !== 'uploaded') continue
        assert(Number.isSafeInteger(asset.id) && !seen.has(asset.id), 'Duplicate or invalid asset')
        assert(Number.isSafeInteger(asset.download_count) && asset.download_count >= 0)
        seen.add(asset.id)
        total += asset.download_count
      }
    }
    if (releases.length < 100) break
  }
  assert(seen.size > 0, 'No public installer found')
  return total
}

function badge(n) {
  const value = n.toLocaleString('en-US')
  const right = Math.max(32, 14 + value.length * 8)
  const width = 80 + right
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="20" role="img" aria-label="Installer downloads: ${value}">
  <title>Installer downloads: ${value}</title>
  <clipPath id="box"><rect width="${width}" height="20" rx="3"/></clipPath>
  <g clip-path="url(#box)"><rect width="80" height="20" fill="#555"/><rect x="80" width="${right}" height="20" fill="#16765b"/></g>
  <g fill="white" font-family="Verdana,DejaVu Sans,sans-serif" font-size="11" text-anchor="middle">
    <text x="40" y="14">downloads</text><text x="${80 + right/2}" y="14">${value}</text>
  </g>
</svg>\n`
}

if (process.argv[2] === '--publish' || process.argv[2] === '--output') {
  const total = await count()
  console.log('All public Lurics-Setup.exe downloads:', total)
  const svg = badge(total)
  if (process.argv[2] === '--output') {
    await writeFile(process.argv[3], svg)
  } else {
    const url = api + '/contents/downloads.svg'
    const branch = 'download-stats'
    const current = await request(url + '?ref=' + branch)
    if (Buffer.from(current.content, 'base64').toString() !== svg) {
      await request(url, {method:'PUT', body:JSON.stringify({
        branch, sha:current.sha, content:Buffer.from(svg).toString('base64'),
        message:'Refresh Windows installer downloads to ' + total
      })})
    }
  }
}
