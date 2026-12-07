import type { SampleThermalState } from '../../types/thermal'
import { ambientTemperature, thermalProfile } from './profiles'

// Fraction of the nominal path from ambient to a heated solid's teaching milestone.
// Derived from existing thermal state; it is not a measured temperature or reaction extent.
export function heatProgress(thermal: SampleThermalState): number | null {
  if (thermal.kind !== 'r7' && thermal.kind !== 'r8') return null
  if (thermal.completed) return 1
  if (thermal.temperature === null || !Number.isFinite(thermal.temperature)) return null
  const marker = thermalProfile(thermal.kind, 'beaker')?.marker
  if (marker === undefined) return null
  return Math.min(1, Math.max(0, (thermal.temperature - ambientTemperature) / (marker - ambientTemperature)))
}
