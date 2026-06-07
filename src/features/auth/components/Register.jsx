import { useState } from "react";
import { motion } from "framer-motion";
import Input from "@/components/Input";
import Button from "@/components/Button";
import Logo from "@/components/Logo";
import { useAuth } from "../hooks/useAuth";

// rest of your code remains same
function Register({ setScreen, setUser }) {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    password: "",
    company: "",
  });

  const { loading, fakeAuth } = useAuth();

  const updateForm = (key, value) => {
    setForm({ ...form, [key]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    fakeAuth(() => {
      setUser(form);
      setScreen("profile");
    });
  };

  return (
    <motion.div className="screen" initial={{ x: 80, opacity: 0 }} animate={{ x: 0, opacity: 1 }}>
      <Logo />

      <h2>Create your PopX account</h2>
      <p className="sub-text">Join PopX and manage your profile.</p>

      <form onSubmit={handleSubmit}>
        <Input label="Full Name" placeholder="Enter name" value={form.name} onChange={(e) => updateForm("name", e.target.value)} />
        <Input label="Phone Number" placeholder="Enter phone" value={form.phone} onChange={(e) => updateForm("phone", e.target.value)} />
        <Input label="Email Address" type="email" placeholder="Enter email" value={form.email} onChange={(e) => updateForm("email", e.target.value)} />
        <Input label="Password" type="password" placeholder="Enter password" value={form.password} onChange={(e) => updateForm("password", e.target.value)} />
        <Input label="Company Name" placeholder="Enter company" value={form.company} onChange={(e) => updateForm("company", e.target.value)} />

        <Button type="submit">{loading ? "Creating..." : "Create Account"}</Button>
      </form>

      <p className="link-text" onClick={() => setScreen("login")}>
        Already have an account? Login
      </p>
    </motion.div>
  );
}

export default Register;