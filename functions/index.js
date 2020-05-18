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
const postLikes = require('./lib/postLikes')
const search = require('./lib/search')
const subscriptions = require('./lib/subscriptions')

exports.updatePostInSearchIndex = functions
  .firestore
  .document('posts/{postId}')
  .onWrite(search.updatePostInSearchIndex)

exports.updateStripeSubscription = functions
  .firestore
  .document('subscriptions/{subscriptionId}')
  .onWrite(subscriptions.updateStripeSubscription)

exports.updatePostLikeCount = functions
  .firestore
  .document('postLikes/{postLikeId}')
  .onWrite(postLikes.updatePostLikeCount)

*/

const company = require('./lib/company')

exports.updateCompanyMembers = functions
  .firestore
  .document('company/{companyId}')
  .onUpdate(company.updateCompanyMembers)