// a logger records information about incoming requests to the server
const logger = (req, res, next) => {
  console.log("Method: ", req.method);
  console.log("Path: ", req.path);
  console.log("Query Param: ", req.query);
  console.log(new Date().toISOString());

  next();
};

export default logger;
