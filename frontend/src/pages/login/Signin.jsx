
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./css/Signin.css";

function SignIn() {

  // Stocker les valeurs saisies
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Gérer les messages et le chargement
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  // Permettre la navigation entre les pages
  const navigate = useNavigate();

  // Fonction exécutée lors de la soumission du formulaire
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Vérifier que les champs ne sont pas vides
    if (!email.trim() || !password) {
      setMessage("Veuillez remplir tous les champs");
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      // Envoyer les identifiants au backend Spring Boot
      const response = await fetch(
        "http://localhost:8080/api/auth/signin",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            email: email.trim(),
            password: password
          })
        }
      );

      // Récupérer la réponse du backend
      const text = await response.text();
      const data = text ? JSON.parse(text) : {};

      // Vérifier si la connexion a réussi
      if (!response.ok) {
        if (response.status === 401 || response.status === 400) {
          setMessage("Email ou mot de passe incorrect. Veuillez réessayer.");
          return;
         }
         setMessage("Impossible de se connecter. Veuillez réessayer plus tard.");
          return;
        }

      // Enregistrer les informations utiles de l'utilisateur
      // Ne jamais enregistrer son mot de passe
      sessionStorage.setItem("user", JSON.stringify(data));

      setMessage("Connexion réussie !");

      // Rediriger selon le rôle
      if (data.role === "DEVELOPER") {
        navigate("/developer-dashboard");
      } else if (data.role === "RECRUITER") {
        navigate("/recruiter-dashboard");
      } else {
        navigate("/");
      }

    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="signin-page">

      <form className="signin-form" onSubmit={handleSubmit}>

        <h2>Welcome Back</h2>
        <p>Connect to your DevOnDeck account</p>

        <label>Email</label>
        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <label>Password</label>
        <input
          type="password"
          placeholder="Enter your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button type="submit" disabled={loading}>
          {loading ? "Connecting..." : "Sign In"}
        </button>

        {message && (
          <p className="signin-message">{message}</p>
        )}

        <p>
          Don't have an account?{" "}
          <Link to="/signup">Create an account</Link>
        </p>

      </form>

    </div>
  );
}

export default SignIn;
