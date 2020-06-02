import Firebase from 'firebase/app'

export function changeCompany(change) {
    console.log("change", change)
    return { 'type': 'COMPANY_CHANGE', 'payload': change }
}

export function saveCompany(user, payload) {
    return function(dispatch) {
        const userRef = Firebase.firestore().collection("company").doc(user.company);
        userRef.update({
            address: payload.address,
            business_id: payload.business_id,
            city: payload.city,
            country: payload.country,
            description: payload.description,
            industry: payload.industry,
            logo: payload.logo,
            members: payload.members,
            name: payload.name,
            state: payload.state,
            zip: payload.zip,
        }).then(()=>{
            dispatch({ 'type': 'COMPANY_SAVE' })
        });
    }
}