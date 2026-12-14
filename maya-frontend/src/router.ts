import { createRouter } from "@tanstack/react-router";
import { queryClient } from "./core/queryClient";
import { routeTree } from "./routeTree.gen";

export const router = createRouter({
    routeTree,
    context: {
        queryClient
    },
    defaultPreload: false
});

declare module "@tanstack/react-router" {
    interface Register {
        router: typeof router
    }
}