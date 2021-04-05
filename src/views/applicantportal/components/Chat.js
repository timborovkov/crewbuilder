import React, { useEffect, useState } from "react";
import Firebase from "firebase/app";
import {
  Grid,
  TextField,
  Paper,
  Button,
  CircularProgress,
} from "@material-ui/core";

import moment from "moment";

const Chat = (props) => {
  const { password, applicantId, companyId, company } = props;

  const [newmessage, setNewmessage] = useState("");
  const [messages, setMessages] = useState({});
  const [loadingMessages, setLoadingMessages] = useState(true);

  const updateMessages = () => {
    var fetchMessagesChat = Firebase.functions().httpsCallable(
      "fetchMessagesChat"
    );
    fetchMessagesChat({
      applicantId: applicantId,
      company: companyId,
      portalPassword: password,
    }).then(function (result) {
      var data = result.data;
      if (data.passwordCorrect) {
        setMessages(data.messages);
      }
      setLoadingMessages(false);
    });
  };
  const sendMessage = () => {
    var sendMessageChat = Firebase.functions().httpsCallable("sendMessageChat");
    var theMessageText = newmessage;
    setNewmessage("");
    sendMessageChat({
      applicantId: applicantId,
      company: companyId,
      portalPassword: password,
      newMessageContent: {
        message: theMessageText,
        sentByCompany: false,
        timestamp: moment().toString(),
      },
    }).then(function (result) {
      var data = result.data;
      if (data.passwordCorrect) {
        // Done
      }
    });
  };

  useEffect(() => {
    // Fetch messages
    updateMessages();
    setInterval(() => {
      // Fetch messages
      updateMessages();
    }, 10000);
  });

  if (loadingMessages) {
    return (
      <div style={{ textAlign: "center", padding: "100px 20px" }}>
        <CircularProgress />
      </div>
    );
  } else {
    return (
      <div>
        <Grid
          container
          spacing={3}
          style={{ maxWidth: 800, paddingBottom: 100 }}
        >
          <Grid item xs={12} style={{ maxHeight: 600, overflowY: "scroll" }}>
            {Object.keys(messages).map((key) => {
              return (
                <Paper key={key} style={{ padding: 10, marginBottom: 10 }}>
                  {messages[key].sentByCompany ? (
                    <p style={{ margin: 0, fontWeight: "bold" }}>
                      {company.name + ":"}
                    </p>
                  ) : (
                    <p style={{ margin: 0, fontWeight: "bold" }}>{"Me:"}</p>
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
                sendMessage();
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

export default Chat;
