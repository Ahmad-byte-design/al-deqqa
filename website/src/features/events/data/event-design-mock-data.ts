import type { ApiBand, ApiEventType, ApiPerformance, ApiTheme } from '@/shared/api'

export const MOCK_EVENT_TYPES: ApiEventType[] = [
  { id: 'mock-wedding', name: 'زواج' },
  { id: 'mock-engagement', name: 'خطوبة' },
  { id: 'mock-graduation', name: 'تخرج' },
  { id: 'mock-birthday', name: 'عيد ميلاد' },
  { id: 'mock-opening', name: 'افتتاح' },
  { id: 'mock-homecoming', name: 'عودة مغترب' },
]

export const MOCK_THEMES: ApiTheme[] = [
  { id: 'mock-arab', name: 'عربي وشرق أوسطي', styles: [
    { id: 'mock-gulf', name: 'خليجي', theme: { id: 'mock-arab', name: 'عربي وشرق أوسطي' } },
    { id: 'mock-iraqi', name: 'عراقي', theme: { id: 'mock-arab', name: 'عربي وشرق أوسطي' } },
    { id: 'mock-egyptian', name: 'مصري', theme: { id: 'mock-arab', name: 'عربي وشرق أوسطي' } },
    { id: 'mock-levantine', name: 'شامي', theme: { id: 'mock-arab', name: 'عربي وشرق أوسطي' } },
  ]},
  { id: 'mock-asian', name: 'آسيوي', styles: [
    { id: 'mock-pakistani', name: 'باكستاني', theme: { id: 'mock-asian', name: 'آسيوي' } },
    { id: 'mock-chinese', name: 'صيني', theme: { id: 'mock-asian', name: 'آسيوي' } },
    { id: 'mock-korean', name: 'كوري', theme: { id: 'mock-asian', name: 'آسيوي' } },
    { id: 'mock-indian', name: 'هندي', theme: { id: 'mock-asian', name: 'آسيوي' } },
  ]},
  { id: 'mock-african', name: 'أفريقي', styles: [] },
  { id: 'mock-latin', name: 'لاتيني', styles: [] },
  { id: 'mock-european', name: 'أوروبي', styles: [] },
]

export const MOCK_PERFORMANCES: ApiPerformance[] = [
  { id: 'mock-perf-dabka', name: 'دبكة', durationMinutes: 30, defaultPerformersCount: 6, estimatedPrice: '50', style: { id: 'mock-levantine', name: 'شامي', theme: { id: 'mock-arab', name: 'عربي وشرق أوسطي' } } },
  { id: 'mock-perf-shami', name: 'عراضة شامية', durationMinutes: 30, defaultPerformersCount: 6, estimatedPrice: '100', style: { id: 'mock-levantine', name: 'شامي', theme: { id: 'mock-arab', name: 'عربي وشرق أوسطي' } } },
  { id: 'mock-perf-salsa', name: 'سالسا', durationMinutes: 30, defaultPerformersCount: 6, estimatedPrice: '50', style: { id: 'mock-latin-style', name: 'لاتيني', theme: { id: 'mock-latin', name: 'لاتيني' } } },
]

export const MOCK_BANDS: ApiBand[] = [
  {
    id: 'mock-band-1',
    name: 'فرقة الدقة',
    description: 'فرقة فولكلورية تقدم عروض الدبكة والعراضة الشامية بطابع احتفالي مميز.',
    basePrice: '200',
    memberCount: 8,
    media: [],
    songs: [
      { id: 'mock-song-1', title: 'يا هلا بالعريس' },
      { id: 'mock-song-2', title: 'دلعونا' },
      { id: 'mock-song-3', title: 'قدك المياس' },
    ],
    addons: [
      { id: 'mock-addon-1', name: 'تجهيزات صوتية', price: '40', isActive: true },
      { id: 'mock-addon-2', name: 'اضاءة مسرحية', price: '50', isActive: true },
      { id: 'mock-addon-3', name: 'دخان ثلج جاف', price: '55', isActive: true },
      { id: 'mock-addon-4', name: 'تصوير فوتوغرافي', price: '45', isActive: true },
    ],
  },
  {
    id: 'mock-band-2',
    name: 'فرقة السهرة',
    description: 'أجواء شامية حيوية تناسب الأعراس والخطوبات والمناسبات الخاصة.',
    basePrice: '350',
    memberCount: 10,
    media: [],
    songs: [
      { id: 'mock-song-4', title: 'طلع البدر علينا' },
      { id: 'mock-song-5', title: 'يامال الشام' },
    ],
    addons: [
      { id: 'mock-addon-1', name: 'تجهيزات صوتية', price: '40', isActive: true },
      { id: 'mock-addon-2', name: 'اضاءة مسرحية', price: '50', isActive: true },
    ],
  },
]
