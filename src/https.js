import api from "./services/api"

export async function updateMeals(userMeals) {
    const response = await api.put("/user-meals", { meals: userMeals });
    return response.data;
}