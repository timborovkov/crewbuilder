import React, {useState, useEffect} from 'react'

import { DragDropContext } from 'react-beautiful-dnd';
import {changeApplicantStage} from '../../redux/actions/applicantsActions'

import DroppableColumns from './DroppableColumns'

// a little function to help us with reordering the result
const reorder = (arr, old_index, new_index) => {
    if (new_index >= arr.length) {
        var k = new_index - arr.length + 1;
        while (k--) {
            arr.push(undefined);
        }
    }
    arr.splice(new_index, 0, arr.splice(old_index, 1)[0]);
    return arr; // for testing
}

/**
 * Moves an item from one list to another list.
 */
const move = (source, destination, droppableSource, droppableDestination, dispatch) => {
    const sourceClone = Array.from(source)
    const destClone = Array.from(destination)
    const [removed] = sourceClone.splice(droppableSource.index, 1)

    destClone.splice(droppableDestination.index, 0, removed)

    const result = {}
    result[droppableSource.droppableId] = sourceClone
    result[droppableDestination.droppableId] = destClone

    dispatch(changeApplicantStage(removed.key, droppableDestination.droppableId))

    return result
}

const ApplicantBoard = (props) => {

    const applicants = props.applicants
    const dispatch = props.dispatch

    const [inbox, setInbox] = useState([]);
    const [reviewing, setReviewing] = useState([]);
    const [interview, setInterview] = useState([]);
    const [offered, setOffered] = useState([]);
    const [approved, setApproved] = useState([]);
    const [rejected, setRejected] = useState([]);

    useEffect(() => {
        var newInbox = []
        var newReviewing = []
        var newInterview = []
        var newOffered = []
        var newApproved = []
        var newRejected = []
        Object.keys(applicants).map((key) => {
            switch(applicants[key].stage) {
                case "inbox":
                    newInbox.push({...applicants[key], key: key})
                    break;
                case "reviewing":
                    newReviewing.push({...applicants[key], key: key})
                    break;
                case "interview":
                    newInterview.push({...applicants[key], key: key})
                    break;
                case "offered":
                    newOffered.push({...applicants[key], key: key})
                    break;
                case "approved":
                    newApproved.push({...applicants[key], key: key})
                    break;
                case "rejected":
                    newRejected.push({...applicants[key], key: key})
                    break;
                default:
                    // Skip
            }
            return true
        })
        setInbox(newInbox)
        setReviewing(newReviewing)
        setInterview(newInterview)
        setOffered(newOffered)
        setApproved(newApproved)
        setRejected(newRejected)
    }, [applicants])

    const onDragEnd = (result) => {
        const { source, destination } = result;
        // dropped outside the list
        if (!destination) {
            return;
        }
        if (source.droppableId === destination.droppableId) {
            // Reorder
            switch(source.droppableId) {
                case "inbox":
                    setInbox(reorder(
                        inbox,
                        source.index,
                        destination.index
                    ))
                    break;
                case "reviewing":
                    setReviewing(reorder(
                        reviewing,
                        source.index,
                        destination.index
                    ))
                    break;
                case "interview":
                    setInterview(reorder(
                        interview,
                        source.index,
                        destination.index
                    ))
                    break;
                case "offered":
                    setOffered(reorder(
                        offered,
                        source.index,
                        destination.index
                    ))
                    break;
                case "approved":
                    setApproved(reorder(
                        approved,
                        source.index,
                        destination.index
                    ))
                    break;
                case "rejected":
                    setRejected(reorder(
                        rejected,
                        source.index,
                        destination.index
                    ))
                    break;
                default:
                    // Skip
            }
        } else {
            // Move
            var moveFrom;
            var moveTo;
            switch(source.droppableId) {
                case "inbox":
                    moveFrom = inbox
                    break;
                case "reviewing":
                    moveFrom = reviewing
                    break;
                case "interview":
                    moveFrom = interview
                    break;
                case "offered":
                    moveFrom = offered
                    break;
                case "approved":
                    moveFrom = approved
                    break;
                case "rejected":
                    moveFrom = rejected
                    break;
                default:
                    // Skip
            }
            switch(destination.droppableId) {
                case "inbox":
                    moveTo = inbox
                    break;
                case "reviewing":
                    moveTo = reviewing
                    break;
                case "interview":
                    moveTo = interview
                    break;
                case "offered":
                    moveTo = offered
                    break;
                case "approved":
                    moveTo = approved
                    break;
                case "rejected":
                    moveTo = rejected
                    break;
                default:
                    // Skip
            }
            const result = move(
                moveFrom,
                moveTo,
                source,
                destination,
                dispatch
            )
            
            if (source.droppableId === 'inbox' || destination.droppableId === 'inbox') {
                setInbox(result.inbox)
            }
            if (source.droppableId === 'reviewing' || destination.droppableId === 'reviewing') {
                setReviewing(result.reviewing)
            }
            if (source.droppableId === 'interview' || destination.droppableId === 'interview') {
                setInterview(result.interview)
            }
            if (source.droppableId === 'offered' || destination.droppableId === 'offered') {
                setOffered(result.offered)
            }
            if (source.droppableId === 'approved' || destination.droppableId === 'approved') {
                setApproved(result.approved)
            }
            if (source.droppableId === 'rejected' || destination.droppableId === 'rejected') {
                setRejected(result.rejected)
            }
        }
    }
    return (
    <DragDropContext onDragEnd={onDragEnd}>
    <div  style={{overflowX:'scroll', width:'100%', height: 600, whiteSpace: 'nowrap', maxWidth: 1100}}>
        <DroppableColumns title={"Inbox"} items={inbox} droppableId={"inbox"} />
        <DroppableColumns title={"Reviewing"} items={reviewing} droppableId={"reviewing"} />
        <DroppableColumns title={"Interview"} items={interview} droppableId={"interview"} />
        <DroppableColumns title={"Offered"} items={offered} droppableId={"offered"} />
        <DroppableColumns title={"Approved"} items={approved} droppableId={"approved"} />
        <DroppableColumns title={"Rejected"} items={rejected} droppableId={"rejected"} />
    </div>
    </DragDropContext>
    )
}

export default ApplicantBoard