import { useContext, useState } from "react";
import MealsList from "../components/MealsList/MealsList";
import { createOrder, readAllUserMeals, updateMeals } from "../https";
import { AuthContext } from "../contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import moment from "moment";


export default function Encomendar() {
    const [userMeals, setUserMeals] = useState([]);
    const [message, setMessage] = useState();
    const [isError, setIsError] = useState(false);
    const { user } = useContext(AuthContext)
    const navigate = useNavigate();


    // get dos user-meals;
    async function getUserMeals() {
        try {
            const response = await readAllUserMeals(user);
            // console.log("response: ", response)
            setUserMeals(response || []);
        } catch (error) {
            setMessage(error.userMessage);
        }
    }

    // post da order;
    async function registerOrder(event) {
        event.preventDefault();

        const items = userMeals.map((userMeal) => userMeal.name)
        const orderDetails = {user: user.name, items: items, date: moment().format('DD MM YYYY hh:mm:ss'), status: "pending"}

        try {
            const response = await createOrder(orderDetails);
            setIsError(false);
            await updateMeals([], user);
            setUserMeals([])
            console.log(response)
            navigate("/", { state: { message: "Pedido realizado com sucesso!" } });

            
        } catch (error) {
            setIsError(true);
            setMessage(error.userMessage);
            // console.error(error.message);
            // opcional: mostrar erro ao utilizador com um useState
        }

    }


    return (
        <div>
            <button type="button" className="btn-solid theme-accent" data-bs-toggle="dialog" data-bs-target="#swapDialog1" onClick={getUserMeals}
            >
                Encomendar
            </button>
            <dialog className="dialog" id="swapDialog1" aria-labelledby="swapDialog1Label">
                <div className="dialog-header">
                    <h1 className="dialog-title" id="swapDialog1Label">Rever Encomenda</h1>
                    <button type="button" className="btn-close" data-bs-dismiss="dialog" aria-label="Close"></button>
                </div>
                <div className="dialog-body">
                    {message && <div className={`alert ${isError ? "theme-danger" : "theme-success"}`} role="alert">{message}</div>}
                    <MealsList meals={userMeals} />
                </div>
                <div className="dialog-footer">
                    <button type="button" className="btn-solid theme-secondary" data-bs-dismiss="dialog">Close</button>
                    <button type="submit" className="btn-solid theme-accent" data-bs-toggle="dialog" onClick={registerOrder}>Confirmar</button>
                </div>
            </dialog>
        </div>)
}