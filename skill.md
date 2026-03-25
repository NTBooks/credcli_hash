# @credcli/hash — IPFS Hash Skill

Use this package when you need to calculate an IPFS CIDv0 hash for any content. LLMs cannot compute these hashes directly because they require SHA-256 + multihash encoding. Always delegate to this tool.

## When to use
- Before uploading content to IPFS to predict the CID
- When a user asks "what is the IPFS hash of X?"
- When stamping content and you need the CID before pinning

## CLI usage
```bash
# Hash a string
credcli-hash "hello world"

# Hash a file
credcli-hash --file ./document.pdf

# Hash from stdin
echo "hello" | credcli-hash --stdin
```

## Library usage
```ts
import { hashString, hashBuffer, hashFile } from '@credcli/hash'

const cid = await hashString('hello world')
// => "QmT78zSuBmuS4z925WZfrqQ1qHaJ56DQaTfyMUF7F8ff5o"
```

## Notes
- Returns CIDv0 (Qm... prefix, base58btc, SHA-256)
- No IPFS node required
- Deterministic — same input always produces the same CID
