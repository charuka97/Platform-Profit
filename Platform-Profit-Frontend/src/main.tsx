import "@styles/main.scss";
import App from './App.tsx';
import { ConfigProvider } from 'antd';
import ReactDOM from 'react-dom/client'
import { Suspense } from 'react';
import ProvidersWrapper from "_shared/components/ProvidersWrapper.tsx";

const root = ReactDOM.createRoot(document.getElementById('root') as HTMLElement);

const theme = {
  token: {
    colorPrimary: '#1e67cc',
    borderRadius: 2,
  },
};

root.render(
  <Suspense>
    <ConfigProvider theme={theme} direction="ltr">
      <ProvidersWrapper>
        <App />
      </ProvidersWrapper>
    </ConfigProvider>
  </Suspense>
);
