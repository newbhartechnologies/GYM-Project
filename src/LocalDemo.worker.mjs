import { PGlite } from '@electric-sql/pglite'
import { demoError, publicIdentity, reject, runAction, selectRole } from '../demo/actions.mjs'
import { makeTemplate } from '../demo/seed.mjs'

const databaseName = 'fitstreak-fictional-demo-v1'
async function loadMigrations() {
  const response = await fetch('/api/demo-migrations')
  if (!response.ok) throw new Error('Failed to load demo database migrations.')
  const data = await response.json()
  return data.migrations
}
let storage
let group
let queue = Promise.resolve()

function openStorage() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(databaseName, 1)
    request.onupgradeneeded = () => request.result.createObjectStore('workspace')
    request.onsuccess = () => resolve(request.result)
    request.onerror = () => reject(request.error)
  })
}

async function snapshot(value, key = 'current') {
  storage ??= openStorage().catch(error => { storage = undefined; throw error })
  const db = await storage
  return new Promise((resolve, reject) => {
    const transaction = db.transaction('workspace', value ? 'readwrite' : 'readonly')
    const store = transaction.objectStore('workspace')
    const request = value ? store.put(value, 'current') : store.get(key)
    if (value) store.put(value.version, 'version')
    transaction.oncomplete = () => resolve(request.result)
    transaction.onabort = () => reject(transaction.error)
  })
}

async function withWorkspace(action) {
  // Serialize writes across tabs so each write starts from the latest committed image.
  return navigator.locks.request(databaseName, async () => {
    try {
      const version = await snapshot(undefined, 'version')
      if (!group || group.version !== version) {
        let saved = await snapshot()
        if (!saved) {
          const migrationSql = await loadMigrations()
          const template = await makeTemplate(migrationSql, () => crypto.randomUUID())
          saved = { template, version: crypto.randomUUID() }
          await snapshot(saved)
        }
        await group?.engine.close()
        group = undefined
        const engine = await PGlite.create({ loadDataDir: saved.image ?? saved.template.image })
        group = { engine, template: saved.template, version: saved.version }
      }
      const [result, change] = await action()
      if (change) {
        const version = crypto.randomUUID()
        if (change === 'reset') {
          await snapshot({ template: group.template, version })
        } else {
          await snapshot({ template: group.template, image: await group.engine.dumpDataDir('gzip'), version })
          group.version = version
        }
      }
      return result
    } catch (error) {
      // Discard the in-memory copy if the transaction or its durable snapshot failed.
      await group?.engine.close()
      group = undefined
      throw error
    }
  })
}

async function respond({ path, method, headers, body, selection }) {
  const url = new URL(path, self.location.origin)
  const route = url.pathname.slice('/api/demo/'.length)
  const launching = route === 'launch' && method === 'POST'
  if (!launching && !selection) return [401, { message: 'Launch a demo role to start a session.' }]
  if (['touch', 'exit'].includes(route) && method === 'POST') return [204, null]
  if (!navigator.locks) return [503, { message: 'Open the browser demo using HTTPS or localhost.' }]
  try {
    return await withWorkspace(async () => {
      const session = selectRole(group, launching ? body : selection)
      const identity = publicIdentity(session, null)
      if (launching || (route === 'session' && method === 'GET')) return [[200, identity]]
      if (route === 'reset' && method === 'POST') return [[200, identity], 'reset']
      if (!url.pathname.startsWith('/api/demo/rest/v1/') && !['simulate-qr', 'simulate-reminder', 'visitor'].includes(route)) {
        reject(404, 'Unknown demo action.')
      }
      const result = await runAction(session, url, method, headers, body)
      return [result, method !== 'GET' ? 'save' : undefined]
    })
  } catch (error) {
    if (error instanceof DOMException) {
      return [503, { message: 'Browser storage is unavailable or full. Free some space or open the demo in a browser that allows site storage.' }]
    }
    return demoError(error)
  }
}

self.onmessage = ({ data: { id, ...request } }) => {
  const task = queue.then(() => respond(request))
  queue = task.catch(() => undefined)
  void task.then(result => self.postMessage({ id, result })).catch(error => {
    self.postMessage({ id, result: demoError(error) })
  })
}
