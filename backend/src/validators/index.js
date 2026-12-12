// const { body, param } = require("express-validator");
// const { STRONG_PASSWORD, PASSWORD_RULE_MESSAGE } = require("../utils/password");

// const strongPassword = (field) =>
//   body(field)
//     .isString()
//     .withMessage(`${field} is required`)
//     .bail()
//     .matches(STRONG_PASSWORD)
//     .withMessage(PASSWORD_RULE_MESSAGE);

// exports.id = [param("id").isMongoId().withMessage("Invalid id")];

// exports.login = [
//   body("name")
//     .isString()
//     .withMessage("Name is required")
//     .bail()
//     .trim()
//     .notEmpty()
//     .withMessage("Name is required")
//     .isLength({ max: 50 }),
//   body("password")
//     .isString()
//     .withMessage("Password is required")
//     .bail()
//     .notEmpty()
//     .withMessage("Password is required")
//     .isLength({ max: 72 })
//     .withMessage("Password too long"),
// ];

// exports.changePassword = [
//   body("currentPassword")
//     .isString()
//     .withMessage("Current password is required")
//     .bail()
//     .notEmpty()
//     .withMessage("Current password is required"),
//   strongPassword("newPassword"),
// ];

// const productFields = (optional) => {
//   const o = (chain) => (optional ? chain.optional() : chain);
//   return [
//     o(body("name"))
//       .isString()
//       .trim()
//       .isLength({ min: 1, max: 100 })
//       .withMessage("Product name is required (max 100 chars)"),
//     o(body("price"))
//       .isFloat({ gt: 0 })
//       .withMessage("Price must be greater than 0")
//       .toFloat(),
//     o(body("image"))
//       .isString()
//       .trim()
//       .isURL({ protocols: ["http", "https"], require_protocol: true })
//       .withMessage("Image must be a valid http(s) URL"),
//     body("category").optional().isString().trim().isLength({ max: 50 }),
//     body("description").optional().isString().trim().isLength({ max: 1000 }),
//     body("stock")
//       .optional()
//       .isInt({ min: 0 })
//       .withMessage("Stock must be 0 or more")
//       .toInt(),
//   ];
// };
// exports.productCreate = productFields(false);
// exports.productUpdate = productFields(true);

// exports.userCreate = [
//   body("name")
//     .isString()
//     .trim()
//     .isLength({ min: 1, max: 100 })
//     .withMessage("Name is required (max 100 chars)"),
//   body("email")
//     .optional({ values: "falsy" })
//     .isEmail()
//     .withMessage("Invalid email")
//     .normalizeEmail(),
//   strongPassword("password"),
// ];

// exports.orderCreate = [
//   body("user").optional().isMongoId().withMessage("Invalid user id"),
//   body("items")
//     .optional()
//     .isArray({ max: 100 })
//     .withMessage("Items must be an array"),
//   body("items.*.product").optional().isMongoId(),
//   body("items.*.quantity").optional().isInt({ min: 1 }).toInt(),
//   body("amount")
//     .isFloat({ min: 0 })
//     .withMessage("Amount must be 0 or more")
//     .toFloat(),
// ];

// exports.orderStatus = [
//   body("status")
//     .isIn(["pending", "shipped", "delivered", "cancelled"])
//     .withMessage("Invalid status"),
// ];
