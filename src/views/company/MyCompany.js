import React, { useState } from 'react';
import Firebase from 'firebase/app'
import FirebaseAuth from '../misc/FirebaseAuth'

import Grid from '@material-ui/core/Grid'

import AddCompany from './AddCompany'
import EditCompany from './EditCompany'

const MyCompany = () => {
    const [authData, setAuthData] = useState({});
    const [companyId, setCompanyId] = useState("");

    return <div>
        <FirebaseAuth>
            { ({isLoading, error, auth}) => {
                if (!isLoading && !error && auth) {
                    setAuthData(auth)
                    var userRef = Firebase.firestore().collection("users").doc(auth.uid);
                    userRef.get().then((doc) => {
                        if (doc.exists) {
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
                            }
                        }
                    }).catch((error) => {
                        console.log("Error getting document:", error);
                    });

                    return (
                        <Grid container spacing={3}>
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
                                    <EditCompany auth={authData} companyId={companyId} />
                                )
                            )}
                        </Grid>
                    )

                } else {
                    return <h1>Loading...</h1>
                }
            }}
        </FirebaseAuth>
    </div>
}

export default MyCompany