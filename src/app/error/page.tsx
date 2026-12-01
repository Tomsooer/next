"use client";
import {Suspense} from "react";
import {useSearchParams} from "next/navigation";

const ErrorPage = () => {
    const searchParams = useSearchParams();
    const message = searchParams.get("massage") || "Unknowns stumbling"

    return (
        <Suspense>
            <div className="flex justify-centeritems-center">
                <p className="text-red-500 text-xl">{message}</p>
            </div>
        </Suspense>
    );
}

export default ErrorPage;
