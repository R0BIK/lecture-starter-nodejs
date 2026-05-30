import { USER } from "../models/user.js";

function checkIdNotProvided(body) {
  if (body.id !== undefined) {
    return "Id should not be provided in the body";
  }

  return "";
}

function checkExtraFields(body) {
  const allowedKeys = Object.keys(USER);
  const bodyKeys = Object.keys(body);
  const hasExtraFields = bodyKeys.some((key) => !allowedKeys.includes(key));

  if (hasExtraFields) {
    return "Request body contains extra forbidden fields";
  }
  return "";
}

function checkRequiredFieldsForCreate(body) {
  const allowedKeys = Object.keys(USER);
  const requiredKeys = allowedKeys.filter((key) => key !== "id");

  const missingFields = requiredKeys.filter(
      (key) => body[key] === undefined || body[key] === ""
  );

  if (missingFields.length > 0) {
    return `Missing required fields: ${missingFields.join(", ")}`;
  }
  return "";
}

function checkAtLeastOneField(body) {
  const allowedKeys = Object.keys(USER).filter((key) => key !== "id");
  const bodyKeys = Object.keys(body);

  const hasAtLeastOne = bodyKeys.some((key) => allowedKeys.includes(key));

  if (!hasAtLeastOne) {
    return "At least one field from USER model must be provided for update";
  }
  return "";
}

function checkFormats(body) {
  const formatErrors = [];

  if (body.email !== undefined) {
    const emailRegex = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;
    if (!emailRegex.test(body.email)) {
      formatErrors.push("Email must be a valid @gmail.com address");
    }
  }

  if (body.phone !== undefined) {
    const phoneRegex = /^\+380\d{9}$/;
    if (!phoneRegex.test(body.phone)) {
      formatErrors.push("Phone must be in format +380xxxxxxxxx");
    }
  }

  if (body.password !== undefined) {
    if (typeof body.password !== "string" || body.password.length < 3) {
      formatErrors.push("Password must be a string with at least 3 characters");
    }
  }

  const nameRegex = /^\p{L}{2,}$/u;

  if (body.lastName !== undefined) {
    if (typeof body.lastName !== "string" || !nameRegex.test(body.lastName)) {
      formatErrors.push("Last name must contain only letters and be at least 2 characters long");
    }
  }

  if (body.firstName !== undefined) {
    if (typeof body.firstName !== "string" || !nameRegex.test(body.firstName)) {
      formatErrors.push("First name must contain only letters and be at least 2 characters long");
    }
  }

  return formatErrors;
}

function validateUserData(body) {
  const errors = [];

  const idError = checkIdNotProvided(body);
  if (idError) errors.push(idError);

  const extraFieldsError = checkExtraFields(body);
  if (extraFieldsError) errors.push(extraFieldsError);

  const formatErrors = checkFormats(body);
  errors.push(...formatErrors);

  return errors;
}

function validateCreateUserData(body) {
  const errors = validateUserData(body);

  const missingFieldsError = checkRequiredFieldsForCreate(body);
  if (missingFieldsError) errors.push(missingFieldsError);

  return errors;
}

function validateUpdateUserData(body) {
  const errors = validateUserData(body);

  const atLeastOneFieldError = checkAtLeastOneField(body);
  if (atLeastOneFieldError) errors.push(atLeastOneFieldError);

  return errors;
}

const createUserValid = (req, res, next) => {
  const errors = validateCreateUserData(req.body);

  if (errors.length > 0) {
    res.err = new Error(errors[0]);
  }

  next();
};

const updateUserValid = (req, res, next) => {
  const errors = validateUpdateUserData(req.body);

  if (errors.length > 0) {
    res.err = new Error(errors[0]);
  }

  next();
};

export { createUserValid, updateUserValid };
