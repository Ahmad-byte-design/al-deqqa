import { createFileRoute } from '@tanstack/react-router'
import { EventTypesPage } from '@/features/event-types'

export const Route = createFileRoute('/_authenticated/event-types/')({
  component: EventTypesPage,
})
