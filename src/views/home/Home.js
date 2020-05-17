import React from 'react'
import Firebase from 'firebase/app'

import {
  Page,
} from '../../styles/layout'

import Grid from '@material-ui/core/Grid';
import Button from '@material-ui/core/Button';

import logIn from '../../actions/logIn'
import FirebaseAuth from '../misc/FirebaseAuth'

const Home = () => (
  <Page>
      <FirebaseAuth>
        { ({isLoading, error, auth}) => {
          if (isLoading) {
            return <p>loading...</p>
          }
  
          if (error) {
            return <div>
              <h1>{error}</h1>
            </div>
          }
  
          if (!auth) {
            return <div>
              <h2>Log in or create new account</h2>
              <Button onClick={logIn} variant="contained" color="primary">Log in with Google</Button>
            </div>
          }
          
          var userRef = Firebase.firestore().collection("users").doc(auth.uid);
          userRef.get().then((doc) => {
              if (doc.exists) {
                  //console.log("Document data:", doc.data());
              } else {
                  console.log("No such document!");
                  userRef.set({
                      name: auth.displayName,
                      company: "",
                      role: "",
                      phone: "",
                      email: auth.email,
                      country: "",
                      city: "",
                      zip: "",
                      address: "",
                  })
                  .then(() => {
                      console.log("Document successfully written!");
                  })
                  .catch((error) => {
                      console.error("Error writing document: ", error);
                  });
              }
          }).catch((error) => {
              console.log("Error getting document:", error);
          });

          return <div>
            <Grid container spacing={3}>
              <Grid item xs={12}>
                  <h1>Welcome {auth.displayName}</h1>
              </Grid>
            </Grid>
          </div>
        }}
      </FirebaseAuth>
  </Page>
)

export default Home
