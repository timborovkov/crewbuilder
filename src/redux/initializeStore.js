import { fetchUser } from './actions/userActions'
import { fetchCompany } from './actions/companyActions'

export default (store) => {
    store.dispatch(fetchUser())
    //store.dispatch(fetchCompany(store.user.user.company))
}