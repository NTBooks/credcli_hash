import Hash from 'ipfs-only-hash'
import { createReadStream } from 'fs'

export const hashString = (content) => Hash.of(content)
export const hashBuffer = (buf) => Hash.of(buf)
export const hashFile = (filePath) => Hash.of(createReadStream(filePath))
