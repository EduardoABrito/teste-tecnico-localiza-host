import { cva } from 'class-variance-authority'

export const styles = {
  backdrop: cva('fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4'),
  dialog: cva('w-full max-w-md rounded-lg bg-content1 p-6 shadow-xl'),
  title: cva('text-lg font-semibold text-default-900'),
  message: cva('mt-2 text-sm text-default-600'),
  actions: cva('mt-6 flex justify-end gap-3'),
}
