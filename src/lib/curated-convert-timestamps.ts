/**
 * Curated /convert/[timestamp] paths for pSEO (sitemap + generator list).
 * Cap prevents unbounded ISR writes from bot-scanned arbitrary numbers.
 */
const CURATED_UNIX_SECONDS = [
  '0',
  '946684800', // 2000-01-01 UTC
  '2147483647', // Y2038 32-bit
  '1000000000',
  '1500000000',
  '1700000000',
  '1750000000',
  '1764581115',
  '1733529600',
  '1704067200', // 2024-01-01
  '1735689600', // 2025-01-01
  '1767225600', // 2026-01-01
] as const

/** Explicit millisecond variants (13-digit queries). */
const CURATED_UNIX_MILLISECONDS = [
  '1764581115000',
  '1733529600000',
  '1704067200000',
  '1735689600000',
  '1767225600000',
] as const

const MAX_CURATED = 500

export function getCuratedConvertTimestamps(): string[] {
  const seen = new Set<string>()

  for (const sec of CURATED_UNIX_SECONDS) {
    seen.add(sec)
    const n = Number(sec)
    if (Number.isFinite(n)) {
      seen.add(String(Math.trunc(n * 1000)))
    }
  }

  for (const ms of CURATED_UNIX_MILLISECONDS) {
    seen.add(ms)
  }

  return [...seen].slice(0, MAX_CURATED)
}

export const CURATED_CONVERT_TIMESTAMP_COUNT = getCuratedConvertTimestamps().length