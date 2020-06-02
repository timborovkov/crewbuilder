import Firebase from 'firebase/app'

/*
export function fetchProjects(companyId) {
    return function(dispatch) {
        dispatch({type: 'PROJECTS_FETCH_START'})
        Firebase.firestore().collection("company").doc(companyId).collection("projects").get().then((querySnapshot) => {
            var projectsFound = {}
            querySnapshot.forEach(function(doc) {
                projectsFound[doc.id] = doc.data()
            });
            dispatch({type: 'PROJECTS_FETCHED', payload: projectsFound})
        }).catch((error)=>{
            dispatch({type: 'PROJECTS_FETCH_ERROR', error: error})
        })
    }
}
*/