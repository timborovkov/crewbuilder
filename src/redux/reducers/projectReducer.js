const initial = {
    projects: {},
    project: {},
    loadingProjects: false,
    error: null
}

export default (state=initial, action) => {
    switch (action.type) {
        case "PROJECTS_FETCH_START": {
            return {...state, loadingProjects: true}
        }
        case "PROJECTS_FETCH_START": {
            return {...state, loadingProjects: false, error: action.payload}
        }
        case "PROJECTS_FETCHED": {
            return {...state, projects: action.payload, loadingProjects: false, error: null}
        }
        default: {
            return state
        }
    }
}