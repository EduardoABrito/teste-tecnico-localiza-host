import { cva } from 'class-variance-authority'

export const styles = {
  container: cva('flex min-h-screen flex-col items-center justify-center gap-4 p-8'),
  spinner: cva('border-default-300 border-t-primary h-12 w-12 animate-spin rounded-full border-4 border-solid'),
  message: cva('text-default-700 text-base'),
}
