const admin = require('firebase-admin')
const functions = require('firebase-functions')

admin.initializeApp(functions.config().firebase)

/*
var serviceAccount = require("serviceAccountKey.json");

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
  databaseURL: "https://crewbuilder-fi.firebaseio.com"
});
*/

/*
const subscriptions = require('./lib/subscriptions')

exports.updateStripeSubscription = functions
  .firestore
  .document('subscriptions/{subscriptionId}')
  .onWrite(subscriptions.updateStripeSubscription)

*/

const company = require('./lib/company')

exports.updateCompanyMembers = functions
  .firestore
  .document('company/{companyId}')
  .onUpdate(company.updateCompanyMembers)

const notifications = require('./lib/notifications')

exports.notifyNewApplicants = functions
  .firestore
  .document('applicants/{applicantId}')
  .onCreate(notifications.newApplicantCreated)