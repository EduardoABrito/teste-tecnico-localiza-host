import { cva } from 'class-variance-authority'

export const styles = {
  screen: cva('mx-auto flex max-w-4xl flex-col gap-6 px-4 py-12 text-center md:py-20'),
  title: cva('text-3xl font-bold text-primary md:text-4xl'),
  subtitle: cva('text-lg text-default-700'),
  description: cva('text-default-600'),
  ctaWrapper: cva('flex flex-wrap items-center justify-center gap-4'),
}
