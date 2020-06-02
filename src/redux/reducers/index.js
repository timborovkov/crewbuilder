import { combineReducers } from 'redux'

import user from './userReducer'
import company from './companyReducer'
import project from './projectReducer'

export default combineReducers({
    user,
    company,
    project
})