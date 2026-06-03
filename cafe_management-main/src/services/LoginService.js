import axios from "axios";
import TokenService from "./TokenService";

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL;

class LoginService{
    login(loginParams){
        return axios.post(`${API_BASE_URL}/api/login`, loginParams);
    }

    logout(){
        TokenService.setTokenInHeader();
        return axios.get(`${API_BASE_URL}/api/logout`);
    }
}

export default new LoginService();