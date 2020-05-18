import React, { useState } from 'react';
import Firebase from 'firebase/app'
import FirebaseAuth from '../misc/FirebaseAuth'

import Grid from '@material-ui/core/Grid'

import AddCompany from './AddCompany'
import EditCompany from './EditCompany'

const MyCompany = () => {
    const [authData, setAuthData] = useState({});
    const [userData, setUserData] = useState({});
    const [companyData, setCompanyData] = useState({});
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
                                var theCompanyId = doc.data().company;
                                if(theCompanyId) {
                                    var companyRef = Firebase.firestore().collection("company").doc(theCompanyId);
                                    companyRef.get().then((doc) => {
                                        if (doc.exists) {
                                            setCompanyData(doc.data())
                                            setCompanyId(theCompanyId)
                                        } else {
                                            setCompanyId("none")
                                        }
                                    });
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
                                    <h1>Loading...</h1>
                            ) : (
                                companyId === "none" ? (
                                    <AddCompany auth={authData} />
                                ) : (
                                    <EditCompany auth={authData} company={companyData} companyId={companyId} />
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