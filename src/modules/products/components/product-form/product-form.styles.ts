import { cva } from 'class-variance-authority'

export const styles = {
  container: cva('mx-auto flex max-w-2xl flex-col gap-6 px-4 py-8'),
  title: cva('text-primary text-2xl font-bold'),
  field: cva('flex flex-col gap-1'),
  fieldLabel: cva('text-sm font-medium'),
  input: cva('rounded-md border border-default-200 px-3 py-2 text-sm'),
  actions: cva('flex items-center justify-end gap-3'),
  error: cva('text-xs text-danger'),
}
