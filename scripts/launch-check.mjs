import fs from 'node:fs';import assert from 'node:assert/strict';import crypto from 'node:crypto';
const config=JSON.parse(fs.readFileSync('src/data/site.config.json')),approval=JSON.parse(fs.readFileSync('launch-approval.json'));
assert.equal(approval.approved,true,'Publication not authorized');for(const [key,value]of Object.entries(config.publication))assert.equal(value,true,'Unapproved publication dependency: '+key);
const routes=JSON.parse(fs.readFileSync('src/data/routes.json'));assert(routes.every(r=>r.contentApproved&&r.description),'All route content and metadata require approval');
assert(config.repository&&config.metadataDescription,'Confirm repository and final SEO description');assert(config.support.email,'Confirm app support contact');assert(config.media.hero&&config.media.socialImage,'Approved Marketing HQ artwork required');
assert(!fs.readFileSync('src/components/MarketingContent.astro','utf8').includes('has not been delivered'),'Marketing composition pending');
const bytes=fs.readFileSync('publication-inventory.json');assert.equal(approval.publicInventorySha256,crypto.createHash('sha256').update(bytes).digest('hex'),'Exact inventory needs approval');
const walk=(p='.')=>fs.readdirSync(p,{withFileTypes:true}).flatMap(e=>['.git','node_modules','dist','.astro'].includes(e.name)?[]:e.isDirectory()?walk(p+'/'+e.name):[(p==='.'?'':p+'/')+e.name]);const inventory=JSON.parse(bytes);assert.deepEqual(walk().sort(),[...inventory.files.map(f=>f.path),'launch-approval.json','publication-inventory.json'].sort());for(const f of inventory.files)assert.equal(crypto.createHash('sha256').update(fs.readFileSync(f.path)).digest('hex'),f.sha256);
console.log('Exact approved deployment inventory verified');
