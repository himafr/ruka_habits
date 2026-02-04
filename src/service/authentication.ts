import { storage } from "../../lib/mmk";
import { LoginCredentials } from "../types/authTypes";
const checkName=/^(?=.{4,30}$)[A-Za-z\u0600-\u06FF]+([ .'-][A-Za-z\u0600-\u06FF]+)*$/

 export async function loginService({name}:LoginCredentials){

  console.log(checkName.test(name))
if(!checkName.test(name))return false;

    storage.set("user.name",name)
    return true;
}

