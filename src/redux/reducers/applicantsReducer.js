const initial = {
    applicants: {},
    reviews: {},
    portfolio: {},
    experience: {},
    new_review: {
        creator: '',
        note: '',
        rating: 0,
        timestamp: new Date()
    },
    new_applicant: {
        name: '',
        website: '',
        linkedin: '',
        github: '',
        email: '',
        phone: '',
        skills: [], // Skill IDs
        experience_in_years: 0,
        available_hours_per_month: 0,
        about_me: '',
        cv_url: '',
        location: '',
        stage: 'inbox', //inbox / reviewing / send test / interview / offered / approved
        position_applied_to: '',
        reviews: [],
        notes: [],
        activity: [],
        hourly_billing: 0,
        expected_salary: 0,
        company: '',
        date_created: new Date()
    },
    loadingApplicants: true,
}

export default (state=initial, action) => {
    switch (action.type) {
        case "APPLICANTS_FETCH_START": {
            return {...state, loadingApplicants: true}
        }
        case "APPLICANTS_FETCHED": {
            return {...state, applicants: action.payload, loadingApplicants: false}
        }
        case "APPLICANTREVIEWES_FETCHED": {
            return {...state, reviews: action.payload}
        }
        case "NEW_APPLICANT_REVIEW_CHANGE": {
            return {...state, new_review: {...state.new_review, ...action.payload}}
        }
        case "ADD_APPLICANT_REVIEW": {
            return {...state, reviews: {...state.reviews, ...action.payload}}
        }
        case "REMOVE_APPLICANT_REVIEW": {
            var newReviews = {...state.reviews}
            delete newReviews[action.payload]
            return {...state, reviews: newReviews}
        }
        case "APPLICANT_PORTFOLIO_FETCHED": {
            return {...state, portfolio: action.payload}
        }
        case "APPLICANT_EXPERIENCE_FETCHED": {
            return {...state, experience: action.payload}
        }
        case "APPLICANT_STAGE_CHANGE": {
            var newApplicants = {...state.applicants}
            newApplicants[action.payload.applicant]['stage'] = action.payload.stage
            return {...state, applicants: newApplicants}
        }
        default: {
            return state
        }
    }
}