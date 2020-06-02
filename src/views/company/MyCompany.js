import React, { useState } from 'react';
import Firebase from 'firebase/app'
import FirebaseAuth from '../misc/FirebaseAuth'

import Grid from '@material-ui/core/Grid'

import AddCompany from './AddCompany'
import EditCompany from './EditCompany'

import { connect } from 'react-redux'

const MyCompany = () => {
    return <h1>Hello</h1>
}

export default connect((state) => {
  return {
    user: state.user.user,
    company: state.company.company,
  }
})(MyCompany)

/*

const MyCompany = () => {
    const [authData, setAuthData] = useState({});
    const [userData, setUserData] = useState({});
    const [companyId, setCompanyId] = useState("");

    return <div>
        <FirebaseAuth>
            { ({isLoading, error, auth}) => {
                if (!isLoading && !error && auth) {
                    setAuthData(auth)

                    var userRef = Firebase.firestore().collection("users").doc(auth.uid);
                    userRef.get().then((doc) => {
                        if (doc.exists) {
                            setUserData(doc.data())
                            if(doc.data().company !== "") {
                                // User is assigned to a company
                                var theCompanyId = doc.data().company
                                if(theCompanyId) {
                                    setCompanyId(theCompanyId)
                                } else {
                                    setCompanyId("none")
                                }
                            } else {
                                // User is not assigned to a company
                                setCompanyId("none")
                            }
                        }
                    }).catch((error) => {
                        console.log("Error getting document:", error);
                    });

                    return (
                        <div>
                            {companyId === "" ? ( 
                                <Grid container spacing={3} style={{maxWidth: 800, paddingBottom: 100, marginLeft: 'auto', marginRight: 'auto'}}>
                                    <Grid item xs={12}>
                                        <h1>Loading...</h1>
                                    </Grid>
                                </Grid>
                            ) : (
                                companyId === "none" ? (
                                    <AddCompany auth={authData} />
                                ) : (
                                    <EditCompany auth={authData} companyId={companyId} userData={userData} />
                                )
                            )}
                        </div>
                    )

                } else {
                    return  <Grid container spacing={3} style={{maxWidth: 800, paddingBottom: 100, marginLeft: 'auto', marginRight: 'auto'}}>
                                <Grid item xs={12}>
                                    <h1>Loading...</h1>
                                </Grid>
                            </Grid>
                }
            }}
        </FirebaseAuth>
    </div>
}

export default MyCompany

*/