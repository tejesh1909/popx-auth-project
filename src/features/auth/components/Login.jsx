import { useState } from "react";
import { motion } from "framer-motion";
import Input from "@/components/Input";
import Button from "@/components/Button";
import Logo from "@/components/Logo";
import { useAuth } from "../hooks/useAuth";

function Login({ setScreen, setUser }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { loading, fakeAuth } = useAuth();

  const handleSubmit = (e) => {
    e.preventDefault();
    fakeAuth(() => {
      setUser({ name: "PopX User", email });
      setScreen("profile");
    });
  };

  return (
    <motion.div
      className="screen"
      initial={{ x: 80, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
    >
      <Logo />

      <h2>Signin to your PopX account</h2>
      <p className="sub-text">Enter your details to continue.</p>

      <form onSubmit={handleSubmit}>
        <Input
          label="Email Address"
          type="email"
          placeholder="Enter email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <Input
          label="Password"
          type="password"
          placeholder="Enter password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <Button type="submit">{loading ? "Logging in..." : "Login"}</Button>
      </form>

      <p className="link-text" onClick={() => setScreen("register")}>
        New user? Create account
      </p>
    </motion.div>
  );
}

export default Login;