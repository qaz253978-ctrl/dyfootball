import React from 'react';
import { AppProvider } from './context/AppContext';

// 這裡你可以將你原本的 HomeView, EventsView 等拆分成獨立檔案並 import
// 例如： import HomeView from './components/HomeView';

const MainLayout = () => {
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold text-primary-700 mb-4">系統已成功升級至 Vite + React 架構！</h1>
      <p>請參考 README 中的步驟，將 Google Apps Script URL 貼入 src/api/gsheets.js 中。</p>
    </div>
  );
};

function App() {
  return (
    <AppProvider>
      <MainLayout />
    </AppProvider>
  );
}

export default App;
