"use strict";

const { processBFHL } = require("../services/hierarchyService");

async function handleBFHL(req, res, next) {
  try {
    const { data } = req.body;

    if (!data || !Array.isArray(data)) {
      return res.status(400).json({
        error: 'Request body must contain a "data" field that is an array.',
      });
    }

    const result = processBFHL(data);
    return res.status(200).json(result);
  } catch (err) {
    next(err);
  }
}

module.exports = { handleBFHL };
