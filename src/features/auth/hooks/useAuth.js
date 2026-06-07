import { useState } from "react";

export function useAuth() {
  const [loading, setLoading] = useState(false);

  const fakeAuth = (callback) => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      callback();
    }, 900);
  };

  return { loading, fakeAuth };
}