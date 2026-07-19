import { cva } from 'class-variance-authority'

export const styles = {
  container: cva('mx-auto flex max-w-5xl flex-col gap-6 px-4 py-8'),
  header: cva('flex items-center justify-between gap-4'),
  title: cva('text-primary text-2xl font-bold'),
  subtitle: cva('text-default-600'),
  search: cva('w-full max-w-sm rounded-md border border-default-200 px-3 py-2 text-sm'),
  errorWrapper: cva('flex flex-col gap-2'),
  errorTitle: cva('text-danger'),
  empty: cva('text-default-500'),
}
