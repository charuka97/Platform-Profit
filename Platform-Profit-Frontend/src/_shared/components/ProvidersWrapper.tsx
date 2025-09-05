/*
 *   Copyright (c) 2024
 *   All rights reserved.
 *   Nova Solutions (Pvt) Ltd. All rights reserved.
 */
import store, { persistor } from "store";
import { Provider } from 'react-redux';
import { PersistGate } from "redux-persist/integration/react";
import { FC, ReactNode } from 'react'
import { BrowserRouter } from 'react-router-dom';
import { StoreAppContextProvider } from '@utils/store-app-provider';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
interface ProviderWrapperProps {
    children?: ReactNode;
}

const ProvidersWrapper: FC<ProviderWrapperProps> = ({ children }) => {

    const queryClient = new QueryClient();
    
    return (
        <QueryClientProvider client={queryClient}>
            <Provider store={store}>
                <PersistGate loading={null} persistor={persistor}>
                    <StoreAppContextProvider>
                        <BrowserRouter>{children}</BrowserRouter>
                    </StoreAppContextProvider>
                </PersistGate>
            </Provider>
        </QueryClientProvider>
    );
}

export default ProvidersWrapper