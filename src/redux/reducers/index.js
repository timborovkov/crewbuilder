import { combineReducers } from 'redux'

import user from './userReducer'
import company from './companyReducer'
import project from './projectReducer'
import openpositions from './openpositionsReducer'
import applicants from './applicantsReducer'
import landingpage from './landingpageReducer'
import emailtemplates from './emailtemplatesReducer'
import chat from './chatReducer'

export default combineReducers({
    user,
    company,
    project,
    openpositions,
    applicants,
    landingpage,
    emailtemplates,
    chat
})