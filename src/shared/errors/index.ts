// Classes (runtime)
export type { AppErrorOptions } from './classes'
export { AppError, HttpError, NotFoundError, UnauthorizedError,ValidationError } from './classes'

// UI primitives reutilizáveis
export type {
  BaseErrorScreenAction,
  BaseErrorScreenParams,
  InternalErrorParams,
  NotFoundDataParams,
} from './components'
export { BaseErrorScreen, InternalError, NotFoundData } from './components'

// Screens full-page (rotas de erro)
export type {
  AuthErrorScreenParams,
  ForbiddenScreenParams,
  NotFoundScreenParams,
  UnauthorizedScreenParams,
} from './screens'
export { AuthErrorScreen,ForbiddenScreen, NotFoundScreen, UnauthorizedScreen } from './screens'

// Locales (registry per-module)
export { errorsLocales, type ErrorsMessages } from './locales'
