import Firebase from 'firebase/app'
import ReactGA from 'react-ga'

import { initSession } from './init'

export function changeUser(change) {
    console.log("change", change)
    return { 'type': 'USER_CHANGE', 'payload': change }
}

export function saveUser(user) {
    return function(dispatch) {
        const userRef = Firebase.firestore().collection("users").doc(user.uid);
        userRef.update({
            company:  user.company,
            role:  user.role,
            phone:  user.phone,
            country:  user.country,
            city:  user.city,
            state:  user.state,
            zip:  user.zip,
            address: user.address,
            email: user.email,
            name: user.name
        }).then(()=>{
            dispatch({ 'type': 'USER_SAVE' })
        });
    }
}

export function loginUser() {
    return function(dispatch) {
        ReactGA.event({
            category: 'User',
            action: 'Log in',
        })
        let provider = new Firebase.auth.GoogleAuthProvider()
        Firebase.auth().signInWithRedirect(provider).then( result => {
          dispatch({ 'type': 'USER_LOGIN', 'payload': result.user})
          initSession()
        }).catch( error => {
          dispatch({ 'type': 'USER_LOGIN_FAILED', 'payload': error})
        })
    }
}

export function logoutUser() {
    return function(dispatch) {
        ReactGA.event({
            category: 'User',
            action: 'Log out',
        })
        Firebase.auth().signOut()
        dispatch({ 'type': 'USER_LOGOUT'})
    }
}
