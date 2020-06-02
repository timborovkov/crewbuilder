const initial = {
    company: {},
    loadingCompany: false,
    userHasCompany: false,
    error: null
}

export default (state=initial, action) => {
    switch (action.type) {
        case "COMPANY_CHANGE": {
            return {...state, ...action.payload}
        }
        case "COMPANY_SAVE": {
            return {...state}
        }
        case "COMPANY_FETCH_START": {
            return {...state, loadingCompany: true}
        }
        case "COMPANY_FETCHED": {
            return {...state, company: action.payload, loadingCompany: false, userHasCompany: true, error: null}
        }
        case "COMPANY_FETCHED_EMPTY": {
            return {...state, loadingCompany: false, userHasCompany: false, error: null}
        }
        case "COMPANY_FETCH_FAILED": {
            return {...state, error: action.payload, loadingCompany: false}
        }
        default: {
            return state
        }
    }
}