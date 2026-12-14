import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";

export default function Login() {
    const navigate = useNavigate();
    const { login, user } = useAuth();



    async function handleSubmit(event) {
        event.preventDefault();

        const formData = new FormData(event.target);
        const { email, password } = Object.fromEntries(formData.entries());

        const success = await login({ email, password });



        if (success) {
            (user.role == "customer" ? navigate("/") : navigate("/management"))
        } else {
            alert("User com dados inválidos!");
        }


    }

    return (
        <div>
        <form onSubmit={handleSubmit}>
            <input type="email" name="email" placeholder="Email" required />
            <input type="password" name="password" placeholder="Password" required />
            <button type="submit">Entrar</button>
        </form>

        <p>Ainda não tens conta? <Link to={'/register'}>Cria aqui a tua conta!</Link></p>
        </div>
    );
}
