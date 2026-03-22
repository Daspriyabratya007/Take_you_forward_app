const Constants = {
  // HTTP Status Codes
  HTTP_STATUS: {
    OK: 200,
    CREATED: 201,
    BAD_REQUEST: 400,
    UNAUTHORIZED: 401,
    FORBIDDEN: 403,
    NOT_FOUND: 404,
    CONFLICT: 409,
    INTERNAL_SERVER_ERROR: 500,
    SERVICE_UNAVAILABLE: 503,
  },

  // Response Messages
  MESSAGES: {
    SUCCESS: 'Success',
    ERROR: 'Error',
    NOT_FOUND: 'Resource not found',
    INVALID_REQUEST: 'Invalid request',
    UNAUTHORIZED: 'Unauthorized access',
    VALIDATION_ERROR: 'Validation error',
    INTERNAL_ERROR: 'Internal server error',
  },

  // API Endpoints
  ENDPOINTS: {
    HEALTH: '/health',
    API_BASE: '/api',
  },

  // Retail specific constants (customize as needed)
  RETAIL: {
    PRODUCT_STATUS: {
      ACTIVE: 'active',
      INACTIVE: 'inactive',
      DISCONTINUED: 'discontinued',
    },
    ORDER_STATUS: {
      PENDING: 'pending',
      CONFIRMED: 'confirmed',
      SHIPPED: 'shipped',
      DELIVERED: 'delivered',
      CANCELLED: 'cancelled',
    },
    USER_ROLES: {
      ADMIN: 'admin',
      MANAGER: 'manager',
      CUSTOMER: 'customer',
    },
  },

  // Pagination
  PAGINATION: {
    DEFAULT_PAGE: 1,
    DEFAULT_LIMIT: 10,
    MAX_LIMIT: 100,
  },

  // Date Formats
  DATE_FORMATS: {
    ISO: 'YYYY-MM-DDTHH:mm:ss.SSSZ',
    DATE_ONLY: 'YYYY-MM-DD',
    TIME_ONLY: 'HH:mm:ss',
  },

  // Error Codes
  ERROR_CODES: {
    VALIDATION_ERROR: 'ERR_VALIDATION',
    NOT_FOUND: 'ERR_NOT_FOUND',
    DUPLICATE: 'ERR_DUPLICATE',
    UNAUTHORIZED: 'ERR_UNAUTHORIZED',
    INTERNAL_ERROR: 'ERR_INTERNAL',
  },
};

module.exports = Constants;
