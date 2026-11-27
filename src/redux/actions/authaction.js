import firebase from "firebase/compat/app";
import { auth } from "../../firebase";
import Cookies from 'js-cookie';

import {
  GUEST_ENTER,
  GUEST_EXIT,
  GUEST_KEY,
  LOAD_PROF,
  LOGIN_FAIL,
  LOGIN_REQ,
  LOGIN_SUCCESS,
  LOGOUT,
} from "../action-types";

export const login = () => async (dispatch) => {
  try {
    dispatch({
      type: LOGIN_REQ,
    });

    if (!auth) {
      throw new Error(
        "Firebase is not configured. Add the Firebase values to .env.local and restart the app."
      );
    }

    const provider = new firebase.auth.GoogleAuthProvider();
    
    const res = await auth.signInWithPopup(provider);

    const accessToken = res.credential?.accessToken;

    const profile = {
      name: res.additionalUserInfo?.profile?.name || res.user.displayName,
      photoURL: res.additionalUserInfo?.profile?.picture || res.user.photoURL,
      userId: res.additionalUserInfo?.profile?.id || res.user.uid,
    };
    

    Cookies.set('sign-language-ai-access-token', accessToken, { expires: 2 });
    Cookies.set('sign-language-ai-user', JSON.stringify(profile) , { expires: 2 })

    dispatch({
      type: LOGIN_SUCCESS,
      payload: accessToken,
    });

    dispatch({
      type: LOAD_PROF,
      payload: profile,
    });
  } catch (error) {
    dispatch({
      type: LOGIN_FAIL,
      payload: error.message,
    });
  }
};


const setGuestFlag = (on) => {
    try {
        if (on) sessionStorage.setItem(GUEST_KEY, '1');
        else sessionStorage.removeItem(GUEST_KEY);
    } catch {
        /* storage blocked — guest mode lasts until refresh */
    }
}

export const enterGuest = () => (dispatch) => {
    setGuestFlag(true);
    dispatch({ type: GUEST_ENTER });
}

export const exitGuest = () => (dispatch) => {
    setGuestFlag(false);
    dispatch({ type: GUEST_EXIT });
}

export const logout = () => async dispatch =>{

    if (auth) await auth.signOut()

    dispatch({
        type: LOGOUT
    }) 

    Cookies.remove('sign-language-ai-access-token');
    Cookies.remove('sign-language-ai-user');
}
