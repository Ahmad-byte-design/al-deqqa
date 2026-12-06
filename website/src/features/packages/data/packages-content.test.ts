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
    expect(filterPackageBands(packageBands, ['anyone', 'arada-dabke'])).toHaveLength(4)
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

  it('combines options from the same group with OR and different groups with AND', () => {
    expect(filterPackageBands(packageBands, ['shami', 'indian'])).toHaveLength(6)
    expect(filterPackageBands(packageBands, ['korean', 'arada-dabke'])).toEqual([])
    expect(
      filterPackageBands(packageBands, ['men', 'arada-dabke']).map((band) => band.id),
    ).toEqual(['aldqa', 'leiali-al-sham'])
  })

  it('filters by type and theme', () => {
    expect(filterPackageBands(packageBands, ['arabic-middle-east'])).toHaveLength(6)
    expect(filterPackageBands(packageBands, ['asian'])).toHaveLength(0)
    expect(filterPackageBands(packageBands, ['arabic-middle-east', 'shami'])).toHaveLength(6)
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
    expect(selectPackageFilter(['men'], 'theme', 'shami')).toEqual([
      'men',
      'shami',
      'arabic-middle-east',
    ])
    expect(selectPackageFilter(['men'], 'theme', 'women')).toEqual(['men'])
  })

  it('clears dependent theme and performance when type changes', () => {
    expect(
      selectPackageFilter(
        ['arabic-middle-east', 'shami', 'arada-dabke', 'men'],
        'type',
        'asian',
      ),
    ).toEqual(['men', 'asian'])
  })

  it('clears dependent performance when theme changes', () => {
    expect(
      selectPackageFilter(
        ['arabic-middle-east', 'shami', 'arada-dabke'],
        'theme',
        'lebanese',
      ).sort(),
    ).toEqual(['arabic-middle-east', 'lebanese'].sort())
  })
})
