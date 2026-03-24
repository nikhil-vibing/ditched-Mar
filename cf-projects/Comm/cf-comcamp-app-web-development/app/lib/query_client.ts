import { QueryClient, MutationCache } from "@tanstack/react-query";
import axios from "axios";
import { toast } from "sonner";

const mutationCache = new MutationCache({
      onError: (error) => {
            if (axios.isAxiosError(error)) {
                  const status = error.response?.status;
                  const message = error.response?.data?.error || error.message || `An error occurred during mutation.`;
                  const displayMessage = status ? `Error ${status}: ${message}` : message;
                  toast.error(displayMessage);
            } else {
                  toast.error("Unexpected mutation error");
                  console.error(`Unexpected mutation error:`, error);
            }
      },
});

export const query_client = new QueryClient({
      mutationCache,
      defaultOptions: {
            queries: {
                  refetchOnWindowFocus: false,
                  staleTime: 1000,
            },
            mutations: {
                  retry: false,
            },
      },
});
