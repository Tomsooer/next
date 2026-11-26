"use client"

import {useAuthStore} from "@/schema/store/auth.store";
import {useSession} from "next-auth/react";
import {useEffect} from "react";
import {useIngredientStore} from "@/schema/store/ingredient";

interface IProps {
    children: React.ReactNode;
}

const AppLoader = ({children}: IProps) => {
    const {data: session, status} = useSession();
    const { isAuth, setAuthState} = useAuthStore();
    const { ingredients, loadIngredients } = useIngredientStore();

    console.log('ingredients: ', isAuth, ingredients)
    useEffect(() => {
        setAuthState(status, session);
        console.log('BBB: ', session, status)
    }, [status, session, setAuthState]);

    useEffect(() => {
        if (isAuth) {
            loadIngredients();
        }
    }, [isAuth, loadIngredients]);

    return <>{children}</>;
}

export default AppLoader;
