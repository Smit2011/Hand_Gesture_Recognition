import { GUEST_ENTER, GUEST_EXIT, GUEST_KEY, LOAD_PROF, LOGIN_FAIL, LOGIN_REQ, LOGIN_SUCCESS, LOGOUT } from '../action-types';
import Cookies from 'js-cookie';

const readGuest = () => {
    try {
        return sessionStorage.getItem(GUEST_KEY) === '1'
    } catch {
        return false
    }
}

const initialState = {
    // Guest mode: use Detect without logging in (nothing is saved to Firebase).
    isGuest: readGuest(),

    accessToken: Cookies.get('sign-language-ai-access-token') ? Cookies.get('sign-language-ai-access-token') : null,

    user: Cookies.get('sign-language-ai-user') ? JSON.parse(Cookies.get('sign-language-ai-user')) : null,
    
    loading: false
}


export const authReducer = (state = initialState, action)=>{
      
    const {type,payload} = action

    switch(type){

        case LOGIN_REQ:
            return {...state, loading:true, error:null}
        
        case LOGIN_SUCCESS:
            return {...state, accessToken:payload, loading:false, error:null, isGuest:false}

        case GUEST_ENTER:
            return {...state, isGuest:true}

        case GUEST_EXIT:
            return {...state, isGuest:false}

        case LOGIN_FAIL:
            return {...state, accessToken:null, loading: false, error: payload}

        case LOAD_PROF:
            return {...state, user: payload}

        case LOGOUT:
            return {...state, accessToken: null, user: null}

        default:
            return state
    }
}