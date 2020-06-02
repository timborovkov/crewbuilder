const initial = {
    company: {},
    loadingCompany: false,
    userHasCompany: false,
    error: null,
    uploadingLogo: false,
    uploadingLogoStatus: 0,
    emailToInviteToCompany: '',
    companySaved: true
}

export default (state=initial, action) => {
    switch (action.type) {
        case "COMPANY_CHANGE": {
            return {...state, company: {...state.company, ...action.payload}, companySaved: false}
        }
        case "COMPANY_SAVE": {
            return {...state, companySaved: true}
        }
        case "COMPANY_CREATE": {
            return {...state, companySaved: true, company: {...state.company, members: [action.payload.email]}, userHasCompany: true}
        }
        case "COMPANY_UPLOADING_LOGO_START": {
            return {...state, uploadingLogo: true}
        }
        case "COMPANY_UPLOADING_LOGO_STATUS": {
            return {...state, uploadingLogoStatus: action.payload}
        }
        case "COMPANY_UPLOADING_LOGO_DONE": {
            return {...state, uploadingLogoStatus: 0, uploadingLogo: false, company: {...state.company, logo: action.payload}}
        }
        case "COMPANY_CHANGE_EMAIL_TO_INVITE": {
            return {...state, emailToInviteToCompany: action.payload}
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
        case "COMPANY_LEAVE": {
            return {...state, userHasCompany: false, company: {}}
        }
        default: {
            return state
        }
    }
}