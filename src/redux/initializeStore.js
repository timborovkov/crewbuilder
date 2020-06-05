import { initSession } from './actions/init'

export default (store) => {
    store.dispatch(initSession())
}