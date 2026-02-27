import { z } from 'zod';
import { insertUserSchema, insertDocumentSchema } from './schema';

export const errorSchemas = {
  validation: z.object({ message: z.string() }),
  unauthorized: z.object({ message: z.string() }),
  notFound: z.object({ message: z.string() }),
};

export const api = {
  auth: {
    sendOtp: {
      method: 'POST' as const,
      path: '/api/auth/send-otp' as const,
      input: z.object({ mobile: z.string() }),
      responses: { 
        200: z.object({ message: z.string() }), 
        400: errorSchemas.validation 
      }
    },
    verifyOtp: {
      method: 'POST' as const,
      path: '/api/auth/verify-otp' as const,
      input: z.object({ mobile: z.string(), code: z.string() }),
      responses: { 
        200: z.object({ token: z.string(), user: z.any() }), 
        401: errorSchemas.unauthorized 
      }
    },
    verifyAadhaar: {
      method: 'POST' as const,
      path: '/api/auth/verify-aadhaar' as const,
      input: z.object({ aadhaar: z.string() }),
      responses: { 
        200: z.object({ message: z.string() }), 
        401: errorSchemas.unauthorized 
      }
    },
    register: {
      method: 'POST' as const,
      path: '/api/auth/register' as const,
      input: insertUserSchema,
      responses: { 
        201: z.object({ token: z.string(), user: z.any() }), 
        400: errorSchemas.validation 
      }
    },
    login: {
      method: 'POST' as const,
      path: '/api/auth/login' as const,
      input: z.object({ username: z.string(), password: z.string() }),
      responses: { 
        200: z.object({ token: z.string(), user: z.any() }), 
        401: errorSchemas.unauthorized 
      }
    },
    me: {
      method: 'GET' as const,
      path: '/api/auth/me' as const,
      responses: { 
        200: z.any(), 
        401: errorSchemas.unauthorized 
      }
    }
  },
  documents: {
    list: {
      method: 'GET' as const,
      path: '/api/documents' as const,
      responses: { 
        200: z.array(z.any()), 
        401: errorSchemas.unauthorized 
      }
    },
    upload: {
      method: 'POST' as const,
      path: '/api/documents' as const,
      responses: { 
        201: z.any(), 
        400: errorSchemas.validation,
        401: errorSchemas.unauthorized 
      }
    },
    delete: {
      method: 'DELETE' as const,
      path: '/api/documents/:id' as const,
      responses: { 
        204: z.void(), 
        401: errorSchemas.unauthorized, 
        404: errorSchemas.notFound 
      }
    },
    updateStatus: {
      method: 'PATCH' as const,
      path: '/api/documents/:id/status' as const,
      input: z.object({ status: z.string() }),
      responses: { 
        200: z.any(), 
        401: errorSchemas.unauthorized, 
        404: errorSchemas.notFound 
      }
    },
    verify: {
      method: 'GET' as const,
      path: '/api/documents/verify/:verificationId' as const,
      responses: { 
        200: z.any(), 
        404: errorSchemas.notFound 
      }
    }
  },
  users: {
    list: {
      method: 'GET' as const,
      path: '/api/users' as const,
      responses: { 
        200: z.array(z.any()), 
        401: errorSchemas.unauthorized 
      }
    }
  }
};

export function buildUrl(path: string, params?: Record<string, string | number>): string {
  let url = path;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (url.includes(`:${key}`)) {
        url = url.replace(`:${key}`, String(value));
      }
    });
  }
  return url;
}
