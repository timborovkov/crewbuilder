const initial = {
    landingpages: {},
    landingpage: {
        company: '',
        content: '',
        hero_title: '',
        hero_subtitle: '',
        hero_image: '',
        title_colour: '#000000'
    },
    landingpageId: '',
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
        case "CHANGE_LANDINGPAGE": {
            return {...state, landingpage: {...state.landingpage, ...action.payload}}
        }
        case "CHANGE_LANDINGPAGE_ID": {
            return {...state, landingpageId: action.payload}
        }
        case "LANDINGPAGE_SAVE": {
            return {...state}
        }
        default: {
            return state
        }
    }
}