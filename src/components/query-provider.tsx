"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState } from "react";

export function QueryProvider({ children }: { children: React.ReactNode }) {
    const [client] = useState(() => new QueryClient());

    return (
        <QueryClientProvider client={client}>{children}</QueryClientProvider>
    );
}


/*
TanStack Query is a library for managing server state in React. It handles fetching, caching and updating data, and gives loading and error states, request deduplication and retries.
This sets up TanStack Query (React Query) so any component inside it can fetch and cache server data
"use client" makes this a client component, which is needed because it uses state and React context.
QueryClient holds the cache and settings.
useState(() => new QueryClient()) creates the client once for this component and reuses it on re-renders. Passing a function means new QueryClient() runs only at the start. Creating it directly in the component body would give you an empty cache on every re-render. Creating it outside the component could share one cache between different users on the server.
QueryClientProvider makes the client available to all children

A cache is a temporary memory where already fetched data is kept, so it can be shown again quickly.

*/