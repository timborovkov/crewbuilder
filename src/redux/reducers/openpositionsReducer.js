import moment from 'moment'

const initial = {
    positions: {},
    new_position: {
        title: "",
        description: "",
        requirements: "",
        location: "", // eg. Helsinki
        type: "full-time", // Full-time, part-time, freelance, project
        required_experience: 0,
        skills_required: [],
        languages_required: [],
        hero_banner: "",
        release_date: moment().toString(),
        active: true
    },
    loadingOpenPositions: true,
    uploadingHeroBanner: false,
    uploadingHeroBannerStatus: 0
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
        case "OPENPOSITION_CHANGE": {
            var theOneToChange = {}
            theOneToChange[action.payload.positionId] = {...state.positions[action.payload.positionId], ...action.payload.content}
            return {...state, positions: {...state.positions, ...theOneToChange}}
        }
        case "SET_OPENPOSITION_TO_EDIT": {
            return {...state, new_position: {...state.new_position, ...state.positions[action.payload]}}
        }
        case "NEW_OPENPOSTION_CHANGE": {
            return {...state, new_position: {...state.new_position, ...action.payload}}
        }
        case "NEW_OPENPOSTION_CHANGE_SKILLS": {
            var new_skills = [...state.new_position.skills_required]
            if (action.payload.checked) {
                new_skills.push(action.payload.key)
            } else {
                removeFromArray(new_skills, action.payload.key)
            }
            return {...state, new_position: {...state.new_position, skills_required: new_skills}}
        }
        case "NEW_OPENPOSTION_CHANGE_LANGUAGES": {
            var new_languages = [...state.new_position.languages_required]
            if (action.payload.checked) {
                new_languages.push(action.payload.key)
            } else {
                removeFromArray(new_languages, action.payload.key)
            }
            return {...state, new_position: {...state.new_position, languages_required: new_languages}}
        }
        case "POSITION_UPLOADING_HERO_STATUS": {
            return {...state, uploadingHeroBanner: true}
        }
        case "POSITION_UPLOADING_HERO_START": {
            return {...state, uploadingHeroBannerStatus: action.payload}
        }
        case "POSITION_UPLOADING_HERO_DONE": {
            return {...state, uploadingHeroBannerStatus: 0, uploadingHeroBanner: false, new_position: {...state.new_position, hero_banner: action.payload}}
        }
        default: {
            return state
        }
    }
}