import axios from "axios";

// o estafeta já sabe a morada e só espera 5 segundos
    const api = axios.create({
        baseURL: "http://localhost:3000",
        timeout: 5000
    });

    // o porteiro: vê os erros antes de chegarem ao componente
    api.interceptors.response.use(
        (response) => response,
        (error) => {
            if (error.response) {
                // o servidor respondeu, mas disse "não"
                error.userMessage = `O servidor recusou o pedido (erro ${error.response.status})`;
            } else if (error.code === "ECONNABORTED") {
                error.userMessage = "O servidor demorou demasiado";
            } else {
                error.userMessage = "Não foi possível ligar ao servidor";
            }
            return Promise.reject(error);
        }
    );

export default api;