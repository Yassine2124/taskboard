export type HelthResponse = {
  status: 'ok';
};
export type ApiErrorBody = {
  error: {
    code: string;
    message: string;
    details?: unknown;
  };
};
