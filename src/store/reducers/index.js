// reducers/index.js
import {combineReducers} from 'redux';
import auth from './authReducer'; // Adjust according to your actual reducers

const rootReducer = combineReducers({
  auth,
  // add other reducers here
});

export default rootReducer;
