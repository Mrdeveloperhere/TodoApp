export const API_BASE_URL = "http://localhost:7053/api";

export const USER_API_URL = {
    user: {
        register: "/userRoutes/register",
        login: "/userRoutes/login",
       
        updateUser: (id) => `/userRoutes/${id}/profile`,
    
       
    },
};


export const TASK_API_URL = {
    task: {
        getAllTasks: "/taskRoutes",
        createTask: "/taskRoutes",
        updateTask: (id) => `/taskRoutes/${id}`,
        deleteTask: (id) => `/taskRoutes/${id}`,
    },
};