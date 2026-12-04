//handles actions and updates the state of the store

import { ADD_TASK, COMPLETE_TASK, DELETE_TASK } from "./actionTypes";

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

    // to check whether the action is Complete_Task or not
    if (action.type === COMPLETE_TASK) {
        //to return the new updated state with the completed task 
        return {
            //to return the new updated state with the completed task and the rest of the tasks unchanged
            ...state, tasks: state.tasks.map((task) =>
            // to check whether the task id matches the action payload i.e. the id of the task to be completed
            task.id === action.payload ? { ...task, completed: true }: task
        )
        };
    }

    // to check whether the action is Delete_Task or not
    if(action.type === DELETE_TASK) {
        return {
        ...state, tasks: state.tasks.filter((task) => task.id !== action.payload)
        };
        }
//to return the current state if no action is matched i.e. Add_Task is not matched
    return state;
};

export default reducer;