import { preview } from 'vite'
import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'
import { extname, resolve, sep } from 'node:path'

export default async function setup() {
  const port = Number(process.env.FITSTREAK_TEST_PORT || 4181)
  if (process.env.FITSTREAK_STATIC) {
    const root = resolve('dist')
    const types = {'.html':'text/html','.js':'text/javascript','.css':'text/css','.wasm':'application/wasm'}
    const server = createServer(async (req,res) => {
      const path = new URL(req.url,'http://localhost').pathname
      if (path.startsWith('/api/')) { res.writeHead(404); res.end(); return }
      const file = resolve(root,'.'+path)
      try {
        if (file !== root && !file.startsWith(root+sep)) throw new Error('Outside dist')
        const target = extname(path) ? file : resolve(root,'index.html')
        const contents = await readFile(target)
        res.writeHead(200,{'Content-Type':types[extname(target)] ?? 'application/octet-stream'})
        res.end(contents)
      } catch { res.writeHead(404); res.end() }
    })
    await new Promise((resolve,reject)=>server.once('error',reject).listen(port,'127.0.0.1',resolve))
    return async () => {
      server.closeAllConnections()
      await new Promise((resolve,reject)=>server.close(error=>error ? reject(error) : resolve()))
    }
  }
  const server = await preview({preview:{host:'127.0.0.1',port,strictPort:true}})
  return async () => {
    server.httpServer.closeAllConnections()
    await new Promise((resolve,reject) => {
      server.httpServer.close(error => error ? reject(error) : resolve())
    })
  }
}
