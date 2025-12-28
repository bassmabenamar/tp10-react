import { createStore, combineReducers, applyMiddleware } from "redux";
import {thunk} from "redux-thunk";
import { productReducer,cartReducer,authReducer } from "./Reducers";

import {loggerMiddleware} from "./loggerMiddleware"


const rootReducer = combineReducers({
  products: productReducer,
  cart: cartReducer,
  auth: authReducer,
});


const store = createStore(rootReducer, applyMiddleware(loggerMiddleware, thunk));

export default store;
