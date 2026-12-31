"use client";

import { useState } from "react";
import Modal from "@/components/ui/modal";
import { useCreateWorkspace } from "@/modules/workspace/hooks/workspace";
import { toast } from "sonner";

const CreateWorkspace = ({
    isModalOpen,
    setIsModalOpen,
}: {
    isModalOpen: boolean;
    setIsModalOpen: (open: boolean) => void;
}) => {

    const [name, setName] = useState("");
    const {mutateAsync, isPending} = useCreateWorkspace();

    const handleSubmit = async () => {
        if (isPending) return; 
        const trimmed = name.trim();
        if (!trimmed) {
            toast.error("Please enter a workspace name");
            return;
        }
        try{
            await mutateAsync(trimmed);
            toast.success("Workspace created successfully");
            setName("");
            setIsModalOpen(false);
        }catch(error){
            console.error("Failed to create workspace:", error);
            toast.error(
                error instanceof Error ? error.message : "Failed to create workspace"
            );
        }
    }

    return (
        <Modal
            title="Add New Workspace"
            description="Create a new workspace to organize your projects"
            isOpen={isModalOpen}
            onClose={() => setIsModalOpen(false)}
            onSubmit={handleSubmit}
            submitText={isPending ? "Creating..." : "Create Workspace"}
            submitVariant="default"
        >
            <div className="space-y-4">
                <input
                    className="w-full p-2 border rounded"
                    placeholder="Workspace name..."
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />
            </div>
        </Modal>
    );
};

export default CreateWorkspace;


/*
This is the popup form for creating a workspace: type a name, click the button, and it creates it, shows a toast (a small notification) and closes.
useCreateWorkspace() gives mutateAsync to create the workspace and isPending to show "Creating...".
handleSubmit ignores empty names, creates the workspace, then clears the input and closes the popup.
*/