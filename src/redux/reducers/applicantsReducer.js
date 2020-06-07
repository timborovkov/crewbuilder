const initial = {
    applicants: {},
    new_applicant: {
        name: '',
        website: '',
        linkedin: '',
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
        default: {
            return state
        }
    }
}