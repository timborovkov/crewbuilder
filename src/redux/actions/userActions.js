import Firebase from 'firebase/app'
import ReactGA from 'react-ga'

import { fetchCompany } from './companyActions'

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

// TODO: as this one is mostly used like initial load functions, it should named appropriately and moved to a seperate file
// Loads in addition to user data also company data, skills and projects
export function fetchUser() {
    return function(dispatch) {
        // Fetch available skills
        Firebase.firestore().collection("skills").get().then((querySnapshot) => {
            var skillsFound = {}
            querySnapshot.forEach(function(doc) {
                skillsFound[doc.id] = doc.data()
            });
            dispatch({ 'type': 'SKILLS_SET', 'payload': skillsFound})
        });
        // Fetch user data
        dispatch({ 'type': 'USER_FETCH_START'})
        Firebase.auth().onAuthStateChanged((auth)=>{
            if (auth) {
                var userRef = Firebase.firestore().collection("users").doc(auth.uid);
                userRef.get().then((doc) => {
                    if (doc.exists) {
                        dispatch({ 'type': 'USER_FETCHED', 'payload': {...auth, ...doc.data()}})
                        const companyID = doc.data().company;
                        if (companyID !== "") {
                            // Fetch company data
                            var companyRef = Firebase.firestore().collection("company").doc(companyID)
                            companyRef.get().then((doc) => {
                                if (doc.exists) {
                                    dispatch({ 'type': 'COMPANY_FETCHED', 'payload': {...doc.data()}})
                                    // Fetch projects
                                    dispatch({type: 'PROJECTS_FETCH_START'})
                                    Firebase.firestore().collection("company").doc(companyID).collection("projects").get().then((querySnapshot) => {
                                        var projectsFound = {}
                                        querySnapshot.forEach(function(doc) {
                                            projectsFound[doc.id] = doc.data()
                                        });
                                        dispatch({type: 'PROJECTS_FETCHED', 'payload': projectsFound})
                                    }).catch((error)=>{
                                        console.error(error)
                                    })
                                } else {
                                    dispatch({ 'type': 'COMPANY_FETCHED_EMPTY'})
                                }
                            }).catch((error) => {
                                dispatch({ 'type': 'COMPANY_FETCH_FAILED', 'payload': error})
                            });
                        } else {
                            dispatch({ 'type': 'COMPANY_FETCHED_EMPTY'})
                        }
                    } else {
                        const userDataDB = {
                            company: "",
                            role: "",
                            phone: "",
                            country: "",
                            city: "",
                            state: "",
                            zip: "",
                            address: "",
                            email: auth.email,
                            name: auth.displayName,
                            photoURL: auth.photoURL,
                            displayName: auth.displayName
                        }
                        userRef.set(userDataDB)
                        .then(() => {
                            dispatch({ 'type': 'USER_FETCHED', 'payload': {...auth, ...userDataDB}})
                            dispatch({ 'type': 'COMPANY_FETCHED_EMPTY'})
                        })
                        .catch((error) => {
                            dispatch({ 'type': 'USER_FETCH_FAILED', 'payload': error})
                            dispatch({ 'type': 'COMPANY_FETCH_FAILED', 'payload': error})
                        });
                    }
                }).catch((error) => {
                    dispatch({ 'type': 'USER_FETCH_FAILED', 'payload': error})
                    dispatch({ 'type': 'COMPANY_FETCH_FAILED', 'payload': error})
                });
            } else {
                dispatch({ 'type': 'USER_FETCHED_EMPTY'})
                dispatch({ 'type': 'COMPANY_FETCHED_EMPTY'})
            }
        }, (error)=>{
            dispatch({ 'type': 'USER_FETCH_FAILED', 'payload': error})
            dispatch({ 'type': 'COMPANY_FETCH_FAILED', 'payload': error})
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
