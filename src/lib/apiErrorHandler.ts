import axios from "axios";

type ApiErrorType =
  | "HTTP_ERROR"
  | "NETWORK_ERROR"
  | "TIMEOUT_ERROR"
  | "CANCELED_ERROR"
  | "UNKNOWN_ERROR";

interface ApiErrorResponse {
  code?: string;
  message?: string;
  source?: string;
  errors?: Array<{
    field?: string;
    code?: string;
    message?: string;
  }>;
}

interface ApiErrorResult {
  type: ApiErrorType;
  status?: number;
  code?: string;
  source?: string;
  message: string;
  originalError: unknown;
}

const ERROR_MESSAGES: Record<string, string> = {
  // Requisição
  BAD_REQUEST: "Verifique os dados informados.",
  METHOD_NOT_ALLOWED: "Operação não permitida.",
  REQUEST_TIMEOUT: "A requisição demorou demais. Tente novamente.",
  PAYLOAD_TOO_LARGE: "Os dados enviados são muito grandes.",
  UNSUPPORTED_MEDIA_TYPE: "Formato de dados não suportado.",
  TOO_MANY_REQUESTS: "Muitas tentativas. Aguarde um pouco.",

  // Validação
  VALIDATION_ERROR: "Verifique os dados informados.",
  EMAIL_ALREADY_EXISTS: "Este e-mail já está cadastrado.",
  INVALID_EMAIL: "E-mail inválido.",
  INVALID_PASSWORD: "Senha inválida.",
  REQUIRED_FIELD: "Existem campos obrigatórios não preenchidos.",

  // Autenticação
  UNAUTHORIZED: "Sua sessão expirou. Faça login novamente.",
  INVALID_CREDENTIALS: "E-mail ou senha incorretos.",
  TOKEN_EXPIRED: "Sua sessão expirou. Faça login novamente.",

  // Permissão
  FORBIDDEN: "Você não tem permissão para esta ação.",

  // Recursos
  NOT_FOUND: "Registro não encontrado.",
  RESOURCE_NOT_FOUND: "Registro não encontrado.",
  CONFLICT: "Não foi possível concluir esta operação.",
  DUPLICATE_ENTRY: "Este registro já existe.",

  // Banco de dados
  DATABASE_CONNECTION_ERROR: "Serviço temporariamente indisponível.",
  DATABASE_QUERY_ERROR: "Não foi possível concluir a operação.",
  DATABASE_TRANSACTION_ERROR: "Não foi possível salvar as alterações.",

  // Serviços externos
  EXTERNAL_SERVICE_ERROR: "Um serviço externo está indisponível.",

  // Servidor
  INTERNAL_SERVER_ERROR: "Ocorreu um erro interno no servidor.",
  NOT_IMPLEMENTED: "Funcionalidade indisponível no servidor.",
  BAD_GATEWAY: "Falha na comunicação com o servidor.",
  SERVICE_UNAVAILABLE: "Serviço temporariamente indisponível.",
  GATEWAY_TIMEOUT: "O servidor demorou para responder.",
};

const STATUS_ERRORS: Record<number, string> = {
  400: "BAD_REQUEST",
  401: "UNAUTHORIZED",
  403: "FORBIDDEN",
  404: "NOT_FOUND",
  405: "METHOD_NOT_ALLOWED",
  408: "REQUEST_TIMEOUT",
  409: "CONFLICT",
  413: "PAYLOAD_TOO_LARGE",
  415: "UNSUPPORTED_MEDIA_TYPE",
  422: "VALIDATION_ERROR",
  429: "TOO_MANY_REQUESTS",
  500: "INTERNAL_SERVER_ERROR",
  501: "NOT_IMPLEMENTED",
  502: "BAD_GATEWAY",
  503: "SERVICE_UNAVAILABLE",
  504: "GATEWAY_TIMEOUT",
};

const FALLBACK_MESSAGES: Record<ApiErrorType, string> = {
  HTTP_ERROR: "Não foi possível concluir sua solicitação.",
  NETWORK_ERROR: "Não foi possível conectar ao servidor.",
  TIMEOUT_ERROR: "O servidor demorou para responder.",
  CANCELED_ERROR: "Requisição cancelada.",
  UNKNOWN_ERROR: "Ocorreu um erro inesperado.",
};

export function getApiError(error: unknown): ApiErrorResult {
  if (!axios.isAxiosError<ApiErrorResponse>(error)) {
    return {
      type: "UNKNOWN_ERROR",
      message: FALLBACK_MESSAGES.UNKNOWN_ERROR,
      originalError: error,
    };
  }

  const response = error.response;
  const data = response?.data;

  // Cancelamento
  if (axios.isCancel(error)) {
    return {
      type: "CANCELED_ERROR",
      code: error.code,
      message: FALLBACK_MESSAGES.CANCELED_ERROR,
      originalError: error,
    };
  }

  // Timeout
  if (error.code === "ECONNABORTED" || error.code === "ETIMEDOUT") {
    return {
      type: "TIMEOUT_ERROR",
      code: error.code,
      message: FALLBACK_MESSAGES.TIMEOUT_ERROR,
      originalError: error,
    };
  }

  // Falha de conexão
  if (!response) {
    return {
      type: "NETWORK_ERROR",
      code: error.code,
      message: FALLBACK_MESSAGES.NETWORK_ERROR,
      originalError: error,
    };
  }

  const status = response.status;

  // Prioridade: código do primeiro item de errors > código geral > status HTTP
  const specificError = data?.errors?.[0];

  const code = specificError?.code || data?.code || STATUS_ERRORS[status];

  const message =
    ERROR_MESSAGES[code] ||
    specificError?.message ||
    data?.message ||
    FALLBACK_MESSAGES.HTTP_ERROR;

  return {
    type: "HTTP_ERROR",
    status,
    code,
    source: data?.source,
    message,
    originalError: error,
  };
}
