import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useGame } from '@/hooks/useGame';
import { useTheme } from '@/hooks/useTheme';
import { AdminAuthProvider } from '@/contexts/AdminAuthContext';
import { MainMenu } from '@/components/MainMenu';
import { GameScreen } from '@/components/GameScreen';
import { GameOverScreen } from '@/components/GameOverScreen';
import { AdminLogin } from '@/components/admin/AdminLogin';
import { AdminDashboard } from '@/components/admin/AdminDashboard';
import { EventEditor } from '@/components/admin/EventEditor';
import { ProtectedRoute } from '@/components/admin/ProtectedRoute';

function GameRoutes() {
  const {
    screen,
    gameState,
    currentEvent,
    gameOverReason,
    isLoading,
    feedback,
    startGame,
    selectChoice,
    goToMenu,
    getDateDisplay
  } = useGame();

  const { theme, currentTheme, setTheme } = useTheme();

  return (
    <>
      {screen === 'menu' && (
        <MainMenu 
          onStart={startGame} 
          theme={theme}
          currentTheme={currentTheme}
          onThemeChange={setTheme}
        />
      )}
      
      {screen === 'game' && (
        <GameScreen
          gameState={gameState}
          currentEvent={currentEvent}
          dateDisplay={getDateDisplay()}
          feedback={feedback}
          isLoading={isLoading}
          onSelectChoice={selectChoice}
          theme={theme}
          currentTheme={currentTheme}
          onThemeChange={setTheme}
        />
      )}
      
      {screen === 'gameover' && gameOverReason && (
        <GameOverScreen
          reason={gameOverReason}
          gameState={gameState}
          onRestart={goToMenu}
          theme={theme}
          currentTheme={currentTheme}
          onThemeChange={setTheme}
        />
      )}
    </>
  );
}

function AdminRoutes() {
  const { theme, currentTheme, setTheme } = useTheme();

  return (
    <Routes>
      <Route 
        path="/" 
        element={<AdminLogin theme={theme} currentTheme={currentTheme} onThemeChange={setTheme} />} 
      />
      <Route 
        path="/dashboard" 
        element={
          <ProtectedRoute>
            <AdminDashboard theme={theme} currentTheme={currentTheme} onThemeChange={setTheme} />
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/event/:id" 
        element={
          <ProtectedRoute>
            <EventEditor theme={theme} currentTheme={currentTheme} onThemeChange={setTheme} />
          </ProtectedRoute>
        } 
      />
      <Route path="*" element={<Navigate to="/admin" replace />} />
    </Routes>
  );
}

function App() {
  return (
    <AdminAuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/*" element={<GameRoutes />} />
          <Route path="/admin/*" element={<AdminRoutes />} />
        </Routes>
      </BrowserRouter>
    </AdminAuthProvider>
  );
}

export default App;
