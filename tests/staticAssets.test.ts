import { existsSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'

describe('static document assets', () => {
  it('declares an icon so the browser does not request a missing /favicon.ico', () => {
    const html = readFileSync(resolve(__dirname, '../index.html'), 'utf8')
    const href = /<link[^>]+rel="icon"[^>]+href="([^"]+)"/.exec(html)?.[1]
    expect(href).toBeDefined()
    expect(existsSync(resolve(__dirname, '../public', href!.replace(/^\//, '')))).toBe(true)
  })
})
