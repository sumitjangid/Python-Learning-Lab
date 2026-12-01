import type { Chapter } from '../../types/curriculum'

export const chapter1: Chapter = {
  id: 'chapter-01',
  number: 1,
  title: 'Python foundations',
  level: 'Beginner',
  estimatedMinutes: 120,
  description: 'Learn Python syntax and core types through small, practical order-processing examples.',
  objectives: ['Compare Python with JavaScript', 'Use variables and core types', 'Work with dictionaries and functions', 'Write conditions and loops'],
  prerequisites: ['Basic JavaScript syntax'],
  lessons: [
    {
      id: 'python-vs-js',
      title: 'Python compared with JavaScript',
      blocks: [
        { type: 'markdown', content: 'Python uses indentation instead of braces to define blocks. Statements do not need semicolons, and variables are typically assigned with `=` without a declaration keyword.\n\n### Common syntax differences\n| JavaScript | Python |\n|---|---|\n| `const name = "Ada"` | `name = "Ada"` |\n| `true`, `false` | `True`, `False` |\n| `null` | `None` |\n| `if (paid) { ... }` | `if paid:` |\n| `// comment` | `# comment` |' },
        { type: 'code', title: 'Variables and types', language: 'python', code: 'name = "Ada"\nquantity = 3\nprice = 12.5\npaid = True\nnote = None\n\nprint(name)\nprint(quantity * price)\nprint(paid)\nprint(note)', expectedOutput: 'Ada\n37.5\nTrue\nNone' },
      ],
    },
    {
      id: 'dictionaries',
      title: 'Dictionaries',
      blocks: [
        { type: 'markdown', content: 'A Python dictionary is similar to a JavaScript object, but uses key/value pairs and supports missing-key checks through `.get()`.\n\nUse `Decimal` for financial calculations when exact base-10 arithmetic matters. Binary floating-point can introduce rounding surprises.' },
        { type: 'code', title: 'Create and update an order', language: 'python', code: 'order = {\n    "id": "A-100",\n    "customer": "Ada",\n    "total": 42.50,\n    "status": "paid",\n}\n\nprint(order["id"])\nprint(order.get("discount", 0))\norder["status"] = "shipped"\norder["currency"] = "USD"\nprint(order)', expectedOutput: 'A-100\n0\n{\'id\': \'A-100\', \'customer\': \'Ada\', \'total\': 42.5, \'status\': \'shipped\', \'currency\': \'USD\'}' },
        { type: 'markdown', content: '**Common mistake:** `order["missing"]` raises a `KeyError`. Use `order.get("missing")` when missing keys are expected.' },
      ],
    },
    {
      id: 'functions-control',
      title: 'Functions, conditions, and loops',
      blocks: [
        { type: 'markdown', content: 'Functions use `def`. The `return` statement sends a value back to the caller. Conditions and loops use indentation to group code.' },
        { type: 'code', title: 'Calculate and process orders', language: 'python', code: 'def calculate_tax(subtotal, rate):\n    return subtotal * rate\n\norders = [\n    {"id": "A-100", "subtotal": 50.0, "paid": True},\n    {"id": "A-101", "subtotal": 25.0, "paid": False},\n]\n\nfor order in orders:\n    if order["paid"]:\n        tax = calculate_tax(order["subtotal"], 0.10)\n        print(order["id"], tax)\n    else:\n        print(order["id"], "payment pending")', expectedOutput: 'A-100 5.0\nA-101 payment pending' },
      ],
    },
  ],
  exercises: [
    { id: 'create-order', title: 'Create an order dictionary', instructions: 'Create a dictionary named `order` with `id`, `customer`, `total`, and `status`. Print each value on its own line.', starterCode: 'order = {\n    # Add the order fields here\n}\n\n# Print id, customer, total, and status\n', expectedOutput: 'A-100\nAda\n42.5\npaid', hint: 'Use string keys and values. Numbers can be written without quotes.', solutionCode: 'order = {\n    "id": "A-100",\n    "customer": "Ada",\n    "total": 42.5,\n    "status": "paid",\n}\n\nprint(order["id"])\nprint(order["customer"])\nprint(order["total"])\nprint(order["status"])', estimatedMinutes: 10 },
    { id: 'extract-values', title: 'Extract dictionary values', instructions: 'Print the order ID and customer email from the provided dictionary.', starterCode: 'order = {"id": "A-101", "customer": {"email": "ada@example.com"}}\n\n# Print the id and nested email\n', expectedOutput: 'A-101\nada@example.com', hint: 'Access nested values by following each dictionary key: `order["customer"]["email"]`.', solutionCode: 'order = {"id": "A-101", "customer": {"email": "ada@example.com"}}\n\nprint(order["id"])\nprint(order["customer"]["email"])', estimatedMinutes: 10 },
    { id: 'safe-number', title: 'Convert a string safely', instructions: 'Convert `"12.50"` to a number and print it. Then print whether the result is a float.', starterCode: 'text = "12.50"\n\n# Convert text to a float\n', expectedOutput: '12.5\nTrue', hint: 'Use `float()` for a decimal string. `isinstance(value, float)` checks the type.', solutionCode: 'text = "12.50"\nvalue = float(text)\nprint(value)\nprint(isinstance(value, float))', estimatedMinutes: 10 },
    { id: 'normalize-email', title: 'Normalize an email string', instructions: 'Strip surrounding whitespace and convert `ADA@Example.COM` to lowercase. Print the normalized result.', starterCode: 'email = "  ADA@Example.COM  "\n\n# Normalize the email\n', expectedOutput: 'ada@example.com', hint: 'Call `.strip()` and `.lower()` in sequence.', solutionCode: 'email = "  ADA@Example.COM  "\nnormalized = email.strip().lower()\nprint(normalized)', estimatedMinutes: 10, explanation: 'A basic format check or normalization does not prove that an address is valid or grant permission to share it.' },
    { id: 'tax-calculator', title: 'Calculate tax', instructions: 'Write `calculate_tax(subtotal, rate)` and print the tax for 80.0 at 0.10.', starterCode: 'def calculate_tax(subtotal, rate):\n    # Return the calculated tax\n\nprint(calculate_tax(80.0, 0.10))\n', expectedOutput: '8.0', hint: 'Multiply `subtotal` by `rate` and return the result.', solutionCode: 'def calculate_tax(subtotal, rate):\n    return subtotal * rate\n\nprint(calculate_tax(80.0, 0.10))', estimatedMinutes: 10 },
    { id: 'paid-status', title: 'Validate paid status', instructions: 'Write `is_paid(order)` and print `True` only when the status is exactly `"paid"`.', starterCode: 'order = {"status": "paid"}\n\ndef is_paid(order):\n    # Check the status\n\nprint(is_paid(order))\n', expectedOutput: 'True', hint: 'Use `order.get("status") == "paid"` so missing values are safe.', solutionCode: 'order = {"status": "paid"}\n\ndef is_paid(order):\n    return order.get("status") == "paid"\n\nprint(is_paid(order))', estimatedMinutes: 10 },
    { id: 'order-total', title: 'Calculate an order total', instructions: 'Loop over the orders and print the sum of paid order totals.', starterCode: 'orders = [\n    {"total": 20.0, "paid": True},\n    {"total": 15.0, "paid": False},\n    {"total": 30.0, "paid": True},\n]\n\n# Calculate and print the paid total\n', expectedOutput: '50.0', hint: 'Initialize `total = 0.0`, then add totals only when `paid` is true.', solutionCode: 'orders = [\n    {"total": 20.0, "paid": True},\n    {"total": 15.0, "paid": False},\n    {"total": 30.0, "paid": True},\n]\n\ntotal = 0.0\nfor order in orders:\n    if order["paid"]:\n        total += order["total"]\nprint(total)', estimatedMinutes: 15 },
  ],
}
