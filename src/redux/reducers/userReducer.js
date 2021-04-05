
const initial = {
    user: {},
    userSignedIn: false,
    loadingUser: true,
    saved: true,
    error: null
}

export default (state=initial, action) => {
    if (state === undefined ) return initial
    switch (action.type) {
        case "USER_CHANGE": {
            return {...state, user:{...state.user, ...action.payload}, saved: false}
        }
        case "USER_SAVE": {
            return {...state, saved: true}
        }
        case "USER_FETCH_START": {
            return {...state, loadingUser: true}
        }
        case "USER_FETCHED": {
            return {...state, user: action.payload, loadingUser: false, userSignedIn: true, error: null}
        }
        case "USER_FETCHED_EMPTY": {
            return {...state, loadingUser: false, userSignedIn: false, error: null}
        }
        case "USER_FETCH_FAILED": {
            return {...state, error: action.payload, loadingUser: false}
        }
        case "USER_LOGIN" : {
            return {...state, user: action.payload, error: null, userSignedIn: true}
        }
        case "USER_LOGOUT" : {
            return {...state, user: {}, error: null, userSignedIn: false}
        }
        case "USER_LOGIN_FAILED": {
            return {...state, error: action.payload}
        }
        case "COMPANY_CREATE": {
            return {...state, user: { ...state.user, company: action.payload.companyId, role: 'admin'}}
        }
        case "COMPANY_LEAVE": {
            return {...state, user: { ...state.user, role: '', company: ''}}
        }
        default: {
            return state
        }
    }
}