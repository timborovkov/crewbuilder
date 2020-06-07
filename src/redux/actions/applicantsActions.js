import Firebase from 'firebase/app'

/*
export function createProject(project, user) {
    return function(dispatch) {
        Firebase.firestore().collection('company').doc(user.company).collection('projects').add(project).then( (doc) => {
            dispatch({type: 'PROJECTS_ADD', payload: {
                key: doc.id,
                project: project
            }});
            alert("New project added")
        }).catch( error => {
            alert(`Whoops, couldn't create the project: ${error.message}`)
        })
    }
}
*/