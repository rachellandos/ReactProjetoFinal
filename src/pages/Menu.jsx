import { useState, useEffect } from 'react';
// import { updatePlaces } from '../https';
import api from '../services/api';
// import PlacesForm from './PlacesForm';


export default function Menu() {
    const [starters, setStarters] = useState([])
    const [mainCourse, setMainCourse] = useState([])
    const [dessert, setDessert] = useState([])
    const [message, setMessage] = useState();

    // const [userMeals, setUserMeals] = useState([]);
    useEffect(() => {
        async function getMeals() {
            try {
                const response = await api.get("/meals");
                console.log("response: ",response)
                setStarters(response.data.starter);
                console.log("starters: ", setStarters)
                setMainCourse(response.data["main-course"]);
                setDessert(response.data.dessert);
            } catch (error) {
                setMessage(error.userMessage);
            }
        }
        getMeals();
    },[] );

    function showMeals(title, meals) {
        return (
            <>
                <h6>{title}</h6>
                <ul>
                    {meals.map((meal, index) => (
                        <li key={index}>
                            {meal.name}: {Number(meal.price).toFixed(2)} €
                        </li>
                    ))}
                </ul>
            </>
        );
    }

    // //função que remove o lugar
    // function removePlace(placeToDelete) {

    //     // O filter() percorre o arraye devolve uma lista nova APENAS com os lugares cujo 'id' seja diferente do lugar em que acabaste de clicar.
    //     const updatedPlaces = userMeals.filter((place) => place.id !== placeToDelete.id);

    //     //Atualiza o para remover a imagem imediatamente visualmente
    //     setUserMeals(updatedPlaces);

    //     // Manda a lista atualizada  para a API
    //     updatePlaces(updatedPlaces);

    // }

    // carrega os dados q ue o user escolheu da api
    // useEffect(() => {
    //     fetch("http://localhost:3000/user-places")
    //         .then((response) => response.json())
    //         .then((resData) => {
    //             setUserMeals(resData.places);
    //         });
    // }, []);

    // atualizar dados visualmente de acordo com o que o user selecionou
    // function updateVisualUserPlaces(selectedPlace) {
    //     const prevPlaces = userMeals || [];

    //     if (prevPlaces.some((place) => place.id === selectedPlace.id)) {
    //         return;
    //     }

    //     const updatedPlaces = [selectedPlace, ...prevPlaces];

    //     setUserMeals(updatedPlaces);

    //     //actualizar dados no servidor, para que quando eu faça refresh ele carregue os dados 'guardados'
    //     updatePlaces(updatedPlaces)
    // }


    return (<div>
        <h3>Menu</h3>
        {/* <PlacesForm onPlaceAdded={(place) => setAvailableMeals((prev) => [...prev, place])} /> */}
        {/* <Places places={userMeals} title="Lugares Escolhidos" fallbackText="Ainda não existem lugares escolhidos pelo user on" onSelectPlace={removePlace} /> */}
        {/* <Places places={availableMeals} title='Lugares Disponíveis para visitar' fallbackText='Não existem lugares disponíveis' onSelectPlace={updateVisualUserPlaces} /> */}
        {message && <div className="alert theme-danger" role="alert">{message}</div>}
        {showMeals("Entradas", starters)}
        {showMeals("Pratos Principais", mainCourse)}
        {showMeals("Sobremesas", dessert)}
        

    </div>)
}
