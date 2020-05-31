import Firebase from 'firebase/app'

export function fetchUser() {
    return function(dispatch) {
        dispatch({ 'type': 'USER_FETCH_START'})
        Firebase.auth().onAuthStateChanged((auth)=>{
            var userRef = Firebase.firestore().collection("users").doc(auth.uid);
            userRef.get().then((doc) => {
                if (doc.exists) {
                    dispatch({ 'type': 'USER_FETCHED', 'payload': {...auth, ...doc.data()}})
                } else {
                    const userDataDB = {
                        name: auth.displayName,
                        company: "",
                        role: "",
                        phone: "",
                        email: auth.email,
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
        }, (error)=>{
            dispatch({ 'type': 'USER_FETCH_FAILED', 'payload': error})
        })
    }
}