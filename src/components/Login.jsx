import { useState } from "react";
import { login } from "../api";

export default function Login({ setUser }) {
  const [matricula, setMatricula] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    setError("");
    setLoading(true);

    try {
      const res = await login(matricula, password);

      if (res.success) {
        setUser(res.user);
      } else {
        setError(res.message || "Matrícula o password incorrectos");
      }
    } catch (err) {
      setError("Error de conexión. Revisa la API.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-badge">🎮 Simulador de negociación</div>
        <div className="login-logos">
         <img
           src="/images/ulsa-logo.png"
           alt="ULSA Victoria"
           className="logo-img"
         />
        <img
          src="/images/pedro-logo.png"
          alt="Pedro Elías"
          className="logo-img"
        />
    </div>
        <h1>Nexus Negotiator</h1>

        <p className="login-subtitle">
          Ingresa a la agencia, completa misiones, gana puntos y desbloquea insignias.
        </p>

        <label>Matrícula</label>
        <input
          value={matricula}
          onChange={(e) => setMatricula(e.target.value)}
          placeholder="Ej. 20262026"
        />

        <label>Password</label>
        <input
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Ingresa tu password"
          type="password"
        />

        <button className="primary-button login-button" onClick={handleLogin} disabled={loading}>
          {loading ? "Entrando..." : "Entrar a la misión"}
        </button>

        {error && <p className="login-error">{error}</p>}
      </div>
    </div>
  );
}