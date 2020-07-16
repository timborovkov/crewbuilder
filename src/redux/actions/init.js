import Firebase from 'firebase/app'

const fetchSkills = (dispatch) => {
    // Fetch available skills
    Firebase.firestore().collection("skills").get().then((querySnapshot) => {
        var skillsFound = {}
        querySnapshot.forEach(function(doc) {
            skillsFound[doc.id] = doc.data()
        });
        dispatch({ 'type': 'SKILLS_SET', 'payload': skillsFound})
    });
}

const fetchLanguages = (dispatch) => {
    // Fetch available languages
    Firebase.firestore().collection("languages").get().then((querySnapshot) => {
        var languagesFound = {}
        querySnapshot.forEach(function(doc) {
            languagesFound[doc.id] = doc.data()
        });
        dispatch({ 'type': 'LANGUAGES_SET', 'payload': languagesFound})
    });
}

const fetchUser = (dispatch, callback) => {
    // Fetch user data
    dispatch({ 'type': 'USER_FETCH_START'})
    Firebase.auth().onAuthStateChanged((auth)=>{
        if (auth) {
            var userRef = Firebase.firestore().collection("users").doc(auth.uid);
            userRef.get().then((doc) => {
                if (doc.exists) {
                    const payload = {...auth, ...doc.data()}
                    dispatch({ 'type': 'USER_FETCHED', 'payload': payload})
                    callback(payload)
                } else {
                    const userDataDB = {
                        company: "",
                        role: "",
                        phone: "",
                        country: "",
                        city: "",
                        state: "",
                        zip: "",
                        address: "",
                        email: auth.email,
                        name: auth.displayName,
                        photoURL: auth.photoURL,
                        displayName: auth.displayName
                    }
                    userRef.set(userDataDB)
                    .then(() => {
                        dispatch({ 'type': 'USER_FETCHED', 'payload': {...auth, ...userDataDB}})
                        dispatch({ 'type': 'COMPANY_FETCHED_EMPTY'})
                    })
                    .catch((error) => {
                        dispatch({ 'type': 'USER_FETCH_FAILED', 'payload': error})
                    });
                }
            }).catch((error) => {
                dispatch({ 'type': 'USER_FETCH_FAILED', 'payload': error})
            });
        } else {
            dispatch({ 'type': 'USER_FETCHED_EMPTY'})
        }
    }, (error)=>{
        dispatch({ 'type': 'USER_FETCH_FAILED', 'payload': error})
    })
}

const fetchCompany = (dispatch, user, callback) => {
    const companyID = user.company;
    if (companyID !== "") {
        // Fetch company data
        var companyRef = Firebase.firestore().collection("company").doc(companyID)
        companyRef.get().then((doc) => {
            if (doc.exists) {
                const payload = {...doc.data()}
                dispatch({ 'type': 'COMPANY_FETCHED', 'payload': payload})
                callback(payload)
            } else {
                dispatch({ 'type': 'COMPANY_FETCHED_EMPTY'})
            }
        }).catch((error) => {
            dispatch({ 'type': 'COMPANY_FETCH_FAILED', 'payload': error})
        });
    } else {
        dispatch({ 'type': 'COMPANY_FETCHED_EMPTY'})
    }
}

const fetchProjects = (dispatch, user, callback) => {
    // Fetch projects
    dispatch({type: 'PROJECTS_FETCH_START'})
    Firebase.firestore().collection("company").doc(user.company).collection("projects").get().then((querySnapshot) => {
        var projectsFound = {}
        querySnapshot.forEach(function(doc) {
            projectsFound[doc.id] = doc.data()
        });
        dispatch({type: 'PROJECTS_FETCHED', 'payload': projectsFound})
        callback(projectsFound)
    }).catch((error)=>{
        console.error(error)
    })
}

const fetchOpenPositions = (dispatch, user, callback) => {
    // Fetch open position
    dispatch({type: 'OPENPOSTIONS_FETCH_START'})
    Firebase.firestore().collection("company").doc(user.company).collection("openpositions").get().then((querySnapshot) => {
        var positionsFound = {}
        querySnapshot.forEach(function(doc) {
            positionsFound[doc.id] = doc.data()
        });
        dispatch({type: 'OPENPOSTIONS_FETCHED', 'payload': positionsFound})
        callback(positionsFound)
    }).catch((error)=>{
        console.error(error)
    })
}

const fetchEmailtemplates = (dispatch, user, callback) => {
    // Fetch email templates
    dispatch({type: 'EMAILTEMPLATES_FETCH_START'})
    Firebase.firestore().collection("company").doc(user.company).collection("emailtemplates").get().then((querySnapshot) => {
        var emailtemplatesFound = {}
        querySnapshot.forEach(function(doc) {
            emailtemplatesFound[doc.id] = doc.data()
        })
        dispatch({type: 'EMAILTEMPLATES_FETCHED', 'payload': emailtemplatesFound})
        callback(emailtemplatesFound)
    }).catch((error)=>{
        console.error(error)
    })
}

const fetchAppicants = (dispatch, user, callback) => {
    // Fetch applicants
    dispatch({type: 'APPLICANTS_FETCH_START'})
    Firebase.firestore().collection("applicants").where("company", "==", user.company).get().then((querySnapshot) => {
        var applicantsFound = {}
        querySnapshot.forEach((doc)=>{
            applicantsFound[doc.id] = doc.data()
        })
        dispatch({type: 'APPLICANTS_FETCHED', 'payload': applicantsFound})
        callback(applicantsFound)
    }).catch((error)=>{
        console.error(error)
    })
}

const fetchLandingpages = (dispatch, user, callback) => {
    // Fetch landingpage data
    dispatch({type: 'LANDINGPAGE_FETCH_START'})
    Firebase.firestore().collection("landingpages").where("company", "==", user.company).get().then((querySnapshot) => {
        var landingpagesFound = {}
        var theLandingpage = {}
        var theLandingpageId = ''
        querySnapshot.forEach((doc)=>{
            landingpagesFound[doc.id] = doc.data()
            theLandingpage = doc.data()
            theLandingpageId = doc.id
        })
        dispatch({type: 'LANDINGPAGE_FETCHED', 'payload': landingpagesFound})
        dispatch({type: 'CHANGE_LANDINGPAGE', payload: {...theLandingpage}})
        dispatch({type: 'CHANGE_LANDINGPAGE_ID', payload: theLandingpageId})
        callback(landingpagesFound)
    }).catch((error)=>{
        console.error(error)
    })
}

export function initSession() {
    return function(dispatch) {
        fetchSkills(dispatch)
        fetchLanguages(dispatch)
        fetchUser(dispatch, (user)=>{
            console.log("User loaded")
            fetchCompany(dispatch, user, (company)=>{
                console.log("Company loaded")
                fetchProjects(dispatch, user, (projects) => {
                    console.log("Projects loaded")
                })
                fetchOpenPositions(dispatch, user, (openpositions) => {
                    console.log("Open positions loaded")
                })
                fetchAppicants(dispatch, user, (applicants) => {
                    console.log("Applicants loaded")
                })
                fetchLandingpages(dispatch, user, (landingpages) => {
                    console.log("Landing pages loaded")
                })
                fetchEmailtemplates(dispatch, user, (emailtemplates) => {
                    console.log("Email templates loaded")
                })
            })
        })
    }
}