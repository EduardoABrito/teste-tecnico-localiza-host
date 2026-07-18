/**
 * Chave dos filtros de listagem de produtos sincronizados com a querystring
 * via `nuqs`. `'page'` é tratado separadamente porque é numérico.
 */
export type ProductFilterKey = 'search' | 'category'
