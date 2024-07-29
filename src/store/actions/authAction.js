import axios from 'axios';
import {API, AUTHCONSTANT} from '../../constants';

export const login = (email, password) => async dispatch => {
  try {
    const response = await axios.post(`${API.ENDPOINT}/auth/login`, {
      email,
      password,
    });
    dispatch({
      type: AUTHCONSTANT.LOGIN_SUCCESS,
      payload: response.data,
    });
  } catch (error) {
    dispatch({
      type: AUTHCONSTANT.LOGIN_FAILURE,
      payload: error.response ? error.response.data : {message: error.message},
    });
  }
};

export const register = (name, email, password) => async dispatch => {
  dispatch({type: AUTHCONSTANT.REGISTER_REQUEST});

  try {
    const response = await axios.post(`${API.ENDPOINT}/auth/register`, {
      name,
      email,
      password,
    });

    dispatch({
      type: AUTHCONSTANT.REGISTER_SUCCESS,
      payload: response.data,
    });
  } catch (error) {
    dispatch({
      type: AUTHCONSTANT.REGISTER_FAILURE,
      payload: error.response ? error.response.data : error.message,
    });
  }
};
