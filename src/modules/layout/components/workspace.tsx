"use client"

import { Button } from "@/components/ui/button";
import { Hint } from "@/components/ui/hint";
import { Loader, Plus, User } from "lucide-react";
import React, { useEffect, useState } from "react";
import { Separator } from "@/components/ui/separator";
// import CreateWorkspace from "./create-workspace";
// import { useWorkspaces } from "@/modules/workspace/hooks/workspace";
// import { useWorkspaceStore } from "../store";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const Workspace = () => {
    return (
        <div>
            <Hint label="Change Workspace">
                <Button className="border border-indigo-400 bg-indigo-400/10 hover:bg-indigo-400/20 text-indigo-400 hover:text-indigo-300 flex flex-row items-center space-x-1"
                >
                    <User className="size-4 text-indigo-400" />
                    <span className="text-sm text-indigo-400 font-semibold">
                        Personal Workspace
                    </span>
                </Button>
            </Hint>
        </div>
    )
}

export default Workspace