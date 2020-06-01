import { fetchUser } from './actions/userActions'

export default (store) => {
    store.dispatch(fetchUser());
}