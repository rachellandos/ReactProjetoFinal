import api from "./services/api"

//////////////////////////////////////////////////
////////////////// USERS /////////////////////////
//////////////////////////////////////////////////


export async function readAllMeals() {
    const allMeals = await api.get("/meals");
    return allMeals.data
}



//////////////////////////////////////////////////
/////////////// USER MEALS ///////////////////////
//////////////////////////////////////////////////
export async function readAllUserMeals( user) {
    const allUserMeals = await api.get(`/user-meals?email=${user.email}`);
    return allUserMeals.data.meals
}

export async function updateMeals(userMeals, user) {
    const response = await api.put("/user-meals", { email: user.email, meals: userMeals });
    return response;
}

// export default function removeMeal(_, indexToDelete) {

//     const updatedMeals = getAllUserMeals.filter((meal, index) => index !== indexToDelete);
//     // console.log("apagar: ", updatedMeals)
// return updatedMeals;
// }

//////////////////////////////////////////////////
///////////////// ORDERS /////////////////////////
//////////////////////////////////////////////////
export async function createOrder(orderDetails) {
    const newOrder = await api.post("/orders", orderDetails)
    return newOrder.data
}

export async function readAllOrders() {
    const allOrders = await api.get("/orders")
    return allOrders.data
}

export async function updateOrderStatus(id, status) {
    const response = await api.put(`/orders/${id}`, { status });
    return response.data;
}
//////////////////////////////////////////////////
////////////////// MEALS /////////////////////////
//////////////////////////////////////////////////