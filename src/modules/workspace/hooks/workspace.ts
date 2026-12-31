import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createWorkspace, getWorkspaces, getWorkspaceById } from "../actions";

export function useCreateWorkspace() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (name: string) => {
            const result = await createWorkspace(name);
            if (!result.success) throw new Error(result.error);
            return result.data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["workspaces"],
            });
        },
    });
}

/*
useQueryClient() gets the shared cache from QueryProvider. useMutation is used for actions that change data.
mutationFn is the work to do: call createWorkspace(name) on the server. onSuccess runs afterwards and marks ["workspaces"] as outdated, so an on-screen list refetches.
*/

export function useGetWorkspaces(){
    return useQuery({
        queryKey: ["workspaces"],
        queryFn: async () => {
            const result = await getWorkspaces();
            if (!result.success)    throw new Error(result.error);
            return result.data;
        },
    })
}

/*
This is a custom hook that fetches workspaces and caches them under the label ["workspaces"].
useQuery is used for reading data. queryKey is the cache label.
queryFn fetches the data by calling getWorkspaces() server action.
*/

export function useGetWorkspaceById(id: string){
    return useQuery({
        queryKey: ["workspace", id],
        enabled: !!id, 
        queryFn: async () => {
            const result = await getWorkspaceById(id);
            if(!result.success)     throw new Error(result.error);
            return result.data;
        }
    })
}

/*
queryKey: ["workspace", id] gives each workspace its own cache entry. When id changes, the hook shows that workspace's data, fetching it if needed.
enabled: skip if id is empty
*/