import React from 'react';

import AddCompany from './AddCompany'
import EditCompany from './EditCompany'

import { connect } from 'react-redux'

const MyCompany = (props) => {
    var {user, company, hasCompany, uploadingLogo, uploadingLogoStatus, emailToInviteToCompany, loadingUser, loadingCompany, dispatch} = props
    if (loadingUser || loadingCompany) {
        return <h1>Loading...</h1>
    } else {
        return (
            <div>
                {
                    !hasCompany ? (
                        <AddCompany
                        user={user} 
                        company={company}
                        dispatch={dispatch}
                        />
                    ) : (
                        <EditCompany
                        user={user} 
                        company={company}
                        dispatch={dispatch}
                        uploadingLogo={uploadingLogo}
                        uploadingLogoStatus={uploadingLogoStatus}
                        emailToInviteToCompany={emailToInviteToCompany}
                        />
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
    loadingUser: state.user.loadingUser,
    loadingCompany: state.company.loadingCompany,
    hasCompany: state.company.userHasCompany,
    uploadingLogo: state.company.uploadingLogo,
    uploadingLogoStatus: state.company.uploadingLogoStatus,
    emailToInviteToCompany: state.company.emailToInviteToCompany
  }
})(MyCompany)