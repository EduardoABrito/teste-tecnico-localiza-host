import { cva } from 'class-variance-authority'

export const styles = {
  header: cva('sticky top-0 z-50 flex flex-col'),
  // O footer é `md:fixed bottom-0` — reserva espaço no fim do conteúdo (só no md+,
  // onde ele fica fixo) pra não cobrir os últimos elementos (ex.: botão "Salvar").
  content: cva('md:pb-24'),
}
