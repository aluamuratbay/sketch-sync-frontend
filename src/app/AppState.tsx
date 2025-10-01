import React, { createContext, useState } from "react";
import { Provider } from "react-redux";
import { store } from "./store";
import { User } from "../types/User";

type AppContextType = {
  jwtToken: string;
  setJwtToken: (token: string) => void;
  user: User | null;
  setUser: (user: User | null) => void;
};

export const AppContext = createContext<AppContextType | undefined>(undefined);

export default function AppState({ children } : { children: React.ReactNode }) {
    const [jwtToken, setJwtToken] = useState(() => {
		const storage = localStorage.getItem("JwtToken");
	    return storage ? storage : "";
	});

    const updateToken = (token: string) => {
        setJwtToken(token);
        localStorage.setItem("JwtToken", token);
    };

    const [user, setUser] = useState<User | null>(() => {
        try {
            const storage = localStorage.getItem("User");
            return storage ? JSON.parse(storage) : null;
        } catch {
            return null;
        }
    });

    const updateUser = (user: User | null) => {
        setUser(user);
        if(user)
            localStorage.setItem("User", JSON.stringify(user));
    };

    return (
        <Provider store={store}>
            <AppContext.Provider
                value={{
                    jwtToken: jwtToken,
                    setJwtToken: updateToken,
                    user: user,
                    setUser: updateUser
                }}
            >
                { children }
            </AppContext.Provider>
        </Provider>
    )
}