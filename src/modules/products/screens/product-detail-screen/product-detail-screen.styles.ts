import { cva } from 'class-variance-authority'

export const styles = {
  container: cva('mx-auto flex max-w-3xl flex-col gap-6 px-4 py-8'),
  header: cva('flex items-center justify-between gap-4'),
  row: cva('flex flex-col gap-1'),
  loading: cva('text-default-500 p-6'),
  title: cva('text-primary text-2xl font-bold'),
  errorTitle: cva('text-danger text-2xl font-bold'),
  notFoundDescription: cva('text-default-700'),
  card: cva('border-default-200 flex flex-col gap-4 rounded-lg border p-6'),
  metaLabel: cva('text-default-500 text-sm'),
  metaValue: cva('font-medium'),
  priceValue: cva('text-xl font-bold'),
  description: cva('text-default-700'),
}
