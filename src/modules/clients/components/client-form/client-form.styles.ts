import { cva } from 'class-variance-authority'

export const styles = {
  container: cva('mx-auto flex max-w-2xl flex-col gap-6 px-4 py-8'),
  title: cva('text-primary text-2xl font-bold'),
  sectionTitle: cva('text-lg font-semibold text-default-800'),
  actions: cva('flex items-center justify-end gap-3'),
}
