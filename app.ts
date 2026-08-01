import axios from "axios";

class userControle {

    static API_URL = "http://localhost:3000";

    static async get() {
        try {
            const responde = await axios.get(`${this.API_URL}/users`);
            return responde.data;
        }   catch (error) {
            
            console.error("Error al obtener los usuarios:", error);
            throw error;
        }
    }

    static async login(email: string, password: string) {
        try {
            const users = await this.get();
            const user = users.find((u: { email: string; password: string }) => u.email === email && u.password === password);
            if (!user) {
                throw new Error("Correo electrónico o contraseña incorrectos.");
            }
            return user;
        } catch (error) {
            console.error("Error al iniciar sesión:", error);
            throw error;
        }
    }

    

    static async list() {
        return await this.get();
    }

    static async create(user: { name: string; email: string; password: string }) {
        try {
       const users = await this.get();
       const emailExists = users.some((u: { email: string }) => u.email === user.email);
         if (emailExists) {
          throw new Error("El correo electrónico ya está registrado.");
         }
         const response = await axios.post(`${this.API_URL}/users`, user);
         return response.data;
        } catch (error) {
            console.error("Error al crear el usuario:", error);
            throw error;
        }
    }

    static async update(userId: string, updatedData: {name?: string; email?:string; password?: string }) {
        try {
            const response = await axios.put(`${this.API_URL}/users/${userId}`, updatedData);
            return response.data;
        } catch (error) {
            console.error("Error al actualizar el usuario:", error);
            throw error;
        }
    }
        

    static async delete(userId: string){
        try {
            const response = await axios.delete(`${this.API_URL}/users/${userId}`);
            return response.data;
        } catch (error) {
            console.error("Error al eliminar al usuario:", error);
            throw error;
        }
    }
    
}



async function main() {
    try {
        const users = await userControle.list();
        console.log("Usuarios registrados:");
        console.table(users);
    } catch (error) {
        console.error(error);
    }
}

main();



    


    




//crear clases con a clase se representan controlador de usuario class userControle y va a tener una propiedad estatica que se va a llamar API URL y alli va a tener el local hostp:1000
//alli se van static get static create static login
// validar gmail repetidos
//validar informacipon repetida