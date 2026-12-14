import { queryOptions, useQuery } from "@tanstack/react-query";
import { demoGet } from "./query/demo.get";

export const demoApiRouter = {
    get: (name: string) => useQuery(queryOptions({
        queryKey: ["demoRouterGetApi"],
        queryFn: () => demoGet(name)
    }))
}
