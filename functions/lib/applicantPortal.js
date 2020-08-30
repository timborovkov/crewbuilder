const admin = require('firebase-admin')

exports.updateApplicantPortal = (data, context) => {
    const password = data.password
    const applicantId = data.applicantId
    const new_applicant = data.new_applicant

    return admin.firestore().collection("applicants").doc(applicantId).get().then(async (applicantdoc) => {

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

        const promise = new Promise((resolve, reject) => {
            var theResult = {
                passwordCorrect: false,
                saved: false
            }
            if (password === applicantdoc.data().portal_password) {
                // Password is correct
                theResult.passwordCorrect = true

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
                admin.firestore().collection("applicants").doc(applicantId).update(applicantData).then(()=>{
                    // Edit applicant save does not save education, portfolio, experience
                    replaceFirestoreCollectionContent(admin.firestore().collection("applicants").doc(applicantId).collection("portfolio"), portfolio)
                    replaceFirestoreCollectionContent(admin.firestore().collection("applicants").doc(applicantId).collection("education"), education)
                    replaceFirestoreCollectionContent(admin.firestore().collection("applicants").doc(applicantId).collection("experience"), experience)
                    theResult.saved = true;
                    resolve(theResult)
                    return true
                }).catch((e)=>{
                    console.error(e)
                    resolve(theResult)
                })


            } else {
                // Password is incorrect
                resolve(theResult)
            }
        })
        const result = await promise
        return result
    }).catch((e)=>{
        console.error(e)
        return({
            passwordCorrect: false
        })
    })
}

exports.loginToApplicantPortal = (data, context) => {
    const password = data.password
    const applicantId = data.applicantId

    return admin.firestore().collection("applicants").doc(applicantId).get().then(async (applicantdoc) => {

        const promise = new Promise((resolve, reject) => {
            var theResult = {
                profile: {
                    applicant: applicantdoc.data(),
                    portfolio: {},
                    experience: {},
                    education: {},
                },
                passwordCorrect: false
            }

            if (password === applicantdoc.data().portal_password) {
                // Password is correct
                theResult.passwordCorrect = true

                // Fetch portfolio
                admin.firestore().collection("applicants").doc(applicantId).collection('portfolio').get().then((querySnapshot) => {
                    var portfolioFound = {}
                    querySnapshot.forEach((portfoliodoc)=>{
                        portfolioFound[portfoliodoc.id] = portfoliodoc.data()
                    })
                    theResult.profile.portfolio = portfolioFound
                    // Fetch experience
                    admin.firestore().collection("applicants").doc(applicantId).collection('experience').orderBy("date_start", "desc").get().then((querySnapshot) => {
                        var experienceFound = {}
                        querySnapshot.forEach((experiencedoc)=>{
                            experienceFound[experiencedoc.id] = experiencedoc.data()
                        })
                        theResult.profile.experience = experienceFound
                        // Fetch education
                        admin.firestore().collection("applicants").doc(applicantId).collection('education').get().then((querySnapshot) => {
                            var educationFound = {}
                            querySnapshot.forEach((educationdoc)=>{
                                educationFound[educationdoc.id] = educationdoc.data()
                            })
                            theResult.profile.education = educationFound
                            resolve(theResult)
                            return true
                        }).catch((e)=>{
                            console.error(e)
                            resolve(theResult)
                        })
                        return true
                    }).catch((e)=>{
                        console.error(e)
                        resolve(theResult)
                    })
                    return true
                }).catch((e)=>{
                    console.error(e)
                    resolve(theResult)
                })

            } else {
                // Password is incorrect
                resolve(theResult)
            }
        })
        const result = await promise
        return result
    }).catch((e)=>{
        console.error(e)
        return({
            passwordCorrect: false
        })
    })
}
