import React, { createContext, useState, useEffect, useMemo } from 'react';
import { fetchDatabase, syncDatabase } from '../api/gsheets';

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [isLoadingDB, setIsLoadingDB] = useState(true);
  
  // 核心狀態
  const [user, setUser] = useState(null);
  const [systemName, setSystemName] = useState('大勇國小足球隊');
  const [theme, setTheme] = useState('emerald');
  const [admins, setAdmins] = useState([]);
  const [players, setPlayers] = useState([]);
  const [events, setEvents] = useState([]);
  
  // 初始載入雲端資料
  useEffect(() => {
    const initDB = async () => {
      const data = await fetchDatabase();
      if (data && Object.keys(data).length > 0) {
        if(data.systemName) setSystemName(data.systemName);
        if(data.theme) setTheme(data.theme);
        if(data.admins) setAdmins(data.admins);
        if(data.players) setPlayers(data.players);
        if(data.events) setEvents(data.events);
      }
      setIsLoadingDB(false);
    };
    initDB();
  }, []);

  // 當資料改變時，自動同步到 Google Sheets
  // 注意：實務上建議在此加上 Debounce 防止過度頻繁的 API 呼叫
  const saveToCloud = async (newState) => {
    const fullState = {
      systemName: newState.systemName || systemName,
      theme: newState.theme || theme,
      admins: newState.admins || admins,
      players: newState.players || players,
      events: newState.events || events,
    };
    await syncDatabase(fullState);
  };

  const login = (account, password) => { /* ... 你的登入邏輯 ... */ };
  
  // 修正：使用 useMemo 避免全域不必要的重新渲染
  const value = useMemo(() => ({
    user, login,
    systemName, setSystemName: (val) => { setSystemName(val); saveToCloud({ systemName: val }); },
    players, setPlayers: (val) => { setPlayers(val); saveToCloud({ players: val }); },
    events, setEvents: (val) => { setEvents(val); saveToCloud({ events: val }); },
  }), [user, systemName, players, events]);

  if (isLoadingDB) {
    return <div className="flex h-screen items-center justify-center">載入雲端資料中...</div>;
  }

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
};
