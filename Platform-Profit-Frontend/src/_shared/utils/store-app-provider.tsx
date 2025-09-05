/*
 *   Copyright (c) 2024 
 *   All rights reserved.
 *   Nova Solutions (Pvt) Ltd. All rights reserved.
 */
import { createContext, FC, ReactNode, useContext, useEffect, useState } from "react";

interface ContextType {
    isOnline: boolean;
}
interface AppContextProviderProps {
    children: ReactNode;
}

const StoreAppContext = createContext<ContextType | null>(null);

const useStoreAppContext = () => {
    const context = useContext(StoreAppContext);
    if (!context) {
        throw new Error("useStoreAppContext must be used within a Context provider");
    }
    return context;
};

const StoreAppContextProvider: FC<AppContextProviderProps> = ({ children }) => {

    const [isOnline, setOnline] = useState<any>(true);

    const updateNetwork = () => setOnline(window.navigator.onLine);

    useEffect(() => {
        window.addEventListener("offline", updateNetwork);
        window.addEventListener("online", updateNetwork);
        return () => {
            window.removeEventListener("offline", updateNetwork);
            window.removeEventListener("online", updateNetwork);
            return isOnline;
        }
    }, [isOnline]);

    const data: ContextType = {
        isOnline,
    };

    return (
        <StoreAppContext.Provider value={data}>
            {children}
        </StoreAppContext.Provider>
    );
};


export {
    StoreAppContextProvider,
    useStoreAppContext,
}