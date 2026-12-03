//creates action objects
import { ADD_TASK } from "./actionTypes";

//action creator function to create an action object for adding a task
export const addTask = (task) => { //the function takes a task as an argument and returns an action object with type and payload properties
    return {
        type: ADD_TASK,
        payload: task
    };
};