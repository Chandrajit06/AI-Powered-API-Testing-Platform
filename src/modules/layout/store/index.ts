import { create } from "zustand";

type Workspace = {
    id: string;
    name: string;
}

interface WorkspaceState {
    selectedWorkspace: Workspace | null,
    setSelectedWorkspace: (workspace: Workspace) => void;
}

export const useWorkspaceStore = create<WorkspaceState>((set) => ({
    selectedWorkspace: null,
    setSelectedWorkspace: (workspace) => set(() => ({
        selectedWorkspace: workspace
    }))
}))


/*
Zustand is a lightweight state management library used in Next.js for global client-side state
it is used when multiple distant components or different routes need to share and update the same data. It solves prop drilling without needing a Context <Provider> wrapper, keeps boilerplate minimal compared to Redux, and avoids unnecessary re-renders.

This creates a global store with Zustand that remembers which workspace is currently selected, so any client component can read or change it
type Workspace says a workspace has an id and a name
interface WorkspaceState describes what the store holds: the selected value and a function to change it.
selectedWorkspace: null means nothing is selected at the start.
set is Zustand's function for updating the store. Components using the changed value re-render.
*/