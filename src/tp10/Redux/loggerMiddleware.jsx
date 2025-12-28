export const loggerMiddleware = (store) => (next) => (action) => {
  const state = store.getState();

  console.log("Action:", action);
  console.log("State before:", state);

  if (
    action.type !== "LOGIN" &&
    action.type !== "REGISTER" &&
    !state.auth.isAuthenticated
  ) {
    window.location.href = "/login";
  }

  const result = next(action);

  console.log("State after:", store.getState());

  return result;
};
