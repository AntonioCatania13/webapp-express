function notFound(req, res, next) {
    res.status(404).json({
        error:'endpoint not found'
    });
};

export default notFound;