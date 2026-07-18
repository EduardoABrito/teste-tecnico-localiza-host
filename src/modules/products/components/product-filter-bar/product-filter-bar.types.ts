export type ProductFilterBarParams = {
  search?: string
  category?: string
  onChange: (params: { key: 'search' | 'category'; value: string }) => void
  onClear: () => void
}
