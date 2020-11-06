import moment from 'moment'

const initial = {
    applicants: {},
    reviews: {},
    portfolio: {},
    experience: {},
    education: {},
    new_review: {
        creator: '',
        note: '',
        rating: 0,
        timestamp: moment().toString()
    },
    new_applicant: {
        name: '',
        website: '',
        linkedin: '',
        github: '',
        email: '',
        phone: '',
        skills: [], // Skill IDs
        languages: [], // Language IDs
        experience_in_years: 0,
        available_hours_per_month: 0,
        about_me: '',
        cv_url: '',
        location: '',
        stage: 'inbox', // inbox / reviewing / interview / offered / approved
        position_applied_to: '',
        hourly_billing: 0,
        expected_salary: 0,
        company: '',
        date_created: moment().toString(),
        experience: [],
        education: [],
        portfolio: [],
        createdManually: false
    },
    new_portfolio: {
        title: "",
        url: "",
        description: "",
        thumbnail: false,
        date: moment().toString(),
    },
    new_experience: {
        company: "",
        current: false,
        date_end: moment().toString(),
        date_start: moment().toString(),
        description: "",
        location: "",
        position: ""        
    },
    new_education: {
        school: "",
        degree_and_field_of_studies: "",
        description: "",
        year_start: 2010,
        year_end: 2013,
    },
    uploadingCV: false,
    uploadingCVStatus: 0,
    loadingApplicants: true,
}

export default (state=initial, action) => {
    var newApplicants = {...state.applicants}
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
        case "SET_EDIT_APPLICANT": {
            var SET_EDIT_APPLICANTnewPortfolio = Object.values(state.portfolio)
            var SET_EDIT_APPLICANTnewExperience = Object.values(state.experience)
            var SET_EDIT_APPLICANTnewEducation = Object.values(state.education)
            return {...state, new_applicant: {...state.applicants[action.payload], portfolio: SET_EDIT_APPLICANTnewPortfolio, experience: SET_EDIT_APPLICANTnewExperience, education: SET_EDIT_APPLICANTnewEducation}}
        }
        case "SET_EDIT_APPLICANT_PORTAL": {
            return {...state, new_applicant: {...state.new_applicant, ...action.payload}}
        }
        case "ADD_NEW_APPLICANT": {
            return {...state, applicants: {...state.applicants, ...action.payload}}
        }
        case "NEW_APPLICANT_CHANGE": {
            return {...state, new_applicant: {...state.new_applicant, ...action.payload}}
        }
        case "ADD_EXPERIENCE_TO_NEW_APPLICANT": {
            return {...state, new_applicant: {...state.new_applicant, experience: [...state.new_applicant.experience, state.new_experience] }}
        }
        case "REMOVE_EXPERIENCE_FROM_NEW_APPLICANT": {
            var newExperience = [...state.new_applicant.experience]
            newExperience.splice(action.payload, 1)
            return {...state, new_applicant: {...state.new_applicant, experience: newExperience}}
        }
        case "ADD_EDUCATION_TO_NEW_APPLICANT": {
            return {...state, new_applicant: {...state.new_applicant, education: [...state.new_applicant.education, state.new_education] }}
        }
        case "REMOVE_EDUCATION_FROM_NEW_APPLICANT": {
            var newEducation = [...state.new_applicant.education]
            newEducation.splice(action.payload, 1)
            return {...state, new_applicant: {...state.new_applicant, education: newEducation}}
        }
        case "ADD_PORTFOLIO_TO_NEW_APPLICANT": {
            return {...state, new_applicant: {...state.new_applicant, portfolio: [...state.new_applicant.portfolio, state.new_portfolio] }}
        }
        case "REMOVE_PORTFOLIO_FROM_NEW_APPLICANT": {
            var newPortfolio = [...state.new_applicant.portfolio]
            newPortfolio.splice(action.payload, 1)
            return {...state, new_applicant: {...state.new_applicant, portfolio: newPortfolio}}
        }
        case "NEW_EXPERIENCE_CHANGE": {
            return {...state, new_experience: {...state.new_experience, ...action.payload}}
        }
        case "NEW_EDUCATION_CHANGE": {
            return {...state, new_education: {...state.new_education, ...action.payload}}
        }
        case "NEW_PORTFOLIO_CHANGE": {
            return {...state, new_portfolio: {...state.new_portfolio, ...action.payload}}
        }
        case "APPLICANT_CV_UPLOADING_START": {
            return {...state, uploadingCV: true}
        }
        case "APPLICANT_CV_UPLOADING_DONE": {
            return {...state, uploadingCV: false, new_applicant: {...state.new_applicant, cv_url: action.payload}}
        }
        case "APPLICANT_CV_UPLOADING": {
            return {...state, uploadingCV: true, uploadingCVStatus: action.payload}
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
        case "APPLICANT_EDUCATION_FETCHED": {
            return {...state, education: action.payload}
        }
        case "APPLICANT_STAGE_CHANGE": {
            newApplicants[action.payload.applicant]['stage'] = action.payload.stage
            return {...state, applicants: newApplicants}
        }
        case "APPLICANT_SAVE": {
            var applicantId = action.payload.applicantId
            var new_applicant = action.payload.new_applicant
            newApplicants[applicantId] = new_applicant
            return {...state, applicants: newApplicants}
        }
        default: {
            return state
        }
    }
}