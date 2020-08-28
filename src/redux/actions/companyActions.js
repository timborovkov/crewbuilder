import Firebase from 'firebase/app'

const removeItemAll = (arr, value) => {
    var i = 0;
    while (i < arr.length) {
        if(arr[i] === value) {
            arr.splice(i, 1);
        } else {
            ++i;
        }
    }
    return arr;
}

export function changeCompany(change) {
    console.log("change", change)
    return { 'type': 'COMPANY_CHANGE', 'payload': change }
}

export function saveCompany(user, payload) {
    return function(dispatch) {
        Firebase.firestore().collection("company").doc(user.company).update({
            address: payload.address,
            business_id: payload.business_id,
            city: payload.city,
            country: payload.country,
            description: payload.description,
            industry: payload.industry,
            logo: payload.logo,
            members: payload.members,
            name: payload.name,
            state: payload.state,
            zip: payload.zip,
            website: payload.website,
            contact_email: payload.contact_email
        }).then(()=>{
            dispatch({ 'type': 'COMPANY_SAVE' })
        });
    }
}

export function createCompany (user, company) {
    return function(dispatch) {
        company['members'] = [user.email]
        Firebase.firestore().collection('company').add(company).then( (e) => {
            const companyId = e.id
            Firebase.firestore().collection("users").doc(user.uid).update({
                company: companyId,
                role: "admin"
            })
            Firebase.firestore().collection('company').doc(companyId).collection('landingpages').add({
                company: companyId,
                content: '',
                hero_title: '',
                hero_subtitle: '',
                hero_image: '',
                title_colour: '#000000'
            })

            Firebase.firestore().collection('company').doc(companyId).collection('emailtemplates').doc('thank_you_for_your_application').set({
                content: '',
                subject: ''
            })
            Firebase.firestore().collection('company').doc(companyId).collection('emailtemplates').doc('interview_invitation').set({
                content: '',
                subject: ''
            })
            Firebase.firestore().collection('company').doc(companyId).collection('emailtemplates').doc('rejection_letter').set({
                content: '',
                subject: ''
            })
            Firebase.firestore().collection('company').doc(companyId).collection('emailtemplates').doc('acceptance_letter').set({
                content: '',
                subject: ''
            })
            Firebase.firestore().collection('company').doc(companyId).collection('emailtemplates').doc('offer_letter').set({
                content: '',
                subject: ''
            })
            Firebase.firestore().collection('company').doc(companyId).collection('emailtemplates').doc('video_call_calendar_invite').set({
                content: '',
                subject: ''
            })

            dispatch({
                type: 'COMPANY_CREATE',
                payload: {
                    email: user.email,
                    companyId: companyId
                }
            })
            dispatch({ 'type': 'COMPANY_SAVE' })
        })
    }
}

export function inviteToCompany (user, company, email) {
    return function(dispatch) {
        const existingMembers = company.members
        var alreadyMember = false
        for (let i = 0; i < existingMembers.length; i++) {
            const member = existingMembers[i]
            if(member === email) alreadyMember=true
        }
        if (!alreadyMember) {
            const companyRef = Firebase.firestore().collection("company").doc(user.company);
            const newMembers = [
                ...company.members,
                email
            ]
            companyRef.update({
                members: newMembers
            })
            dispatch({ 'type': 'COMPANY_CHANGE', 'payload': { 'members': newMembers}})
        }
    }
}

export function removeFromCompany (user, company, email) {
    return function(dispatch) {
        const existingMembers = company.members
        const newMembers = removeItemAll(existingMembers, email)
        var companyRef = Firebase.firestore().collection("company").doc(user.company);
        companyRef.update({
            members: newMembers
        })
        dispatch({ 'type': 'COMPANY_CHANGE', 'payload': {  'members': newMembers }})
    }
}

export function leaveCompany (user, company) {
    return function(dispatch) {
        const newMembers = removeItemAll(company.members, user.email)
        var companyRef = Firebase.firestore().collection("company").doc(user.company);
        companyRef.update({
            members: newMembers
        })
        var userRef = Firebase.firestore().collection("users").doc(user.uid);
        userRef.update({
            role: "",
            company: "",
        })
        dispatch({ type: 'COMPANY_LEAVE'})
    }
}