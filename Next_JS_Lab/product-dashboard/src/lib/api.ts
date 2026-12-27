import axios from "axios";

export const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
});

// Turns any request error into a list of messages to show on the screen.
export function getErrorMessages(error: unknown): string[] {
  if (axios.isAxiosError(error)) {
    // The backend sends one text, or an array of texts for validation errors.
    const message = error.response?.data?.message;
    if (message) {
      return Array.isArray(message) ? message : [message];
    }
    if (!error.response) {
      return ["Cannot connect to the server. Is the backend running?"];
    }
  }
  return ["Something went wrong. Please try again."];
}

export function isNotFoundError(error: unknown): boolean {
  return axios.isAxiosError(error) && error.response?.status === 404;
}

// Backend validation messages start with the field name: "price must be ...".
export function hasFieldError(messages: string[], field: string): boolean {
  return messages.some((message) => message.startsWith(`${field} `));
}
