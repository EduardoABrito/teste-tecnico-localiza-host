import { cva } from 'class-variance-authority'

export const styles = {
  trigger: cva('flex cursor-pointer items-center gap-2'),
  greeting: cva('text-primary-dark hidden font-medium md:flex'),
  chevron: cva('transition-transform'),
  userItem: cva('hover:bg-transparent'),
  email: cva('text-primary-light'),
  actionItem: cva('font-bold'),
}
