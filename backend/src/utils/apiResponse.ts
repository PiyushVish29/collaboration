export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data?: T;
  error?: string;
}

export const sendSuccess = <T>(message: string, data?: T) => ({
  success: true,
  message,
  data,
});

export const sendError = (message: string, error?: string) => ({
  success: false,
  message,
  error,
});
