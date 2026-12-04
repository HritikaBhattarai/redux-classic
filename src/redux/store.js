import { createStore } from "redux";
import reducer from "./reducer";

// creating a redux store using the createStore function and passing the reducer function as an argument
const store = createStore(reducer);

 export default store;

 