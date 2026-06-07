function AuthLayout({ children }) {
  return (
    <main className="auth-page">
      <section className="mobile-card">{children}</section>
    </main>
  );
}

export default AuthLayout;