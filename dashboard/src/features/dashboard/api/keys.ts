export const dashboardKeys = {
  all: ['dashboard'] as const,
  bookings: () => [...dashboardKeys.all, 'bookings'] as const,
  users: () => [...dashboardKeys.all, 'users'] as const,
  bands: () => [...dashboardKeys.all, 'bands'] as const,
}
