import {AUTHCONSTANT} from '../../constants';
const initialState = {
  isAuthenticated: false,
  user: null,
  error: null,
  loading: false,
};

export default function authReducer(state = initialState, action) {
  switch (action.type) {
    case AUTHCONSTANT.LOGIN_SUCCESS:
      return {
        ...state,
        isAuthenticated: true,
        user: action.payload,
        error: null,
      };
    case AUTHCONSTANT.LOGIN_FAILURE:
      return {
        ...state,
        isAuthenticated: false,
        user: null,
        error: action.payload,
      };
    case AUTHCONSTANT.REGISTER_REQUEST:
      return {...state, loading: true};

    case AUTHCONSTANT.REGISTER_SUCCESS:
      return {
        ...state,
        loading: false,
        user: action.payload,
      };

    case AUTHCONSTANT.REGISTER_FAILURE:
      return {...state, loading: false, error: action.payload};
    default:
      return state;
  }
}
