import NotFound from '@pages/common/NotFound';
import { Suspense } from 'react'
import { Route, Routes } from "react-router-dom";
import { AccountLayout, AppLayout } from './layouts';

function App() {
  return (
    <div className="bg-white">
      <Suspense fallback={<>Loading</>}>
        <Routes>
          <Route path="/*" element={<AppLayout />} />
          <Route path="/account/*" element={<AccountLayout />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </div>
  )
}

export default App
