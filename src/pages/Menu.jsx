import { useState, useEffect } from 'react';
import { updateMeals } from '../https';
import api from '../services/api';
import MealsList from '../components/MealsList/MealsList';
// import MealsForm from './MealsForm';


export default function Menu() {
    const [starters, setStarters] = useState([])
    const [mainCourse, setMainCourse] = useState([])
    const [dessert, setDessert] = useState([])
    const [message, setMessage] = useState();
    const [userMeals, setUserMeals] = useState([]);
    const total = userMeals.reduce((sum, meal) => sum + meal.price, 0);

    useEffect(() => {
        async function getMeals() {
            try {
                const availableMeals = await api.get("/meals");
                console.log("response: ", availableMeals)
                setStarters(availableMeals.data.starter);
                console.log("starters: ", setStarters)
                setMainCourse(availableMeals.data["main-course"]);
                setDessert(availableMeals.data.dessert);
            } catch (error) {
                setMessage(error.userMessage);
            }
        }
        getMeals();
    }, []);


    //função que remove o user-meal
    function removeMeal(_, indexToDelete) {

        // O filter() percorre o arraye devolve uma lista nova APENAS com os lugares cujo 'id' seja diferente do lugar em que acabaste de clicar.
        const updatedMeals = userMeals.filter((meal, index) => index !== indexToDelete);
        console.log("apagar: ", updatedMeals)
        //Atualiza o para remover a imagem imediatamente visualmente
        setUserMeals(updatedMeals);

        // Manda a lista atualizada  para a API
        updateMeals(updatedMeals);

    }

    // get dos user-meals;
    useEffect(() => {
        async function getUserMeals() {
            try {
                const response = await api.get("/user-meals");
                setUserMeals(response.data.meals || []);
            } catch (error) {
                setMessage(error.userMessage);
            }
        }
        getUserMeals();
    }, []);

    // atualizar dados visualmente de acordo com o que o user selecionou
    function updateVisualUserMeals(selectedMeal) {
        const prevMeals = userMeals || [];
        const updatedMeals = [selectedMeal, ...prevMeals];

        setUserMeals(updatedMeals);

        //actualizar dados no servidor, para que quando eu faça refresh ele carregue os dados 'guardados'
        updateMeals(updatedMeals)
    }
    console.log("userMEals: ", userMeals)
    return (<div>
        <h3>Menu</h3>

        {message && <div className="alert theme-danger" role="alert">{message}</div>}
        <div>
            <MealsList meals={userMeals} title="Carrinho" fallbackText="O carrinho está vazio" onSelectPlace={removeMeal} />
            <h4 className="price">Total: {total} €</h4>
            <button className='btn-solid theme-accent'> Encomendar </button>

        </div>
        <MealsList meals={starters} title='Menu' fallbackText='Não existem entradas no Menu' onSelectPlace={updateVisualUserMeals} />
        <MealsList meals={mainCourse} title='Menu' fallbackText='Não existem pratos principais no Menu' onSelectPlace={updateVisualUserMeals} />
        <MealsList meals={dessert} title='Menu' fallbackText='Não existem entradas no Menu' onSelectPlace={updateVisualUserMeals} />

    </div>)
}
