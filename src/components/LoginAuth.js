import React, { useState } from "react";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut
} from "firebase/auth";
import { auth } from "../firebase/config";

const LoginAuth = ({ usuario, setUsuario }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [esRegistro, setEsRegistro] = useState(false);
  const [error, setError] = useState("");

  const manejarAutenticacion = async (e) => {
    e.preventDefault();
    setError("");
    try {
      if (esRegistro) {
        const cred = await createUserWithEmailAndPassword(auth, email, password);
        setUsuario(cred.user);
      } else {
        const cred = await signInWithEmailAndPassword(auth, email, password);
        setUsuario(cred.user);
      }
      setEmail("");
      setPassword("");
    } catch (err) {
      setError("Error de autenticación: " + err.message);
    }
  };

  const cerrarSesion = async () => {
    await signOut(auth);
    setUsuario(null);
  };

  if (usuario) {
    return (
      <div className="alert alert-success d-flex justify-content-between align-items-center">
        <span>Sesión activa: <strong>{usuario.email}</strong></span>
        <button className="btn btn-outline-danger btn-sm" onClick={cerrarSesion}>
          Cerrar sesión
        </button>
      </div>
    );
  }

  return (
    <div className="card shadow-sm mb-4">
      <div className="card-header bg-primary text-white">
        <h5 className="mb-0">{esRegistro ? "Registrar Cuenta Institucional" : "Iniciar Sesión"}</h5>
      </div>
      <div className="card-body">
        {error && <div className="alert alert-danger">{error}</div>}
        <form onSubmit={manejarAutenticacion}>
          <div className="mb-3">
            <label className="form-label">Correo electrónico</label>
            <input
              type="email"
              className="form-control"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="mb-3">
            <label className="form-label">Contraseña (mín. 6 caracteres)</label>
            <input
              type="password"
              className="form-control"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <button type="submit" className="btn btn-primary me-2">
            {esRegistro ? "Crear cuenta" : "Ingresar"}
          </button>
          <button
            type="button"
            className="btn btn-link"
            onClick={() => setEsRegistro(!esRegistro)}
          >
            {esRegistro ? "¿Ya tienes cuenta? Inicia sesión" : "¿No tienes cuenta? Regístrate"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default LoginAuth;