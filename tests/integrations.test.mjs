import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
const source=await readFile(new URL('../src/integrations.js',import.meta.url),'utf8');
const {integrationStatus,requireReady}=await import('data:text/javascript;base64,'+Buffer.from(source).toString('base64'));
const registry=JSON.parse(await readFile(new URL('../config/integrations.json',import.meta.url),'utf8'));
test('registry contains 25 unique candidates',()=>{assert.equal(registry.integrations.length,25);assert.equal(new Set(registry.integrations.map(x=>x.repository)).size,25)});
test('unreviewed integrations fail closed',()=>{assert.equal(integrationStatus(registry).filter(x=>x.ready).length,0);assert.throws(()=>requireReady(registry,{},registry.integrations[0].repository))});
test('research entries cannot become executable creative tools',()=>{const entry={repository:'example/research',category:'educational_research',enabled:true};const reviews={[entry.repository]:{licenseApproved:true,securityApproved:true,runtimeTestPassed:true,freeAllowanceVerified:true}};assert.equal(integrationStatus({integrations:[entry]},reviews)[0].ready,false)});
