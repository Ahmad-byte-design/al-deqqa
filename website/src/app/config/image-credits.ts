export interface ImageCredit {
  id: string
  author: string
  license: string
  licenseUrl: string
  sourceUrl: string
}

/**
 * Attribution for the locally stored homepage photographs.
 * Full source and permission details live in public/images/home/image-sources.md.
 */
export const imageCredits: ImageCredit[] = [
  {
    id: 'wedding-band-procession',
    author: 'Globetrotter19',
    license: 'CC BY-SA 3.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0',
    sourceUrl:
      'https://commons.wikimedia.org/wiki/File:Music_band,_wedding_procession_and_Town_Hall,_2018_Balatonlelle.jpg',
  },
  {
    id: 'oud-player',
    author: 'alazaat',
    license: 'CC BY 2.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/2.0',
    sourceUrl: 'https://www.flickr.com/photos/21543443@N00/14196944003',
  },
  {
    id: 'dabke-troupe-01',
    author: 'Lebanon Ministry of Tourism',
    license: 'CC0 1.0',
    licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Lebanese_Dabke_Nasser_Makhoul_Troupe.jpg',
  },
  {
    id: 'damascus-courtyard',
    author: 'jemasmith',
    license: 'CC BY 2.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/2.0',
    sourceUrl: 'https://www.flickr.com/photos/26085795@N02/4767967706',
  },
  {
    id: 'daf-player',
    author: 'Hamed Saber',
    license: 'CC BY 2.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/2.0',
    sourceUrl: 'https://www.flickr.com/photos/44124425616@N01/269209852',
  },
  {
    id: 'jordanian-dabke',
    author: 'Unknown author',
    license: 'Public domain',
    licenseUrl: 'https://commons.wikimedia.org/wiki/File:King_Hussein_of_Jordan_dancing_dabkeh_with_bedouins,_1960.jpg',
    sourceUrl:
      'https://commons.wikimedia.org/wiki/File:King_Hussein_of_Jordan_dancing_dabkeh_with_bedouins,_1960.jpg',
  },
  {
    id: 'wedding-entrance',
    author: 'jumpyjodes',
    license: 'CC BY 2.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/2.0',
    sourceUrl: 'https://www.flickr.com/photos/24649496@N00/2565428627',
  },
  {
    id: 'arabic-singer',
    author: 'masser',
    license: 'CC BY-SA 2.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0',
    sourceUrl: 'https://www.flickr.com/photos/58762000@N00/1212757332',
  },
  {
    id: 'darbuka',
    author: 'montuno',
    license: 'CC BY-SA 2.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0',
    sourceUrl: 'https://www.flickr.com/photos/53556902@N00/4297374089',
  },
]
