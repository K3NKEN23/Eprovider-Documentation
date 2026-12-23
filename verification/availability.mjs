// Read public URLs only. Do not log HTTP responses or credentials.
import { appendFile } from 'node:fs/promises'
import { setTimeout as wait } from 'node:timers/promises'

const targets = [
  ['Website', 'https://eprovider.site/', text => /<title>[^<]*EProvider/i.test(text) && text.includes('href="/status"')],
  ['Console', 'https://app.eprovider.site/login', text => /<script[^>]+src="\/assets\/index-/.test(text)],
  ['Documentation', 'https://app.eprovider.site/eproviderdocu', text => /<title>EProvider Documentation/i.test(text)],
  ['API', 'https://supa.eprovider.site/health', text => JSON.parse(text).ok === true],
  ['MCP discovery', 'https://supa.eprovider.site/.well-known/oauth-protected-resource/mcp',
    text => JSON.parse(text).resource === 'https://supa.eprovider.site/mcp'],
  ['Status page', 'https://eprovider.site/status', text => text.includes('Service uptime') && text.includes('Incident history')],
  ['Monitoring feed', 'https://eprovider.site/status/data.json', text => {
    const r = JSON.parse(text)
    const age = Date.now() - r.at
    return r.version === 1 && age >= -60000 && age < 180000 &&
      ['site','console','docs','api','mcp','database','storage'].every(k => r.services[k].result === 'pass')
  }]
]
async function check([name, url, validate]) {
  for (let attempt = 1; attempt <= 2; attempt++) {
    try {
      const response = await fetch(url, { redirect: 'error', credentials: 'omit',
        headers: { 'Cache-Control': 'no-cache' }, signal: AbortSignal.timeout(12000) })
      if (response.status === 200 && validate(await response.text()))
        return '| '+name+' | '+(attempt === 1 ? 'Passed' : 'Passed on retry')+' |'
    } catch { /* Publish only the outcome. */ }
    if (attempt === 1) await wait(10000)
  }
  return '| '+name+' | Failed |'
}
const lines = await Promise.all(targets.map(check))
const report = ['## External check · '+new Date().toISOString(), '', '| Target | Result |','| --- | --- |', ...lines,
  '', 'The feed check requires recent, passing results from the platform monitor. The other checks run directly from GitHub. See [service history](https://eprovider.site/status).', ''].join('\n')
console.log(report)
if (process.env.GITHUB_STEP_SUMMARY) await appendFile(process.env.GITHUB_STEP_SUMMARY, report)
if (lines.some(line => line.endsWith(' Failed |'))) process.exitCode = 1
