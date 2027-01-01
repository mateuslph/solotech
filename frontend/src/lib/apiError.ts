import axios from 'axios';
import type { ApiErrorResponse } from '../types/api';

export interface ParsedApiError {
  message: string;
  fieldErrors: Record<string, string>;
}

export function parseApiError(err: unknown, fallbackMessage: string): ParsedApiError {
  if (axios.isAxiosError<ApiErrorResponse>(err) && err.response?.data) {
    return {
      message: err.response.data.message || fallbackMessage,
      fieldErrors: err.response.data.fieldErrors || {},
    };
  }

  return {
    message: fallbackMessage,
    fieldErrors: {},
  };
}