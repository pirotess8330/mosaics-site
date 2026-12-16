import fs from 'node:fs';import assert from 'node:assert/strict';
const input=process.argv[2];assert(input,'Pass the existing VP central or product media manifest path; never scrape private Drive sources.');
const full=JSON.parse(fs.readFileSync(input)),key='cursed-gem-mosaics',product=full.products[key];assert(product,'Missing canonical product media entry');
const ids=new Set([...product.assets,...Object.values(product.sharedAssets).flat()]);
const assets=full.assets.filter(a=>ids.has(a.id));assert.equal(assets.length,ids.size,'Unresolved shared media reference');
fs.writeFileSync('src/data/shared-media-manifest.json',JSON.stringify({...full,products:{[key]:product},assets},null,2)+'\n');
console.log('Updated offline filtered snapshot from the existing central registry; no image copies or new asset URLs.');
