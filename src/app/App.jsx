import { useState } from "react";
import AuthLayout from "@/layouts/AuthLayout";
import { Welcome, Login, Register, Profile } from "@/features/auth";

function App() {
  const [screen, setScreen] = useState("welcome");
  const [user, setUser] = useState(null);

  return (
    <AuthLayout>
      {screen === "welcome" && <Welcome setScreen={setScreen} />}
      {screen === "login" && (
        <Login setScreen={setScreen} setUser={setUser} />
      )}
      {screen === "register" && (
        <Register setScreen={setScreen} setUser={setUser} />
      )}
      {screen === "profile" && (
        <Profile user={user} setScreen={setScreen} />
      )}
    </AuthLayout>
  );
}

export default App;