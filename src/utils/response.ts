export const successResponse = (res, message, data) => {
  res.status(200).json({
    status: 'success',
    message,
    data
  });
};

export const errorResponse = (res, message, errorCode = 500) => {
  res.status(errorCode).json({
    status: 'error',
    message
  });
};