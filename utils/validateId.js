import checkInteger from "./checkInteger.js"
import sendError from "./sendError.js"

async function validateId(res, model, value, status, status2, message, notFound,  include) {
    if (!checkInteger(res, value, status, message)) {
        return null;
    }

    const existing = await model.findUnique({
        where: {id: value},
        include,
    });
    if (!existing) {
        sendError(res, status2, notFound);
        return null
    }
    return existing
}

export default validateId