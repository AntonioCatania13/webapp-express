import sendError from "./sendError.js";

function checkInteger(res, value, status, message) {
    if (!Number.isInteger(value)) {
        sendError(res, status, message)
        return false
    }
    return true
}

export default checkInteger;