import { QueryClient } from "@tanstack/react-query";

export const queryClient = new QueryClient({

    defaultOptions: {

        queries: {
            staleTime: 0, // how long data is considered fresh and useable after user navigates away from the page and returns.
            retry: 1,
            refetchOnWindowFocus: false,
        },

        mutations: {
            retry: 0,
        }

    }

});