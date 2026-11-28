let queue = Promise.resolve();

module.exports = function serializeWrites(req, res, next) {
    if (!['POST', 'PUT', 'PATCH', 'DELETE'].includes(req.method)) {
        return next();
    }

    const previous = queue;

    let release;
    queue = new Promise(resolve => {
        release = resolve;
    });

    previous.then(() => {
        if (res.destroyed) {
            release();
            return;
        }

        res.once('finish', release);
        res.once('close', release);
        next();
    });
};
