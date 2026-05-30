import { FIGHTER } from "../models/fighter.js";

const LIMITS = {
    POWER: { MIN: 1, MAX: 100 },
    DEFENSE: { MIN: 1, MAX: 10 },
    HEALTH: { MIN: 80, MAX: 120 },
};

function checkIdNotProvided(body) {
    if (body.id !== undefined) {
        return "Id should not be provided in the body";
    }
    return "";
}

function checkExtraFields(body) {
    const allowedKeys = Object.keys(FIGHTER);
    const bodyKeys = Object.keys(body);
    const hasExtraFields = bodyKeys.some((key) => !allowedKeys.includes(key));

    if (hasExtraFields) {
        return "Request body contains extra forbidden fields";
    }
    return "";
}

function checkRequiredFieldsForCreate(body) {
    const allowedKeys = Object.keys(FIGHTER);
    const requiredKeys = allowedKeys.filter((key) => key !== "id" && key !== "health");

    const missingFields = requiredKeys.filter(
        (key) => body[key] === undefined || body[key] === ""
    );

    if (missingFields.length > 0) {
        return `Missing required fields: ${missingFields.join(", ")}`;
    }
    return "";
}

function checkAtLeastOneField(body) {
    const allowedKeys = Object.keys(FIGHTER).filter((key) => key !== "id");
    const bodyKeys = Object.keys(body);
    const hasAtLeastOne = bodyKeys.some((key) => allowedKeys.includes(key));

    if (!hasAtLeastOne) {
        return "At least one field from FIGHTER model must be provided for update";
    }
    return "";
}

function checkFormats(body) {
    const formatErrors = [];

    if (body.power !== undefined) {
        const power = Number(body.power);
        if (
            isNaN(body.power) ||
            typeof body.power === "boolean" ||
            power < LIMITS.POWER.MIN ||
            power > LIMITS.POWER.MAX
        ) {
            formatErrors.push(`Power must be a number between ${LIMITS.POWER.MIN} and ${LIMITS.POWER.MAX}`);
        }
    }

    if (body.defense !== undefined) {
        const defense = Number(body.defense);
        if (
            isNaN(body.defense) ||
            typeof body.defense === "boolean" ||
            defense < LIMITS.DEFENSE.MIN ||
            defense > LIMITS.DEFENSE.MAX
        ) {
            formatErrors.push(`Defense must be a number between ${LIMITS.DEFENSE.MIN} and ${LIMITS.DEFENSE.MAX}`);
        }
    }

    if (body.health !== undefined) {
        const health = Number(body.health);
        if (
            isNaN(body.health) ||
            typeof body.health === "boolean" ||
            health < LIMITS.HEALTH.MIN ||
            health > LIMITS.HEALTH.MAX
        ) {
            formatErrors.push(`Health must be a number between ${LIMITS.HEALTH.MIN} and ${LIMITS.HEALTH.MAX}`);
        }
    }

    if (body.name !== undefined) {
        const fighterNameRegex = /^\p{L}{2,}$/u;
        if (typeof body.name !== "string" || !fighterNameRegex.test(body.name)) {
            formatErrors.push("Name must contain only letters and be at least 2 characters long");
        }
    }

    return formatErrors;
}

function validateFighterData(body) {
    const errors = [];

    const idError = checkIdNotProvided(body);
    if (idError) errors.push(idError);

    const extraFieldsError = checkExtraFields(body);
    if (extraFieldsError) errors.push(extraFieldsError);

    const formatErrors = checkFormats(body);
    errors.push(...formatErrors);

    return errors;
}

function validateCreateFighterData(body) {
    const errors = validateFighterData(body);

    const missingFieldsError = checkRequiredFieldsForCreate(body);
    if (missingFieldsError) errors.push(missingFieldsError);

    return errors;
}

function validateUpdateFighterData(body) {
    const errors = validateFighterData(body);

    const atLeastOneFieldError = checkAtLeastOneField(body);
    if (atLeastOneFieldError) errors.push(atLeastOneFieldError);

    return errors;
}

const createFighterValid = (req, res, next) => {
    const errors = validateCreateFighterData(req.body);

    if (errors.length > 0) {
        res.err = new Error(errors[0]);
    }

    next();
};

const updateFighterValid = (req, res, next) => {
    const errors = validateUpdateFighterData(req.body);

    if (errors.length > 0) {
        res.err = new Error(errors[0]);
    }

    next();
};

export { createFighterValid, updateFighterValid };