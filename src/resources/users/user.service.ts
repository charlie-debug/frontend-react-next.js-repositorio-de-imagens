import { AccessToken, Credentials, User, UserSessionToken } from '@/resources/users/user.resource'
import { error } from 'console';
import { stringify } from 'querystring';
import jwt from 'jwt-decode'
import { number } from 'yup';

class UserService {
    BaseURL: string = "http://localhost:8080/users";
    static AUTH_PARAM: string = "_auth";

    async buscar(): Promise<User[]> {
        const response = await fetch(this.BaseURL);
        return await response.json();
    }

    async authenticate(credentials: Credentials): Promise<AccessToken> {
        const response = await fetch(this.BaseURL + "/auth", {
            method: 'POST',
            body: JSON.stringify(credentials),
            headers: {
                "Content-Type": "application/json"
            }
        });
        if (response.status == 401) {
            throw new Error("verifique as suas credenciais!");
        }
        return await response.json();
    }

    async save(user: User): Promise<void> {
        const response = await fetch(this.BaseURL, {
            method: "POST",
            body: JSON.stringify(user),
            headers: {
                "Content-Type": "application/json"
            }

        });
        console.log("resposta:", response)
        if (response.status == 409) {
            //  throw new Error("o usuário com este email já existe!")
            const responseError = await response.json();
            throw new Error(responseError.error)
        }

    }
    initSession(token: AccessToken) {
        if (token.accessToken) {
            const decodedToken: any = jwt(token.accessToken);
            console.log("meu token:", token)
            console.log("decoded token:", decodedToken);

            const userSessionToken: UserSessionToken = {
                accessToken: token.accessToken,
                email: decodedToken.sub,
                name: decodedToken.name,
                expiration: decodedToken.exp,

            }

            this.setUserSession(userSessionToken);

        }
    }

    setUserSession(userSessionToken: UserSessionToken) {
        localStorage.setItem(UserService.AUTH_PARAM, JSON.stringify(userSessionToken))
    }
    getUserSesion(): UserSessionToken | null {
        const authString = localStorage.getItem(UserService.AUTH_PARAM);
        if (!authString) {
            return null;
        }
        const token: UserSessionToken = JSON.parse(authString);
        return token;
    }
    isSessionValid(): boolean {
        const userSession: UserSessionToken | null = this.getUserSesion();
        if (!userSession) {
            return false;
        }
        const expiration: number | undefined = userSession.expiration;
        if (expiration) {
            const expirationDateMillis = expiration * 1000;
            console.log("data de expiração:", new Date(expirationDateMillis));
            return new Date() < new Date(expirationDateMillis);

        }
        return false;
    }

}

export const useUserService = () => new UserService();