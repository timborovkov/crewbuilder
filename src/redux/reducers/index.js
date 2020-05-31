import { combineReducers } from 'redux'

import user from './userReducer'
import company from './companyReducer'

export default combineReducers({
    user,
    company
})