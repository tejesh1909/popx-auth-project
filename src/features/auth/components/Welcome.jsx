import { motion } from "framer-motion";
import Logo from "@/components/Logo";
import Button from "@/components/Button";

function Welcome({ setScreen }) {
  return (
    <motion.div className="welcome screen" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <Logo />

      <div className="bottom-content">
        <h2>Welcome to PopX</h2>
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>

        <Button onClick={() => setScreen("register")}>Create Account</Button>
        <Button variant="secondary" onClick={() => setScreen("login")}>
          Already Registered? Login
        </Button>
      </div>
    </motion.div>
  );
}

export default Welcome;