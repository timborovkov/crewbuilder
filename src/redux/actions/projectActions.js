import Firebase from 'firebase/app'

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

export function deleteProject(user, projectId) {
    return function(dispatch) {
        var r = window.confirm("Are you sure you want to delete this project?");
        if (r == true) {
            Firebase.firestore().collection('company').doc(user.company).collection('projects').doc(projectId).delete().then(function() {
                console.log("Document successfully deleted!");
                dispatch({type: 'PROJECTS_REMOVE', payload: projectId})
                window.location.href = '/projects'
            }).catch(function(error) {
                console.error("Error removing document: ", error);
            })
        }
    }
}