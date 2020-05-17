import React, { useState } from 'react';
import Firebase from 'firebase/app'
import FirebaseAuth from '../misc/FirebaseAuth'

import Grid from '@material-ui/core/Grid'

import AddCompany from './AddCompany'
import EditCompany from './EditCompany'

const MyCompany = () => {
    const [authData, setAuthData] = useState({});
    const [userData, setUserData] = useState({});
    const [companyData, setCompanyData] = useState(0);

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
                                var companyRef = Firebase.firestore().collection("company").doc(doc.data().company);
                                companyRef.get().then((doc) => {
                                    if (doc.exists) {
                                        setCompanyData(doc.data())
                                    }
                                });
                            } else {
                                // User is not assigned to a company
                            }
                        }
                    }).catch((error) => {
                        console.log("Error getting document:", error);
                    });

                    return (
                        <Grid container spacing={3}>
                            {companyData === 0 ? (
                                <AddCompany auth={authData} />
                            ) : (
                                <EditCompany />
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