import { AppProvider, useApp } from './context';
import Onboarding from './components/Onboarding';
import MainScreen from './components/MainScreen';

function AppContent() {
  const { state } = useApp();

  if (!state.profile) {
    return <Onboarding />;
  }

  return <MainScreen />;
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
