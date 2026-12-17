import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";

export default function Signup() {
    const [passMatch, setPassMatch] = useState(true);
    const navigate = useNavigate();
    const [message, setMessage] = useState();

    async function registerUser(event) {
        event.preventDefault();

        //recebemos os dados do form
        const formData = new FormData(event.target);

        //fazemos as validações de frontend
        if (formData.get("password") !== formData.get("passwordConfirmation")) {
            setPassMatch(false);
            return;
        }

        //enviamos para a api para registar no servidor
        //criar o objecto
        const user = {
            name: formData.get("name"),
            email: formData.get("email"),
            password: formData.get("password"),
            termsAndConditions: true,
            role: "customer",
        };


        //pedido à api
        try {
            await api.post("/signup", user)
            navigate("/", { state: { message: "User adicionado com sucesso!" } });
        } catch (error) {
            setMessage(error.userMessage || "Falha no registo. Tenta novamente.");
            console.error(error.message);
            // opcional: mostrar erro ao utilizador com um useState
        }
    }

    return (
        <div>
            {message && <div className="alert theme-danger" role="alert">{message}</div>}
            <h6>Registo de Users</h6>
            <form onSubmit={registerUser}>
                <div className="mb-5">
                    <label htmlFor="exampleInputName1" className="form-label">
                        Nome
                    </label>
                    <input
                        name="name"
                        type="text"
                        className="form-control"
                        id="exampleInputName1"
                        aria-describedby="emailHelp"
                    />
                    <label htmlFor="exampleInputEmail1" className="form-label">
                        Email address
                    </label>
                    <input
                        name="email"
                        type="email"
                        className="form-control"
                        id="exampleInputEmail1"
                        aria-describedby="emailHelp"
                    />
                </div>
                <div className="mb-5">
                    <label htmlFor="exampleInputPassword1" className="form-label">
                        Password
                    </label>
                    <input
                        name="password"
                        type="password"
                        className="form-control"
                        id="exampleInputPassword1"
                    />
                </div>
                <div className="mb-5">
                    <label htmlFor="exampleInputPassword2" className="form-label">
                        Confirme a pass:
                    </label>
                    <input
                        name="passwordConfirmation"
                        type="password"
                        className="form-control"
                        id="exampleInputPassword2"
                    />
                </div>
                {!passMatch && (
                    <p className="fg-danger text-start">
                        Atenção que as passwords não coincidem
                    </p>
                )}
                <div className="mb-5 form-field">
                    <input
                        required
                        type="checkbox"
                        className="check"
                        id="exampleCheck1"
                    />
                    <label htmlFor="exampleCheck1">
                        Aceito os termos e condições
                    </label>
                </div>
                <button type="submit" className="btn-solid theme-primary">
                    Submit
                </button>
            </form>
        </div>
    );
}