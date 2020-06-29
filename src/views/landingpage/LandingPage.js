import React from 'react'
import { connect } from 'react-redux'

const LandingPage = (props) => {
    var {user, company, landingpages, hasCompany, loadingUser, loadingCompany, loadingLandingpage, dispatch} = props
    if (loadingUser || loadingCompany || loadingLandingpage) {
        return <h1>Loading...</h1>
    } else {
        return (
        <div>
        {
            hasCompany ? (
                <h1>Recruitment landing page</h1>
            ) : (
                <h1>You need to create or join a company before editing the recruitment landing page</h1>
            )
        }
        </div>
        )
    }
}

export default connect((state) => {
    return {
      user: state.user.user,
      company: state.company.company,
      landingpages: state.landingpage.landingpages,
      loadingUser: state.user.loadingUser,
      loadingCompany: state.company.loadingCompany,
      loadingLandingpage: state.landingpage.loadingLandingpage,
      hasCompany: state.company.userHasCompany,
    }
})(LandingPage)