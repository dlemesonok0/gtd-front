import {useAuth} from "../../../app/providers/AuthProvider.tsx";


export const HomePage = () => {
    const {user} = useAuth();

    return <div> {user?.email} </div>
}