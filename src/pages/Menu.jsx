import { useState, useEffect } from 'react';
import { readAllMeals, readAllUserMeals, updateMeals } from '../https';
// import api from '../services/api';
import MealsList from '../components/MealsList/MealsList';
import { useContext } from 'react';
import { AuthContext } from '../contexts/AuthContext';
import Encomendar from './OrderConfirmationReq';

export default function Menu() {
    const [starters, setStarters] = useState([])
    const [mainCourse, setMainCourse] = useState([])
    const [dessert, setDessert] = useState([])
    const [message, setMessage] = useState();
    const [userMeals, setUserMeals] = useState([]);
    const total = userMeals.reduce((sum, meal) => sum + meal.price, 0);
    const { user } = useContext(AuthContext)

    useEffect(() => {
        async function loadMeals() {
            try {
                const availableMeals = await readAllMeals();
                // console.log("response: ", availableMeals.data)
                setStarters(availableMeals.data.starter);
                // console.log("starters: ", setStarters)
                setMainCourse(availableMeals.data["main-course"]);
                setDessert(availableMeals.data.dessert);
            } catch (error) {
                setMessage(error.userMessage);
            }
        }
        loadMeals();
    }, []);


    //função que remove o user-meal
    function removeMeal(_, indexToDelete) {

        // O filter() percorre o arraye devolve uma lista nova APENAS com os lugares cujo 'id' seja diferente do lugar em que acabaste de clicar.
        const updatedMeals = userMeals.filter((meal, index) => index !== indexToDelete);
        // console.log("apagar: ", updatedMeals)
        //Atualiza o para remover a imagem imediatamente visualmente
        setUserMeals(updatedMeals);

        // Manda a lista atualizada  para a API
        updateMeals(updatedMeals, user);;

    }

    // get dos user-meals;
    useEffect(() => {
        async function loadUserMeals() {
            try {
                const response = await readAllUserMeals(user);
                setUserMeals(response.data.meals || []);
            } catch (error) {
                setMessage(error.userMessage);
            }
        }
        loadUserMeals();
    }, [user, user.email]);

    // atualizar dados visualmente de acordo com o que o user selecionou
    function updateVisualUserMeals(selectedMeal) {
        const prevMeals = userMeals || [];
        const mealsAndUser = { ...selectedMeal, userId: user.email }
        const updatedMeals = [mealsAndUser, ...prevMeals];

        setUserMeals(updatedMeals);

        //actualizar dados no servidor, para que quando eu faça refresh ele carregue os dados 'guardados'
        updateMeals(updatedMeals, user);
    }
    console.log("userMeals: ", userMeals)
    return (<div>
        <h3>Menu</h3>

        {message && <div className="alert theme-danger" role="alert">{message}</div>}
        {(user.role != "admin" && userMeals.length > 0) && (
            <div>
                <MealsList meals={userMeals} title="Carrinho" fallbackText="O carrinho está vazio" onSelectPlace={removeMeal} />
                <h4 className="price">Total: {total} €</h4>
                <Encomendar />
            </div>
        )}
        <MealsList meals={starters} title='Entradas' fallbackText='Não existem entradas no Menu' onSelectPlace={updateVisualUserMeals} />
        <MealsList meals={mainCourse} title='Pratos Principais' fallbackText='Não existem pratos principais no Menu' onSelectPlace={updateVisualUserMeals} />
        <MealsList meals={dessert} title='Sobremesas' fallbackText='Não existem entradas no Menu' onSelectPlace={updateVisualUserMeals} />

    </div>)
}
