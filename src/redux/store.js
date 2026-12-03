import { createStore } from "redux";
import { ADD_TASK } from "./actionTypes";

//to define the initial state of the store 
 const initialState = {
    tasks: []
 };

//creating a reducer function to handle actions and update the state
const reducer = (state = initialState, action) => {

    // to check whether the action is Add_Task or not 
    if (action.type === ADD_TASK) {

    //to return the new updated state with the new task
    return {
        ...state,
        tasks: [...state.tasks, action.payload]
    };
    }
//to return the current state if no action is matched i.e. Add_Task is not matched
    return state;
};

// creating a redux store using the createStore function and passing the reducer function as an argument
const store = createStore(reducer);

 export default store;

 