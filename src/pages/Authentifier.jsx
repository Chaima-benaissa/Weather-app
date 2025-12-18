import React from "react";
import "../style/auth.css";

export default function Auth() {
  return (
    <div className="auth-container">
      <h2>S'authentifier</h2>
      <form className="auth-form">
        <label>
          Email :
          <input type="email" placeholder="Entrez votre email" />
        </label>
        <label>
          Mot de passe :
          <input type="password" placeholder="Entrez votre mot de passe" />
        </label>
        <button type="submit" className="auth-button">
          Se connecter
        </button>
      </form>
    </div>
  );
}

