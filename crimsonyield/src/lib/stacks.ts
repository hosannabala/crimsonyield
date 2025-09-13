/**
 * Mock Stacks integration helpers.
 * Replace with real @stacks/* usage for production.
 */

import CryptoJS from 'crypto-js'

export const generateMockWallet = (email: string) => {
  // deterministic-ish mock seed for demo only
  const seed = CryptoJS.SHA256(email + Date.now().toString()).toString().slice(0,64)
  const address = 'SP' + seed.slice(0,38)
  // mock encrypted private key
  const encrypted = CryptoJS.AES.encrypt(seed, 'demo-passphrase').toString()
  return {
    seed,
    address,
    encryptedKey: encrypted,
    network: 'testnet'
  }
}

export const decryptMockKey = (encrypted: string) => {
  try {
    const bytes = CryptoJS.AES.decrypt(encrypted, 'demo-passphrase')
    return bytes.toString(CryptoJS.enc.Utf8)
  } catch (err) {
    return null
  }
}