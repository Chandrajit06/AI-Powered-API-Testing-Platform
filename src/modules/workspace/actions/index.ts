"use server"

import db from "@/lib/db";
import { getCurrentUser } from "@/modules/authentication/actions";
import { MEMBER_ROLE } from "@prisma/client";

export async function initializeWorkspace() {
    const user = await getCurrentUser();
    if(!user){
        return {
            success: false,
            error: "User not found",
        }
    }
    try{
        const workspace = await db.workspace.upsert({
            where: {
                name_ownerId: {
                    name: "Personal Workspace",
                    ownerId: user.id,
                }
            },
            update: {},
            create: {
                name: "Personal Workspace",
                description: "A default workspace for general use",
                ownerId: user.id,
                members: {
                    create: {
                        userId: user.id,
                        role: MEMBER_ROLE.ADMIN,
                    }
                }
            },
            include: {
                members: true,
            }
        })
        return {
            success: true,
            data: workspace,
        }
    }
    catch(error){
        console.error("Error while initializing workspace: ", error);
        return {
            success: false,
            error: "Failed to initialize workspace",
        }
    }
}

/*
This function makes sure the logged-in user has a "Personal Workspace": it fetches it if it exists and creates it if it doesn't.
db.workspace.upsert means "update or insert":
where: looks for a workspace with this name and owner. name_ownerId relies on @@unique([name, ownerId]) in  Prisma schema.
update: means that if it exists, nothing changes.
create: makes it if it's missing, and adds you to its members as ADMIN. the workspace and membership are saved together or not at all.
include: { members: true } returns the member list along with the workspace.
*/

export async function createWorkspace(name: string){
    const user = await getCurrentUser();
    if (!user) return { success: false, error: "User not found" };

    try{
        const workspace = await db.workspace.create({
            data: {
                name,
                ownerId: user.id,
                members: {
                    create: {
                        userId: user.id,
                        role: "ADMIN",
                    }
                }
            }
        })
        return { success: true, data: workspace };
    }
    catch(error){
        console.error("Error creating workspace:", error);
        return { success: false, error: "Failed to create workspace" };
    }
}

export async function getWorkspaces(){
    const user = await getCurrentUser();
    if (!user) return { success: false, error: "User not found" };

    try {
        const workspaces = await db.workspace.findMany({
            where: {
                OR: [
                    { ownerId: user.id },
                    { members: { some: { userId: user.id } } },
                ],
            },
            orderBy: { createdAt: "asc" },
        });
        return { success: true, data: workspaces };
    } catch (error) {
        console.error("Error fetching workspaces:", error);
        return { success: false, error: "Failed to fetch workspaces" };
    }
} 

/*
This returns every workspace the logged-in user owns or belongs to
OR means a workspace is included if either condition is true:
ownerId: user.id: you own it.
members: { some: { userId: user.id } }: at least one of its members is you.
*/

export async function getWorkspaceById(id: string) {
    const user = await getCurrentUser();
    if (!user) return { success: false, error: "User not found" };

    try{
        const workspace = await db.workspace.findUnique({
            where: { id },
            include: {
                members: true
            }
        })
        return { success: true, data: workspace };
    }
    catch(error){
        console.error("Error fetching workspace by id:", error);
        return { success: false, error: "Failed to fetch workspace by id" };
    }
}