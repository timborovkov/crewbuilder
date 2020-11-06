import Firebase from 'firebase/app'
import moment from 'moment'

function generatePassword(length) {
    var result           = '';
    var characters       = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    var charactersLength = characters.length;
    for ( var i = 0; i < length; i++ ) {
       result += characters.charAt(Math.floor(Math.random() * charactersLength));
    }
    return result;
} 

export function fetchApplicantReviews(applicant) {
    return function(dispatch) {
        Firebase.firestore().collection("applicants").doc(applicant).collection('reviews').get().then((querySnapshot) => {
            var reviewsFound = {}
            querySnapshot.forEach((reviewdoc)=>{
                reviewsFound[reviewdoc.id] = reviewdoc.data()
            })
            dispatch({type: 'APPLICANTREVIEWES_FETCHED', 'payload': reviewsFound})
        })
    }
}

export function createNewReview(new_review, applicant, user) {
    return function(dispatch) {
        const newReview = {
            ...new_review,
            creator: user.name,
            timestamp: moment().toString()
        }
        Firebase.firestore().collection('applicants').doc(applicant).collection('reviews').add(newReview).then( (doc) => {
            var thePayload = {}
            thePayload[doc.id] = newReview
            dispatch({type: 'ADD_APPLICANT_REVIEW', payload: thePayload})
        }).catch( error => {
            alert(`Whoops, couldn't create the project: ${error.message}`)
        })
    }
}

export function removeReview(applicant, key) {
    return function(dispatch) {
        Firebase.firestore().collection("applicants").doc(applicant).collection('reviews').doc(key).delete().then(function() {
            dispatch({type: 'REMOVE_APPLICANT_REVIEW', payload: key})
        }).catch(function(error) {
            console.error("Error removing document: ", error);
        });
    }
}

export function fetchApplicantPortfolio(applicant) {
    return function(dispatch) {
        Firebase.firestore().collection("applicants").doc(applicant).collection('portfolio').get().then((querySnapshot) => {
            var portfolioFound = {}
            querySnapshot.forEach((portfoliodoc)=>{
                portfolioFound[portfoliodoc.id] = portfoliodoc.data()
            })
            dispatch({type: 'APPLICANT_PORTFOLIO_FETCHED', payload: portfolioFound})
        })
    }
}

export function fetchApplicantExperience(applicant) {
    return function(dispatch) {
        Firebase.firestore().collection("applicants").doc(applicant).collection('experience').orderBy("date_start", "desc").get().then((querySnapshot) => {
            var experienceFound = {}
            querySnapshot.forEach((experiencedoc)=>{
                experienceFound[experiencedoc.id] = experiencedoc.data()
            })
            dispatch({type: 'APPLICANT_EXPERIENCE_FETCHED', payload: experienceFound})
        })
    }
}

export function fetchApplicantEducation(applicant) {
    return function(dispatch) {
        Firebase.firestore().collection("applicants").doc(applicant).collection('education').get().then((querySnapshot) => {
            var educationFound = {}
            querySnapshot.forEach((educationdoc)=>{
                educationFound[educationdoc.id] = educationdoc.data()
            })
            dispatch({type: 'APPLICANT_EDUCATION_FETCHED', payload: educationFound})
        })
    }
}

export function changeApplicantStage(applicant, stage) {
    return function(dispatch) {
        Firebase.firestore().collection("applicants").doc(applicant).update({
            stage: stage
        }).then(()=>{
           dispatch({type: 'APPLICANT_STAGE_CHANGE', payload: {
            applicant: applicant,
            stage: stage
           }}) 
        })
    }
}

export function fetchApplicantPortalProfileEdit(applicant, portfolio, experience, education) {
    return function(dispatch) {
        dispatch({type: 'APPLICANT_PORTFOLIO_FETCHED', payload: portfolio})
        dispatch({type: 'APPLICANT_EXPERIENCE_FETCHED', payload: experience})
        dispatch({type: 'APPLICANT_EDUCATION_FETCHED', payload: education})
        dispatch({type: 'SET_EDIT_APPLICANT_PORTAL', payload: {
            ...applicant,
            portfolio: Object.values(portfolio),
            experience: Object.values(experience),
            education: Object.values(education),
        }})
    }
}

export function fetchApplicantToEdit(applicant) {
    return function(dispatch) {
        Firebase.firestore().collection("applicants").doc(applicant).collection('portfolio').get().then((querySnapshot) => {
            var portfolioFound = {}
            var portfolioArray = []
            querySnapshot.forEach((portfoliodoc)=>{
                portfolioFound[portfoliodoc.id] = portfoliodoc.data()
                portfolioArray.push(portfoliodoc.data())
            })
            dispatch({type: 'APPLICANT_PORTFOLIO_FETCHED', payload: portfolioFound})
            Firebase.firestore().collection("applicants").doc(applicant).collection('experience').orderBy("date_start", "desc").get().then((querySnapshot) => {
                var experienceFound = {}
                var experienceArray = []
                querySnapshot.forEach((experiencedoc)=>{
                    experienceFound[experiencedoc.id] = experiencedoc.data()
                    experienceArray.push(experiencedoc.data())
                })
                dispatch({type: 'APPLICANT_EXPERIENCE_FETCHED', payload: experienceFound})
                Firebase.firestore().collection("applicants").doc(applicant).collection('education').get().then((querySnapshot) => {
                    var educationFound = {}
                    var educationArray = []
                    querySnapshot.forEach((educationdoc)=>{
                        educationFound[educationdoc.id] = educationdoc.data()
                        educationArray.push(educationdoc.data())
                    })
                    dispatch({type: 'APPLICANT_EDUCATION_FETCHED', payload: educationFound})
                    dispatch({type: 'SET_EDIT_APPLICANT', payload: applicant})
                })
            })
        })
    }
}

export function createNewApplicant(new_applicant, user) {
    return function(dispatch) {
        var applicantData = {
            name: new_applicant.name,
            website: new_applicant.website,
            linkedin: new_applicant.linkedin,
            github: new_applicant.github,
            email: new_applicant.email,
            phone: new_applicant.phone,
            skills: new_applicant.skills,
            languages: new_applicant.languages,
            experience_in_years: new_applicant.experience_in_years,
            available_hours_per_month: new_applicant.available_hours_per_month,
            about_me: new_applicant.about_me,
            cv_url: new_applicant.cv_url,
            location: new_applicant.location,
            stage: 'inbox',
            position_applied_to: new_applicant.position_applied_to,
            hourly_billing: new_applicant.hourly_billing,
            expected_salary: new_applicant.expected_salary,
            createdManually: new_applicant.createdManually,
            company: user.company,
            date_created: new Date(),
            portal_password: generatePassword(8)
        }
        Firebase.firestore().collection('applicants').add(applicantData).then( (doc) => {
            Object.keys(new_applicant.experience).map((key) => {
                Firebase.firestore().collection('applicants').doc(doc.id).collection('experience').add(new_applicant.experience[key])
                return true
            })
            Object.keys(new_applicant.education).map((key) => {
                Firebase.firestore().collection('applicants').doc(doc.id).collection('education').add(new_applicant.education[key])
                return true
            })
            Object.keys(new_applicant.portfolio).map((key) => {
                Firebase.firestore().collection('applicants').doc(doc.id).collection('portfolio').add(new_applicant.portfolio[key])
                return true
            })
            var applicantToAdd = {}
            applicantToAdd[doc.id] = applicantData
            dispatch({type: 'ADD_NEW_APPLICANT', payload: applicantToAdd})
        }).catch( error => {
            alert(`Whoops, couldn't send the application: ${error.message}`)
        })
    }
}

const replaceFirestoreCollectionContent = (pathToCollection, newData) => {
    // Empty the collection
    pathToCollection.get().then(function(querySnapshot) {
        querySnapshot.forEach(function(doc) {
            pathToCollection.doc(doc.id).delete()
        })
        // Fill the collection with new data
        newData.forEach(dataElement => {
            pathToCollection.add(dataElement)
        })
        return true
    }).catch(function(error) {
        console.log("Error getting documents: ", error);
    })
}
export function editApplicant(new_applicant, applicantId) {
    return function(dispatch) {
        var applicantData = {
            name: new_applicant.name,
            website: new_applicant.website,
            linkedin: new_applicant.linkedin,
            github: new_applicant.github,
            email: new_applicant.email,
            phone: new_applicant.phone,
            skills: new_applicant.skills,
            languages: new_applicant.languages,
            experience_in_years: new_applicant.experience_in_years,
            available_hours_per_month: new_applicant.available_hours_per_month,
            about_me: new_applicant.about_me,
            cv_url: new_applicant.cv_url,
            location: new_applicant.location,
            position_applied_to: new_applicant.position_applied_to,
            hourly_billing: new_applicant.hourly_billing,
            expected_salary: new_applicant.expected_salary,
        }
        const portfolio = new_applicant.portfolio
        const education = new_applicant.education
        const experience = new_applicant.experience
        Firebase.firestore().collection("applicants").doc(applicantId).update(applicantData).then(()=>{
            // Edit applicant save does not save education, portfolio, experience
            replaceFirestoreCollectionContent(Firebase.firestore().collection("applicants").doc(applicantId).collection("portfolio"), portfolio)
            replaceFirestoreCollectionContent(Firebase.firestore().collection("applicants").doc(applicantId).collection("education"), education)
            replaceFirestoreCollectionContent(Firebase.firestore().collection("applicants").doc(applicantId).collection("experience"), experience)
            dispatch({type: 'APPLICANT_SAVE', payload: {
                new_applicant: new_applicant,
                applicantId: applicantId
            }})
            alert("Saved")
        })
    }
}