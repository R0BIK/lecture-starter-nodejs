const responseMiddleware = (req, res, next) => {
  if (res.err) {
    const statusCode = res.err.message.toLowerCase().includes("not found") ? 404 : 400;

    return res.status(statusCode).json({
      error: true,
      message: res.err.message,
    });
  }

  if (res.data !== undefined) {
    return res.status(200).json(res.data);
  }

  next();
};

export { responseMiddleware };
