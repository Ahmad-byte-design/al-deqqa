import { describe, expect, it } from 'vitest'
import {
  filterPackageBands,
  packageBands,
  selectPackageFilter,
} from './packages-content'

describe('filterPackageBands', () => {
  it('returns every band when no facet is active', () => {
    expect(filterPackageBands(packageBands, [])).toHaveLength(6)
  })

  it('treats anyone as a gender wildcard', () => {
    expect(filterPackageBands(packageBands, ['anyone'])).toHaveLength(6)
    expect(filterPackageBands(packageBands, ['anyone', 'men', 'women'])).toHaveLength(6)
    expect(filterPackageBands(packageBands, ['anyone', 'dabkeDance'])).toHaveLength(4)
  })

  it('filters each gender separately', () => {
    expect(filterPackageBands(packageBands, ['men']).map((band) => band.id)).toEqual([
      'aldqa',
      'leiali-al-sham',
    ])
    expect(filterPackageBands(packageBands, ['women']).map((band) => band.id)).toEqual([
      'daqqa-wa-farha',
    ])
    expect(filterPackageBands(packageBands, ['mixed']).map((band) => band.id)).toEqual([
      'laylat-tarab',
      'saharat-al-sham',
      'ahl-al-farah',
    ])
  })

  it('combines type alternatives and other facets with AND', () => {
    expect(filterPackageBands(packageBands, ['shami', 'indian'])).toHaveLength(6)
    expect(filterPackageBands(packageBands, ['korean', 'dabkeDance'])).toEqual([])
    expect(
      filterPackageBands(packageBands, ['men', 'dabkeDance']).map((band) => band.id),
    ).toEqual(['aldqa', 'leiali-al-sham'])
  })
})

describe('selectPackageFilter', () => {
  it('replaces the existing selection in the same facet', () => {
    expect(selectPackageFilter(['men', 'shami'], 'gender', 'women')).toEqual([
      'shami',
      'women',
    ])
    expect(selectPackageFilter(['men', 'shami'], 'gender', null)).toEqual(['shami'])
  })

  it('keeps other facets and rejects a value from another facet', () => {
    expect(selectPackageFilter(['men'], 'type', 'shami')).toEqual(['men', 'shami'])
    expect(selectPackageFilter(['men'], 'type', 'women')).toEqual(['men'])
  })
})
