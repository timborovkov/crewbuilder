import { applyMiddleware, createStore } from 'redux'
import reducers from './reducers'
import thunk from 'redux-thunk'

/*
// Logger middleware
import { createLogger } from 'redux-logger'
*/

const middleware = applyMiddleware(thunk)

export default createStore(reducers, middleware)
