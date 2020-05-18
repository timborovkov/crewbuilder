const admin = require('firebase-admin')

exports.updateCompanyMembers = (change, context) => {
    const companyId = context.params.companyId
    const membersBefore = change.before.data().members
    const membersAfter = change.after.data().members
    const addedMember = arr_diff(membersBefore, membersAfter)[0]

    admin.auth().getUserByEmail(addedMember).then((userRecord) => {
        const uid = userRecord.uid
        if(membersBefore.length > membersAfter.length) {
            // Remove member
            console.log(`Removing member ${addedMember} with UID ${uid} from ${companyId}`)
            updateUser(uid, {
                role: "",
                company: ""
            })
        } else {
            // Add member
            console.log(`Adding member ${addedMember} with UID ${uid} to ${companyId}`)
            updateUser(uid, {
                role: "member",
                company: companyId
            })
        }
        return true
    }).catch((error) => {
        console.log('Error fetching user data:', error)
    });

    return true
}

function updateUser (uid, userData) {
    var userRef = admin.firestore().collection("users").doc(uid)
    userRef.update(userData).then(() => {
        console.log("Document successfully updated!");
        return true;
    })
    .catch((error) => {
        // The document probably doesn't exist.
        console.error("Error updating document: ", error);
    });
}

function arr_diff (a1, a2) {

    var a = [], diff = []

    for (var i = 0; i < a1.length; i++) {
        a[a1[i]] = true
    }

    for (var p = 0; p < a2.length; p++) {
        if (a[a2[p]]) {
            delete a[a2[p]]
        } else {
            a[a2[p]] = true
        }
    }

    for (var k in a) {
        diff.push(k)
    }

    return diff
}
