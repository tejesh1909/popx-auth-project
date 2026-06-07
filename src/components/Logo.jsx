import { motion } from "framer-motion";
import reactLogo from "@/assets/react.svg";

function Logo() {
  return (
    <motion.div
      className="logo-box"
      initial={{ scale: 0.7, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
    >
      <img
        src="/logo.png"
        alt="PopX Logo"
        onError={(e) => (e.currentTarget.src = reactLogo)}
      />
      <h1>PopX</h1>
    </motion.div>
  );
}

export default Logo;