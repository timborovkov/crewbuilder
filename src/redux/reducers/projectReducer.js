import moment from 'moment'

const initial = {
    projects: {},
    new_project: {
        name: "",
        description: "",
        hourly_billing: 0,
        hours_per_month: 0,
        required_experience: 0,
        start_date: moment().toString(),
        end_date: moment().toString(),
        no_end_date: false,
        skills_required: [],
        languages_required: [],
        applicants_assigned: [],
    },
    skills: {},
    languages: {},
    loadingProjects: true,
    error: null
}

function removeFromArray(arr) {
    var what, a = arguments, L = a.length, ax;
    while (L > 1 && arr.length) {
        what = a[--L];
        while ((ax= arr.indexOf(what)) !== -1) {
            arr.splice(ax, 1);
        }
    }
    return arr;
}

export default (state=initial, action) => {
    var new_projects = {...state.projects}
    switch (action.type) {
        case "PROJECTS_FETCH_START": {
            return {...state, loadingProjects: true}
        }
        case "PROJECTS_FETCHED": {
            return {...state, projects: action.payload, loadingProjects: false, error: null}
        }
        case "PROJECTS_ADD": {
            new_projects[action.payload.key] = action.payload.project
            return {...state, projects: new_projects}
        }
        case "PROJECTS_REMOVE": {
            delete new_projects[action.payload]
            return {...state, projects: new_projects}
        }
        case "SET_PROJECT_TO_EDIT": {
            return {...state, new_project: state.projects[action.payload]}
        }
        case "UPDATE_PROJECT": {
            var newProjects = {...state.projects}
            var projectId = action.payload.projectId
            var new_project = action.payload.new_project
            newProjects[projectId] = new_project
            return {...state, projects: newProjects}
        }
        case "NEW_PROJECT_CHANGE": {
            return {...state, new_project: {...state.new_project, ...action.payload}}
        }
        case "NEW_PROJECT_CHANGE_SKILLS": {
            var new_skills = [...state.new_project.skills_required]
            if (action.payload.checked) {
                new_skills.push(action.payload.key)
            } else {
                removeFromArray(new_skills, action.payload.key)
            }
            return {...state, new_project: {...state.new_project, skills_required: new_skills}}
        }
        case "NEW_PROJECT_CHANGE_LANGUAGES": {
            var new_languages = [...state.new_project.languages_required]
            if (action.payload.checked) {
                new_languages.push(action.payload.key)
            } else {
                removeFromArray(new_languages, action.payload.key)
            }
            return {...state, new_project: {...state.new_project, languages_required: new_languages}}
        }
        case "SKILLS_SET": {
            return {...state, skills: action.payload}
        }
        case "LANGUAGES_SET": {
            return {...state, languages: action.payload}
        }
        default: {
            return state
        }
    }
}