const loggerMiddleware = (store) => (next) => (action) => {
  console.log("Action:", action.type);

  const result = next(action);

  console.log("Updated State:", store.getState());

  return result;
};

export default loggerMiddleware;