const initial = {
    positions: {},
    new_position: {
        title: "",
        description: "",
        requirements: "",
        location: "", // eg. Helsinki
        type: "", // Full-time, part-time, freelance, project
        hours_per_month: 0,
        required_experience: 0,
        skills_required: [],
        hero_banner: "",
        release_date: new Date()
    },
    loadingOpenPositions: true,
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
    switch (action.type) {
        case "OPENPOSTIONS_FETCH_START": {
            return {...state, loadingOpenPositions: true}
        }
        case "OPENPOSTIONS_FETCHED": {
            return {...state, positions: action.payload, loadingOpenPositions: false}
        }
        case "OPENPOSTIONS_ADD": {
            var new_position = {...state.positions}
            new_position[action.payload.key] = action.payload.position
            return {...state, positions: new_position}
        }
        case "NEW_OPENPOSTION_CHANGE": {
            return {...state, new_project: {...state.new_position, ...action.payload}}
        }
        case "NEW_OPENPOSTION_CHANGE_SKILLS": {
            var new_skills = [...state.new_position.skills_required]
            if (action.payload.checked) {
                new_skills.push(action.payload.key)
            } else {
                removeFromArray(new_skills, action.payload.key)
            }
            return {...state, new_project: {...state.new_project, skills_required: new_skills}}
        }
        default: {
            return state
        }
    }
}