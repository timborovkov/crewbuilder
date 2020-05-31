
const initial = {
    user: {},
    userSignedIn: false,
    loadingUser: false,
    error: null
}

export default (state=initial, action) => {
    switch (action.type) {
        case "USER_CHANGE": {
            return {...state, user:{...state.user, ...action.payload}}
        }
        case "USER_FETCH_START": {
            return {...state, loadingUser: true}
        }
        case "USER_FETCHED": {
            return {...state, user: action.payload, loadingUser: false, userSignedIn: true}
        }
        case "USER_FETCH_FAILED": {
            return {...state, error: action.payload, loadingUser: false}
        }
        default: {
            return state
        }
    }
}