import Firebase from 'firebase/app'

export function changeCompany(change) {
    console.log("change", change)
    return { 'type': 'COMPANY_CHANGE', 'payload': change }
}

/*
export function saveCompany(user) {
    return function(dispatch) {
        // TODO: change this to company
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
            dispatch({ 'type': 'COMPANY_SAVE' })
        });
    }
}
*/

export function fetchCompany(companyID) {
    return function(dispatch) {
        dispatch({ 'type': 'COMPANY_FETCH_START'})
        var companyRef = Firebase.firestore().collection("company").doc(companyID);
        companyRef.get().then((doc) => {
            if (doc.exists) {
                dispatch({ 'type': 'COMPANY_FETCHED', 'payload': {...doc.data()}})
            } else {
                dispatch({ 'type': 'COMPANY_FETCHED_EMPTY'})
            }
        }).catch((error) => {
            dispatch({ 'type': 'COMPANY_FETCH_FAILED', 'payload': error})
        });
    }
}