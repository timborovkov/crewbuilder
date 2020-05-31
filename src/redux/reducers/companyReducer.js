const initial = {
    name: "",
    logo: ""
}

export default (state=initial, action) => {
    switch (action.type) {
        case "COMPANY_CHANGE": {
            return {...state, ...action.payload}
        }
        default: {
            return state
        }
    }
}