import Firebase from 'firebase/app'
import ReactGA from 'react-ga'

export function changeUser(change) {
    console.log("change", change)
    return { 'type': 'USER_CHANGE', 'payload': change }
}

export function saveUser(user) {
    return function(dispatch) {
        const userRef = Firebase.firestore().collection("users").doc(user.uid);
        userRef.update(user);
        dispatch({ 'type': 'USER_SAVE' })
    }
}

export function fetchUser() {
    return function(dispatch) {
        dispatch({ 'type': 'USER_FETCH_START'})
        Firebase.auth().onAuthStateChanged((auth)=>{
            if (auth) {
                // Login success
                var userRef = Firebase.firestore().collection("users").doc(auth.uid);
                userRef.get().then((doc) => {
                    if (doc.exists) {
                        dispatch({ 'type': 'USER_FETCHED', 'payload': {...auth, ...doc.data()}})
                    } else {
                        const userDataDB = {
                            ...auth,
                            company: "",
                            role: "",
                            phone: "",
                            country: "",
                            city: "",
                            state: "",
                            zip: "",
                            address: "",
                        }
                        userRef.set(userDataDB)
                        .then(() => {
                            console.log("Document successfully written!");
                            dispatch({ 'type': 'USER_FETCHED', 'payload': {...auth, ...userDataDB}})
                        })
                        .catch((error) => {
                            dispatch({ 'type': 'USER_FETCH_FAILED', 'payload': error})
                        });
                    }
                }).catch((error) => {
                    dispatch({ 'type': 'USER_FETCH_FAILED', 'payload': error})
                });
            } else {
                dispatch({ 'type': 'USER_FETCHED_EMPTY'})
            }
        }, (error)=>{
            dispatch({ 'type': 'USER_FETCH_FAILED', 'payload': error})
        })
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
          fetchUser()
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
