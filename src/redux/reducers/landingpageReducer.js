const initial = {
    landingpages: {},
    loadingLandingpage: true
}

export default (state=initial, action) => {
    switch (action.type) {
        case "LANDINGPAGE_FETCH_START": {
            return {...state, loadingLandingpage: true}
        }
        case "LANDINGPAGE_FETCHED": {
            return {...state, landingpages: action.payload, loadingLandingpage: false}
        }
        default: {
            return state
        }
    }
}