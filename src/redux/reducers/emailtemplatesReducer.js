const initial = {
    emailtemplates: {},
    loadingEmailtemplates: true
}

export default (state=initial, action) => {
    switch (action.type) {
        case "EMAILTEMPLATES_FETCH_START": {
            return {...state, loadingEmailtemplates: true}
        }
        case "EMAILTEMPLATES_FETCHED": {
            return {...state, emailtemplates: action.payload, loadingEmailtemplates: false}
        }
        case "EMAILTEMPLATE_CHANGE": {
            var theOneToChange = {}
            theOneToChange[action.payload.emailtemplateId] = {...state.emailtemplates[action.payload.emailtemplateId], content: action.payload.content}
            return {...state, emailtemplates: {...state.emailtemplates, ...theOneToChange}}
        }
        default: {
            return state
        }
    }
}