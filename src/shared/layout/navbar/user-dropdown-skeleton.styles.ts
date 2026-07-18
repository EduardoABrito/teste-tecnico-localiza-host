import { cva } from 'class-variance-authority'

export const styles = {
  container: cva('flex items-center gap-3'),
  avatar: cva('flex h-10 w-10 rounded-full'),
  textWrapper: cva('w-44'),
  textBar: cva('h-3 rounded-lg'),
}
