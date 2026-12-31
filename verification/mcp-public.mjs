// Only reviewed public records belong here. Never pass logs, prompts from users or response bodies.
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';

const shape = (value, keys) => {
  assert(value && typeof value==='object' && !Array.isArray(value));
  assert.deepEqual(Object.keys(value).sort(), keys.split(' ').sort(), 'Unexpected MCP release fields');
};
function words(s, max=760) {
  assert(typeof s==='string' && s.length>=3 && s.length<=max && s.trim()===s);
  const prose = s.replace(/\x60[a-zA-Z0-9_./ -]{1,70}\x60/g,'code');
  assert(/^[\p{L}\p{N} ,.?!'’()-]+$/u.test(prose) && /^[\p{L}\p{N}]/u.test(prose)
    && !/(?:www\.|[a-z0-9]{32}|[a-f0-9]{8}-[a-f0-9]{4}-|(?:github_pat|ghp|sk|eyJ)[_-][\w-]{10,})/i.test(s),'Unsafe public release text');
}
const natural=n=>Number.isSafeInteger(n)&&n>=0&&n<=10000;
const tick=s=>String.fromCharCode(96)+s+String.fromCharCode(96);

export function verifiedReleases(records, previous=[]) {
  assert(Array.isArray(records) && records.length && records.length<=128);
  assert.deepEqual(records.slice(0,previous.length),previous,'Keep the published history and append corrections');
  const seen=new Set();
  for(const [i,r] of records.entries()) {
    shape(r,'date title summary details evidence'+(r.comparison?' comparison':''));
    assert(typeof r.date==='string' && /^\d{4}-\d{2}-\d{2}$/.test(r.date) && new Date(r.date).toISOString().slice(0,10)===r.date);
    assert(r.date >= (records[i-1]?.date||'') && r.date<=new Date(Date.now()+8*3600000).toISOString().slice(0,10));
    words(r.title,96); words(r.summary,220); words(r.evidence);
    assert(!seen.has(r.title)); seen.add(r.title);
    assert(Array.isArray(r.details)&&r.details.length>=1&&r.details.length<=8);
    for (const line of r.details) words(line);
    if (!r.comparison) continue;
    const m=r.comparison;
    shape(m,'project anonymous active readOnly noInputs clients before method question checks');
    assert.equal(m.project,'OUTFIELD Guide');
    for (const s of [m.before,m.method,m.question,m.checks]) words(s);
    const counts=[m.active,m.readOnly,m.noInputs];
    assert([m.anonymous,...counts].every(natural) && m.anonymous && m.active && m.active>=m.readOnly && m.readOnly>=m.noInputs);
    assert(Array.isArray(m.clients));
    assert.deepEqual(m.clients.map(c=>c.name),['ChatGPT','Claude','Gemini']);
    for (const c of m.clients) {
      shape(c,'name via deliveries direct trial production');
      assert(['discover_tools','documentation_read','get_platform_capabilities'].includes(c.via));
      assert(natural(c.deliveries)&&c.deliveries>0&&natural(c.direct));
      assert.deepEqual(c.trial,counts);assert.deepEqual(c.production,counts);
    }
  }
  return records;
}

export function releaseCopy(records) {
  const ordered=[...verifiedReleases(records)].reverse();
  const latest=ordered[0];
  const reference=ordered.map(r=>['### '+r.title, r.summary, ...r.details].join('\n\n')).join('\n\n');
  const verification=ordered.map(r=>{
    const paragraphs=['### '+r.title, r.date+' · '+r.evidence];
    const m=r.comparison;
    if (m) paragraphs.push(m.method,'> '+m.question,m.before,
      'The public catalog advertised '+m.anonymous+' tools. The '+m.project+' connection had '+m.active+' active tools, '+m.readOnly+' marked read-only and '+m.noInputs+' read-only tools with no required inputs. These counts describe that connection on the test date.',
      'Counts in both result columns follow that order. Deliveries and direct calls refer only to the scoped trial.',
      ['| Assistant | Existing read | Deliveries | Direct calls | Trial | After release |','| --- | --- | --- | --- | --- | --- |',
       ...m.clients.map(c=>'| '+[c.name,tick(c.via),c.deliveries,c.direct,c.trial.join(' / '),c.production.join(' / ')].join(' | ')+' |')].join('\n'),
      m.checks);
    return paragraphs.join('\n\n');
  }).join('\n\n');
  const guide=[latest.date+' · '+latest.summary,...latest.details].join('\n\n');
  const changes=ordered.map(r=>'- '+r.date+' · **'+r.title+'.** '+r.summary).join('\n');
  return {guide,reference,verification,changes};
}

export function releaseDigest(records) {
  return 'sha256:'+createHash('sha256').update(JSON.stringify(releaseCopy(records))).digest('hex');
}
