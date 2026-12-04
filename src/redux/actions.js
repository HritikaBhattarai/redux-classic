//creates action objects
import { ADD_TASK,COMPLETE_TASK,DELETE_TASK } from "./actionTypes";

//action creator function to create an action object for adding a task
export const addTask = (taskText) => { //the function takes a task as an argument and returns an action object with type and payload properties
    return {
        type: ADD_TASK,
        payload: { 
            id: Date.now(), //generates a unique id for the task using the current timestamp
            text: taskText, //the text of the task is passed as an argument to the function and stored in the payload
            completed: false //the completed property is set to false by default when a new task is added
        }
    };
};

//action creator function to create an action object for completing a task
export const  completeTask = (taskId) => {
    return {
        type: COMPLETE_TASK,
        payload: taskId //the id of the task to be completed is passed as an argument to the function and stored in the payload
    };
};

//action creator function to create an action object for deleting a task
export const deleteTask = (taskId) => {
    return {
        type: DELETE_TASK, //the id of the task to be deleted is passed as an argument to the function and stored in the payload
        payload: taskId
    };
};