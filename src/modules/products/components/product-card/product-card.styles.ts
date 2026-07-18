import { cva } from 'class-variance-authority'

export const styles = {
  card: cva('flex items-center gap-3 rounded-lg border border-default-200 p-4 transition-colors hover:bg-default-100', {
    variants: {
      variant: {
        default: '',
        compact: 'gap-2 p-2',
      },
      clickable: {
        true: 'cursor-pointer',
        false: '',
      },
    },
    defaultVariants: {
      variant: 'default',
      clickable: false,
    },
  }),
  image: cva('h-12 w-12 rounded-md object-cover'),
  body: cva('flex flex-1 flex-col'),
  productName: cva('text-foreground font-medium'),
  productPrice: cva('text-default-500 text-sm'),
  hint: cva('text-primary text-xs'),
}
