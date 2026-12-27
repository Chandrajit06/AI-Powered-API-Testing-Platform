import { getCurrentUser } from "@/modules/authentication/actions";
import UserButton from "@/modules/authentication/components/user-button";

export default async function Home() {
    const user = await getCurrentUser();
    return (
        <div className="flex flex-col items-center justify-center h-screen">
            <UserButton user={user} />
        </div>    
    );
}