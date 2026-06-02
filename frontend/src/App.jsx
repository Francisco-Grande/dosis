import { AuthProvider } from "./contexts/index.js";
import { AppRouter } from "./routes/index.js";

function App() {
  return (
    <AuthProvider>
      <AppRouter />
    </AuthProvider>
  );
}

export default App;
