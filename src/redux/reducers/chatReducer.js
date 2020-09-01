const initial = {
    messages: {},
    companyId: '',
    applicantId: '',
}

export default (state=initial, action) => {
    switch (action.type) {
        case "CHAT_FETCH_START": {
            return {...state, companyId: action.payload.company, applicantId: action.payload.applicant}
        }
        case "CHAT_FETCHED": {
            return {...state, messages: action.payload}
        }
        default: {
            return state
        }
    }
}