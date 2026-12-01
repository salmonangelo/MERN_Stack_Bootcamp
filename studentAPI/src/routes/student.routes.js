const mongoose = require("mongoose");
const student = require("../models/student.model");

const isValidObjectId = (id) => mongoose.Types.ObjectId.isValid(id);