import React, { useState } from 'react';
import Firebase from 'firebase/app'
import FirebaseAuth from '../misc/FirebaseAuth'

import Grid from '@material-ui/core/Grid'

import ListProjects from './ListProjects'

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
                                    <Grid container spacing={3} style={{maxWidth: 800, paddingBottom: 100, marginLeft: 'auto', marginRight: 'auto'}}>
                                        <h1>You need to create or join company before viewing projects</h1>
                                    </Grid>
                                ) : (
                                    <ListProjects companyId={companyId} />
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