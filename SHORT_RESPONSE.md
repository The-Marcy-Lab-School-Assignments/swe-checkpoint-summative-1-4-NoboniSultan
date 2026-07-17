# Short Response Questions

Answer each question completely but concisely. Use proper technical terminology. You may refer to the [Marcy Lab School Docs](https://marcylabschool.gitbook.io/marcy-lab-school-docs) or MDN, but do NOT copy and paste definitions verbatim — write answers in your own words.

You can earn up to **6 points per question** (3 points for technical content, 3 points for writing quality).

Before submitting, use a spell checker to ensure your responses are free of grammar and spelling errors.

---

### Question 1: Scope

The following code throws a `ReferenceError` at runtime. Explain **why** this error occurs. Your answer must use the word **scope**.

```js
const calculateFinalPrice = (price, hasCoupon) => {
  const taxMultiplier = 1.1;
  if (hasCoupon) {
    let finalPrice = (price - 5) * taxMultiplier;  
  } else {
    let finalPrice = price * taxMultiplier;
  }
  return finalPrice;
}

calculateFinalPrice(50, true);
```

**Scope** refers to where a variable is declared. In the example, the `finalPrice` variable is declared with `let` inside the `if` and `else` conditional statement blocks. Therefore, `finalPrice` **block-scoped** and it only exists within the `{}` braces. Once the block finishes executing, `finalPrice` goes out of scope and it is no longer accessible. As a result, when `return finalPrice` runs outside of the blocks, JavaScript cannot find any variable by that name it the current scope. This causes a `ReferenceError`. In order to fix it, we have to declare `let finalPrice` in the function's outer scope and assign it inside each branch.


### Question 2: Encapsulation and Private Fields

Explain what **encapsulation** means in object-oriented programming. What does the `#` syntax do in a JavaScript class, and why is it useful?

In object-oriented programming, **encapsulation** refers to the bundling of data. It can help to develop a controlled interface to hide internal details and expose only what is necessary. The `#` syntax is used for prefixing a field or method making it **private**. This means that it can only be accessed from inside the class itself, not from outside the code or subclass. This is useful because it enforces encapsulation at the language level, preventing other code from directly manipulating internal state. 


### Question 3: Flexbox vs. CSS Grid

Explain the difference between **Flexbox** and **CSS Grid** and provide an example of a component of a website that would use each.

Flexbox is **one-dimensional**, laying elements out along a single row or column, which makes it ideal for aligning and distributing items in one direction. CSS Grid is **two-dimensional**, controlling rows and columns simultaneously, making it better for overall page layouts. For example, a navbar is a great use case for Flexbox, while a dashboard or photo gallery with a sidebar, header, and multi-row/column content area is better suited to CSS Grid.


---

### Question 4: Async Execution Order

In what order will the numbers be logged when this code runs? List them and explain why they appear in that order.

```js
console.log('1');

const loadRecipe = async (id) => {
  console.log('2');
  const response = await fetch(`https://dummyjson.com/recipes/${id}`);
  const data = await response.json();
  console.log('3');
  return data;
};

loadRecipe(1);
console.log('4');
```

The output order is 1, 2, 4, 3. `console.log('1')` runs first synchronously. `loadRecipe(1)` is called, and since code inside an `async` function runs synchronously until it hits an `await, console.log('2')` logs immediately. At `await fetch(...)`, the function pauses and hands control back to the main program rather than blocking, so `console.log('4')` runs next. Only after the fetch promise resolves does the rest of `loadRecipe` continue, logging `console.log('3')` last, which demonstrates that `async/await` does not block the rest of the program while it waits.


---
