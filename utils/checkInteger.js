import sendError from "./sendError.js";

function checkInteger(res, value, status, message, min = -Infinity, max = Infinity) {
    if (!Number.isInteger(value)) {
        sendError(res, status, message)
        return false
    }
    if (value < min || value > max) {
        sendError(res, status, message)
        return false
    }
    return true
}

export default checkInteger;