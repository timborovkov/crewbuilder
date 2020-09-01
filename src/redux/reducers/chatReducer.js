const initial = {
    messages: {},
    companyId: '',
    applicantId: '',
    loadingChat: true
}

export default (state=initial, action) => {
    switch (action.type) {
        case "CHAT_FETCH_START": {
            return {...state, companyId: action.payload.company, applicantId: action.payload.applicant, loadingChat: true}
        }
        case "CHAT_FETCHED": {
            return {...state, messages: action.payload, loadingChat: false}
        }
        case "ADD_NEW_MESSAGE": {
            var theNewMessages = {...state.messages}
            theNewMessages[action.payload.id] = action.payload.content
            return {...state, messages: theNewMessages}
        }
        default: {
            return state
        }
    }
}