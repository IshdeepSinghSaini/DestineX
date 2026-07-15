function errorHandler(error, req, res, next) {
  const status = error.status || 500;
  console.error(error);

  res.status(status).render('error', {
    title: 'Something went wrong',
    status,
    message: status === 500 ? 'Internal server error' : error.message
  });
}

module.exports = errorHandler;
