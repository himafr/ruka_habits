export interface LoginCredentials{
    name: string;
}

export type AuthContextType ={
    name: string |undefined;
    isAuthenticated:boolean;
    isLoading:boolean;
    login: (credentials:LoginCredentials)=>Promise<string|null>;
    logout?: ()=>Promise<void>;
}