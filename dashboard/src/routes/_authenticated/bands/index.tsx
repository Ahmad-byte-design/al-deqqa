import { createFileRoute } from '@tanstack/react-router'
import { Bands } from '@/features/bands'

export const Route = createFileRoute('/_authenticated/bands/')({
  component: Bands,
})
