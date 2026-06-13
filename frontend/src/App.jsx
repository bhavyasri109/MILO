
import { RouterProvider } from 'react-router-dom';
import { router } from './router';
import { ThemeProvider } from './context/ThemeProvider';

function App() {
  return (
    <ThemeProvider defaultTheme="dark" storageKey="aura-ai-ui-theme">
      <RouterProvider router={router} />
    </ThemeProvider>
  );
}

export default App;
