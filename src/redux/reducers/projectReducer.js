const initial = {
    projects: {},
    new_project: {
        name: "",
        description: "",
        hourly_billing: 0,
        hours_per_month: 0,
        required_experience: 0,
        start_date: new Date(),
        end_date: new Date(),
        skills_required: [],
        applicants_assigned: [],

    },
    skills: {},
    loadingProjects: true,
    error: null
}

Array.prototype.remove =  function() {
    var what, a = arguments, L = a.length, ax;
    while (L && this.length) {
        what = a[--L];
        while ((ax = this.indexOf(what)) !== -1) {
            this.splice(ax, 1);
        }
    }
    return this;
}

export default (state=initial, action) => {
    switch (action.type) {
        case "PROJECTS_FETCH_START": {
            return {...state, loadingProjects: true}
        }
        case "PROJECTS_FETCHED": {
            return {...state, projects: action.payload, loadingProjects: false, error: null}
        }
        case "PROJECTS_ADD": {
            var new_projects = {...state.projects}
            new_projects[action.payload.key] = action.payload.project
            return {...state, projects: new_projects}
        }
        case "NEW_PROJECT_CHANGE": {
            return {...state, new_project: {...state.new_project, ...action.payload}}
        }
        case "NEW_PROJECT_CHANGE_SKILLS": {
            var new_skills = [...state.new_project.skills_required]
            if (action.payload.checked) {
                new_skills.push(action.payload.key)
            } else {
                new_skills.remove(action.payload.key)
            }
            return {...state, new_project: {...state.new_project, skills_required: new_skills}}
        }
        case "SKILLS_SET": {
            return {...state, skills: action.payload}
        }
        default: {
            return state
        }
    }
}