// store.js
import {configureStore} from '@reduxjs/toolkit';
import auth from './reducers/authReducer'; // Adjust according to your actual reducers

const store = configureStore({
  reducer: {
    auth,
    // add other reducers here
  },
});

export default store;
