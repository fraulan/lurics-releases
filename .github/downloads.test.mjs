import assert from 'node:assert/strict'
import test from 'node:test'
import {count} from './downloads.mjs'

const asset = {name:'Lurics-Setup.exe', id:1, download_count:35, state:'uploaded'}
const release = {published_at:'2026-01-01', draft:false, assets:[asset]}
const extra = { ...asset, id:2, download_count:10 }

test('sum installers across pages including public prereleases, excluding drafts and other assets', async () => {
  const pages = [
    [release, ...Array(99).fill({...release, draft:true})],
    [{...release, prerelease:true, assets:[extra, {...asset,name:'Lurics-Setup.exe.sha256'},
      {...asset,name:'latest.json'}, {...asset,name:'PRIVACY.txt'}, {...asset,state:'starter'}]}]
  ]
  assert.equal(await count(async url => pages[Number(new URL(url).searchParams.get('page'))-1]), 45)
})
test('invalid or incomplete data never replaces a working badge', async () => {
  await assert.rejects(count(async () => []))
  await assert.rejects(count(async () => [release, release]))
  await assert.rejects(count(async () => [{...release,assets:[{...asset,download_count:null}]}]))
})
