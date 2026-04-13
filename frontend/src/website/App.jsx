import { useState } from "react";
import AppRoutes from "./routes/AppRoutes";
import SplashScreen from "./components/Slpahscreen";

function App() {
  const [showSplash, setShowSplash] = useState(true);

  return (
    <div className="w-full">
      {showSplash ? (
        <SplashScreen onFinish={() => setShowSplash(false)} />
      ) : (
        <AppRoutes />
      )}
    </div>
  );
}

export default App;