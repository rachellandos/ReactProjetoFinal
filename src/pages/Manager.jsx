import { useEffect, useState } from "react";
import api from "../services/api";
import { readAllMeals } from "../https";
import MealsList from "../components/MealsList/MealsList";

export default function Manager() {
    const [name, setName] = useState();
    const [price, setPrice] = useState();
    const [type, setType] = useState();
    const [message, setMessage] = useState();
    const [isError, setIsError] = useState(false);
    const [allMeals, setAllMeals] = useState([])

    async function registerMeals(event) {
        event.preventDefault();

        //enviamos para a api para registar no servidor
        //criar o objecto
        const meal = {
            type,
            name,
            price: Number(price)
        };


        //pedido à api
        try {
            const response = await api.post("/addMeals", meal);
            setIsError(false);
            setMessage(`${meal.name} adicionado/a com sucesso!`);
            console.log(response.data)
            event.target.reset();
        } catch (error) {
            setIsError(true);
            setMessage(error.userMessage);
            console.error(error.message);
            // opcional: mostrar erro ao utilizador com um useState
        }
    }

    useEffect(() => {
        async function loadMeals() {
            try { 
                const allMeals = await readAllMeals() 
                console.log("readAll: ", allMeals)
                setAllMeals([...allMeals.starter, ...allMeals["main-course"], ...allMeals.dessert])
                
            } catch(error) {
                setMessage(error.userMessage)
            }
            
        }
        loadMeals()
    }, [])

    return (
        <>
            <div className="row">
                <div className="col-6 card">
                    <div className="card-header">
                        <h6>Registo de Pratos</h6>
                    </div>
                    <div className="card-body">
                        <form onSubmit={registerMeals}>
                            <div className="mb-5 form-field">
                                <label htmlFor="type">Tipo de Prato</label>
                                <select className="form-control" name="type" id="type-select" onChange={(e) => setType(e.target.value)} required>
                                    <option value="">--Selecione uma opção--</option>
                                    <option value="starter">Entrada</option>
                                    <option value="main-course">Prato Principal</option>
                                    <option value="dessert">Sobremesa</option>
                                </select>
                            </div>

                            <div className="mb-5 form-field">
                                <label htmlFor="name" className="form-label">
                                    Nome do Prato
                                </label>
                                <input
                                    name="name"
                                    type="text"
                                    className="form-control"
                                    id="meal-name" onChange={(e) => setName(e.target.value)} required
                                />
                            </div>

                            <div className="mb-5 form-field">
                                <label htmlFor="price" className="form-label">
                                    Preço
                                </label>
                                <input
                                    name="price"
                                    type="number"
                                    className="form-control"
                                    id="price" min={0.00} step={0.01} onChange={(e) => setPrice(e.target.value)} required
                                />
                            </div>
                            <button type="submit" className="btn-solid theme-primary">
                                Submit
                            </button>
                            {message && <div className={`alert ${isError ? "theme-danger" : "theme-success"}`} role="alert">{message}</div>}
                        </form>
                    </div>
                </div>
            </div>
            <section>
                <MealsList meals={allMeals} title="Pratos" fallbackText="O carrinho está vazio" />
            </section>
        </>
    );
}