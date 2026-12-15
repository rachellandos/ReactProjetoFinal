import api from "./services/api"

export async function updateMeals(userMeals, user) {
    const response = await api.put("/user-meals", { email: user.email, meals: userMeals });
    return response.data;
}