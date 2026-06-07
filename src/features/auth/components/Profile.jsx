import { motion } from "framer-motion";
import Button from "@/components/Button";

function Profile({ user, setScreen }) {
  return (
    <motion.div className="screen" initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }}>
      <h2>Account Settings</h2>

      <div className="profile-card">
        <div className="avatar">P</div>

        <div>
          <h3>{user?.name || "PopX User"}</h3>
          <p>{user?.email || "popxuser@gmail.com"}</p>
        </div>
      </div>

      <p className="profile-desc">
         Welcome to your PopX profile. Here you can manage your account details,
  update your personal information, and access secure profile settings.
      </p>

      <Button onClick={() => setScreen("welcome")}>Logout</Button>
    </motion.div>
  );
}

export default Profile;