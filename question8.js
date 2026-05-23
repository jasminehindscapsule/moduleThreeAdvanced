function orderItems(...itemNames) {
  return `Order placed for: ${itemNames.join(", ")}`;
}

function validateStringArg(fn) {
  return function(...args) {
    for (let arg of args) {
      if (typeof arg !== "string") {
        throw new Error("All arguments must be strings");
      }
    }
    return fn(...args);
  };
}

const validatedOrderItem = validateStringArg(orderItems);

try {
  console.log(
    validatedOrderItem("Apple Watch", "phone")
  );
} catch (error) {
  console.log(error.message);
}

try {
  console.log(
    validatedOrderItem("computer", 242002)
  );
} catch (error) {
  console.log(error.message);
}

