import { cva } from 'class-variance-authority'

export const styles = {
  container: cva('inset-x-0 bottom-0 z-50 border-t bg-background/95 px-4 py-3 shadow-sm backdrop-blur-sm sm:px-6 md:fixed'),
  inner: cva('mx-auto flex w-full flex-col gap-3 sm:flex-row sm:items-center sm:justify-between'),
  brand: cva('flex items-center justify-between gap-3 sm:justify-start'),
  brandName: cva('text-base font-bold tracking-wide sm:text-lg'),
  copyright: cva('text-xs text-muted-foreground sm:hidden'),
  copyrightDesktop: cva('hidden text-sm text-muted-foreground sm:block'),
  social: cva('flex justify-center gap-2 sm:justify-end'),
  socialLink: cva('inline-flex h-10 w-10 items-center justify-center rounded text-danger hover:opacity-75'),
}
