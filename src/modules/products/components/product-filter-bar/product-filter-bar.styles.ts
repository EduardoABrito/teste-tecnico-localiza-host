import { cva } from 'class-variance-authority'

export const styles = {
  container: cva('flex flex-col gap-3 md:flex-row md:items-end'),
  searchField: cva('flex flex-1 flex-col gap-1 text-sm font-medium'),
  categoryField: cva('flex flex-col gap-1 text-sm font-medium md:w-56'),
  input: cva('border-default-200 rounded-md border px-3 py-2 text-sm'),
  select: cva('border-default-200 rounded-md border bg-white px-3 py-2 text-sm'),
}
