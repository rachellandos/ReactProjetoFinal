import { useNavigate } from "react-router-dom";

export default function Meals() {
    const navigate = useNavigate();

    async function registerMeals(event) {
        event.preventDefault();

        //recebemos os dados do form
        const formData = new FormData(event.target);

        //fazemos as validações de frontend
        if (formData.get("name") == null || formData.get("type") == null) {
            return;
        }

        //enviamos para a api para registar no servidor
        //criar o objecto
        const meal = {
            name: formData.get("name"),
            type: formData.get("type"),
        };


        //pedido à api
        try {
            const response = await fetch("http://localhost:3000/addMeals", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(meal),
            });

            if (!response.ok) {
                throw new Error("Falha no registo");
            }

            navigate("/", { state: { message: `${meal.type} adicionado/a com sucesso!` } });
        } catch (error) {
            console.error(error.message);
            // opcional: mostrar erro ao utilizador com um useState
        }
    }

    return (
        <div className="row">
            <div className="col-6 card">
                <div className="card-header">
                    <h6>Registo de Pratos</h6>
                </div>
                <div className="card-body">
                    <form onSubmit={registerMeals}>
                        <div className="mb-5 form-field">
                            <label htmlFor="name" className="form-label">
                                Nome do Prato
                            </label>
                            <input
                                name="name"
                                type="text"
                                className="form-control"
                                id="meal-name"
                            />
                        </div>
                        <div className="mb-5 form-field">
                            <label htmlFor="type">Tipo de Prato</label>

                            <select className="form-control" name="type" id="type-select">
                                <option value="">--Selecione uma opção--</option>
                                <option value="starter">Entrada</option>
                                <option value="main-course">Prato Principal</option>
                                <option value="dessert">Sobremesa</option>
                            </select>
                        </div>
                        <button type="submit" className="btn-solid theme-primary">
                            Submit
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}