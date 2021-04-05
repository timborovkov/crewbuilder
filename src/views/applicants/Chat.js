import React, { useEffect, useState } from "react";

import { Grid, TextField, Paper, Button, IconButton } from "@material-ui/core";
import ArrowBack from "@material-ui/icons/ArrowBack";

import { connect } from "react-redux";
import { Link, withRouter } from "react-router-dom";
import {
  fetchChat,
  sendNewMessage,
  updateMessages,
} from "../../redux/actions/chatActions";

import moment from "moment";

const EditApplicant = (props) => {
  const {
    match: { params },
  } = props;
  const applicantId = params.applicantId;
  const {
    user,
    loadingUser,
    applicants,
    loadingApplicants,
    messages,
    loadingChat,
    dispatch,
  } = props;

  const [newmessage, setNewmessage] = useState("");

  useEffect(() => {
    if (!loadingUser && !loadingApplicants) {
      dispatch(fetchChat(applicantId, user.company));
      dispatch(updateMessages(applicantId, user.company));
      setInterval(() => {
        dispatch(updateMessages(applicantId, user.company));
      }, 10000);
    }
  }, [applicantId, loadingUser, loadingApplicants, dispatch, user]);

  if (loadingUser || loadingApplicants || loadingChat) {
    return <h1>Loading...</h1>;
  } else {
    var applicant = applicants[applicantId];
    return (
      <div>
        <Grid container>
          <Grid item xs={12}>
            <IconButton
              aria-label="back"
              to={"/applicants/" + applicantId}
              component={Link}
            >
              <ArrowBack fontSize="large" />
            </IconButton>
          </Grid>
        </Grid>
        <Grid
          container
          spacing={3}
          style={{
            maxWidth: 800,
            paddingBottom: 100,
            marginLeft: "auto",
            marginRight: "auto",
          }}
        >
          <Grid item xs={12}>
            <h1>Chat with {applicant.name}</h1>
          </Grid>
          <Grid item xs={12} style={{ maxHeight: 600, overflowY: "scroll" }}>
            {Object.keys(messages).map((key) => {
              return (
                <Paper key={key} style={{ padding: 10, marginBottom: 10 }}>
                  {messages[key].sentByCompany ? (
                    <p style={{ margin: 0, fontWeight: "bold" }}>{"Me:"}</p>
                  ) : (
                    <p style={{ margin: 0, fontWeight: "bold" }}>
                      {applicant.name + ":"}
                    </p>
                  )}
                  <p style={{ margin: 0 }}>{messages[key].message}</p>
                  <p style={{ margin: 0, fontSize: 11 }}>
                    <i>
                      {moment(messages[key].timestamp).format(
                        "DD.MM.YYYY HH.mm"
                      )}
                    </i>
                  </p>
                </Paper>
              );
            })}
          </Grid>
          <Grid item xs={12}>
            <TextField
              label="New message"
              fullWidth
              style={{ marginBottom: 10 }}
              value={newmessage}
              onChange={(e) => setNewmessage(e.target.value)}
            />
            <Button
              variant="contained"
              color="primary"
              onClick={() => {
                dispatch(sendNewMessage(newmessage, applicantId, user.company));
                setNewmessage("");
              }}
            >
              Send
            </Button>
          </Grid>
        </Grid>
      </div>
    );
  }
};

export default withRouter(
  connect((state) => {
    return {
      user: state.user.user,
      loadingUser: state.user.loadingUser,
      applicants: state.applicants.applicants,
      loadingApplicants: state.applicants.loadingApplicants,
      messages: state.chat.messages,
      loadingChat: state.chat.loadingChat,
    };
  })(EditApplicant)
);
