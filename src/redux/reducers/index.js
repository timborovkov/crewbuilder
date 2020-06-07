import { combineReducers } from 'redux'

import user from './userReducer'
import company from './companyReducer'
import project from './projectReducer'
import openpositions from './openpositionsReducer'
import applicants from './applicantsReducer'

export default combineReducers({
    user,
    company,
    project,
    openpositions,
    applicants
})