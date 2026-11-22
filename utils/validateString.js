import sendError from "./sendError.js";

function validateString(res, value, status, message, max = Infinity, isUrl = false) {
    //datatype, clean, length
    if(typeof value !== 'string' || value.trim() === "" || value.length > max) {
        sendError(res, status, message)
        return false
    }
    //verify url
    if (isUrl) {
        try {
            const address = new URL(value)
            if(address.protocol !== "http:" && address.protocol !== "https:") {
                sendError(res, status, message)
                return false
            }
        } catch (error) {
            sendError(res, status, message)
            return false
        }
    }
    //res.fina.
    return true
}

export default validateString;