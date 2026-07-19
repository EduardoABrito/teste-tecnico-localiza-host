import { cva } from 'class-variance-authority'

export const styles = {
  grid: cva('grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3'),
  card: cva('flex flex-col gap-3'),
  header: cva('flex items-center gap-3'),
  info: cva('flex flex-col min-w-0'),
  name: cva('truncate font-semibold text-default-900'),
  email: cva('truncate text-sm text-default-500'),
  detail: cva('text-sm text-default-700'),
  detailLabel: cva('font-medium text-default-500'),
  actions: cva('flex gap-2'),
}
