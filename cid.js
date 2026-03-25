#!/usr/bin/env node
import { hashString, hashBuffer, hashFile } from './index.js'

const args = process.argv.slice(2)

async function main() {
  if (args.includes('--stdin')) {
    const chunks = []
    for await (const chunk of process.stdin) chunks.push(chunk)
    process.stdout.write(await hashBuffer(Buffer.concat(chunks)) + '\n')
    return
  }

  const fileIndex = args.indexOf('--file')
  if (fileIndex !== -1) {
    const filePath = args[fileIndex + 1]
    if (!filePath) { process.stderr.write('Error: --file requires a path\n'); process.exit(1) }
    process.stdout.write(await hashFile(filePath) + '\n')
    return
  }

  if (args.length > 0) {
    process.stdout.write(await hashString(args[0]) + '\n')
    return
  }

  process.stderr.write('Usage:\n  credcli-hash <text>\n  credcli-hash --file <path>\n  credcli-hash --stdin\n')
  process.exit(1)
}

main().catch((err) => { process.stderr.write(String(err) + '\n'); process.exit(1) })
