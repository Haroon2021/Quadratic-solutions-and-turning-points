
const form = document.querySelector("form");
const solution = document.querySelector("#solution");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const quadraticEquationData = new FormData(form);
  const data = Object.fromEntries(quadraticEquationData);

  const a = parseFloat(data["a"]);
  const b = parseFloat(data["b"]);
  const c = parseFloat(data["c"]);

  // Check that the user entered numbers
  if (Number.isNaN(a) || Number.isNaN(b) || Number.isNaN(c)) {
    solution.innerHTML = "<p>Please enter numbers for a, b and c.</p>";
    return;
  }

  // a cannot be zero in a quadratic equation
  if (a === 0) {
    solution.innerHTML = `
      <p>
        <strong>a cannot be 0.</strong>
        If a = 0, the equation is linear rather than quadratic.
      </p>
    `;
    return;
  }

  const discriminant = b * b - 4 * a * c;

  /*
    Helper functions
    ----------------
    These make it easier to generate MathML.
  */

  // Convert a number to a sensible string
  function number(value) {
    if (Number.isInteger(value)) {
      return String(value);
    }

    return String(Number(value.toFixed(6)));
  }

  // Creates a MathML number
  function mn(value) {
    return `<mn>${number(value)}</mn>`;
  }

  // Creates a MathML variable
  function mi(value) {
    return `<mi>${value}</mi>`;
  }

  // Creates a superscript
  function power(base, exponent) {
    return `
      <msup>
        ${base}
        ${mn(exponent)}
      </msup>
    `;
  }

  // Creates a fraction
  function fraction(top, bottom) {
    return `
      <mfrac>
        <mrow>${top}</mrow>
        <mrow>${bottom}</mrow>
      </mfrac>
    `;
  }

  // Creates a square root
  function sqrt(content) {
    return `
      <msqrt>
        <mrow>${content}</mrow>
      </msqrt>
    `;
  }

  // Creates a block-level MathML equation
  function math(content) {
    return `
      <math display="block">
        <mrow>
          ${content}
        </mrow>
      </math>
    `;
  }

  /*
    Start building the solution
  */

  let html = `
    <h2>Step-by-step solution</h2>

    <p>Start with the general quadratic equation:</p>

    ${math(`
      ${mi("a")}
      ${power(mi("x"), 2)}
      <mo>+</mo>
      ${mi("b")}${mi("x")}
      <mo>+</mo>
      ${mi("c")}
      <mo>=</mo>
      ${mn(0)}
    `)}

    <p>Substitute the values of a, b and c:</p>

    ${math(`
      ${mn(a)}
      ${power(mi("x"), 2)}
      <mo>+</mo>
      ${mn(b)}${mi("x")}
      <mo>+</mo>
      ${mn(c)}
      <mo>=</mo>
      ${mn(0)}
    `)}

    <p>Divide every term by a:</p>

    ${math(`
      ${power(mi("x"), 2)}
      <mo>+</mo>
      ${fraction(mn(b), mn(a))}
      ${mi("x")}
      <mo>+</mo>
      ${fraction(mn(c), mn(a))}
      <mo>=</mo>
      ${mn(0)}
    `)}

    <p>Move the constant term to the other side:</p>

    ${math(`
      ${power(mi("x"), 2)}
      <mo>+</mo>
      ${fraction(mn(b), mn(a))}
      ${mi("x")}
      <mo>=</mo>
      <mo>−</mo>
      ${fraction(mn(c), mn(a))}
    `)}

    <p>
      Take half of the coefficient of x and square it:
    </p>

    ${math(`
      ${power(
        fraction(mn(b), `<mrow><mn>2</mn>${mi(a)}</mrow>`),
        2
      )}
      <mo>=</mo>
      ${fraction(
        power(mn(b), 2),
        `<mrow><mn>4</mn>${power(mi(a), 2)}</mrow>`
      )}
    `)}

    <p>Add this quantity to both sides:</p>

    ${math(`
      ${power(mi("x"), 2)}
      <mo>+</mo>
      ${fraction(mn(b), mn(a))}${mi("x")}
      <mo>+</mo>
      ${fraction(
        power(mn(b), 2),
        `<mrow><mn>4</mn>${power(mi(a), 2)}</mrow>`
      )}
      <mo>=</mo>
      <mo>−</mo>
      ${fraction(mn(c), mn(a))}
      <mo>+</mo>
      ${fraction(
        power(mn(b), 2),
        `<mrow><mn>4</mn>${power(mi(a), 2)}</mrow>`
      )}
    `)}

    <p>The left-hand side is now a perfect square:</p>

    ${math(`
      ${power(
        `
        <mrow>
          <mo>(</mo>
          ${mi("x")}
          <mo>+</mo>
          ${fraction(
            mn(b),
            `<mrow><mn>2</mn>${mi(a)}</mrow>`
          )}
          <mo>)</mo>
        </mrow>
        `,
        2
      )}
      <mo>=</mo>
      ${fraction(
        power(mn(b), 2),
        `<mrow><mn>4</mn>${power(mi(a), 2)}</mrow>`
      )}
      <mo>−</mo>
      ${fraction(mn(c), mn(a))}
    `)}

    <p>Combine the terms on the right:</p>

    ${math(`
      ${power(
        `
        <mrow>
          <mo>(</mo>
          ${mi("x")}
          <mo>+</mo>
          ${fraction(
            mn(b),
            `<mrow><mn>2</mn>${mi(a)}</mrow>`
          )}
          <mo>)</mo>
        </mrow>
        `,
        2
      )}
      <mo>=</mo>
      ${fraction(
        `
        <mrow>
          ${power(mn(b), 2)}
          <mo>−</mo>
          <mn>4</mn>
          ${mi(a)}
          ${mi(c)}
        </mrow>
        `,
        `
        <mrow>
          <mn>4</mn>
          ${power(mi(a), 2)}
        </mrow>
        `
      )}
    `)}
  `;

  /*
    Handle the square-root stage
  */

  if (discriminant >= 0) {

    html += `
      <p>Take the square root of both sides:</p>

      ${math(`
        ${mi("x")}
        <mo>+</mo>
        ${fraction(
          mn(b),
          `<mrow><mn>2</mn>${mi(a)}</mrow>`
        )}
        <mo>=</mo>
        <mo>±</mo>
        ${sqrt(
          fraction(
            `
            <mrow>
              ${power(mn(b), 2)}
              <mo>−</mo>
              <mn>4</mn>${mi(a)}${mi(c)}
            </mrow>
            `,
            `
            <mrow>
              <mn>4</mn>${power(mi(a), 2)}
            </mrow>
            `
          )
        )}
      `)}

      <p>Simplify the square root:</p>

      ${math(`
        ${mi("x")}
        <mo>+</mo>
        ${fraction(
          mn(b),
          `<mrow><mn>2</mn>${mi(a)}</mrow>`
        )}
        <mo>=</mo>
        <mo>±</mo>
        ${fraction(
          sqrt(`
            <mrow>
              ${power(mn(b), 2)}
              <mo>−</mo>
              <mn>4</mn>${mi(a)}${mi(c)}
            </mrow>
          `),
          `<mrow><mn>2</mn>${mi(a)}</mrow>`
        )}
      `)}
    `;

    const root1 = (-b + Math.sqrt(discriminant)) / (2 * a);
    const root2 = (-b - Math.sqrt(discriminant)) / (2 * a);

    html += `
      <p>Finally, subtract b/(2a) from both sides:</p>

      ${math(`
        ${mi("x")}
        <mo>=</mo>
        ${fraction(
          `
          <mrow>
            <mo>−</mo>${mi(b)}
            <mo>±</mo>
            ${sqrt(`
              <mrow>
                ${power(mi(b), 2)}
                <mo>−</mo>
                <mn>4</mn>${mi(a)}${mi(c)}
              </mrow>
            `)}
          </mrow>
          `,
          `<mrow><mn>2</mn>${mi(a)}</mrow>`
        )}
      `)}

      <h3>Solutions</h3>

      ${math(`
        ${mi("x")}
        <mo>=</mo>
        ${number(root1)}
        <mo> or </mo>
        ${mi("x")}
        <mo>=</mo>
        ${number(root2)}
      `)}
    `;

  } else {

    /*
      Complex roots
    */

    const realPart = -b / (2 * a);
    const imaginaryPart = Math.sqrt(-discriminant) / Math.abs(2 * a);

    html += `
      <p>
        The discriminant is negative, so the equation has two complex
        solutions.
      </p>

      ${math(`
        ${mi("b")}^2
        <mo>−</mo>
        <mn>4</mn>${mi("a")}${mi("c")}
        <mo>=</mo>
        ${mn(discriminant)}
        <mo>&lt;</mo>
        ${mn(0)}
      `)}

      <p>Therefore the square root contains a negative number:</p>

      ${math(`
        ${msqrtComplex(discriminant)}
        <mo>=</mo>
        ${mn(Math.sqrt(-discriminant))}
        ${mi("i")}
      `)}

      <p>The two complex solutions are:</p>

      ${math(`
        ${mi("x")}
        <mo>=</mo>
        ${mn(realPart)}
        <mo>±</mo>
        ${mn(imaginaryPart)}
        ${mi("i")}
      `)}
    `;
  }

    const overallsolutionhtml = `
    <h2>Overall solution</h2>  
    x = ${number((-b + Math.sqrt(discriminant)) / (2 * a))} or x = ${number((-b - Math.sqrt(discriminant)) / (2 * a))}
    `

  solution.innerHTML = html;
  overallsolution.innerHTML = overallsolutionhtml;


  // Put the page at the beginning of the solution
  solution.scrollIntoView({
    behavior: "smooth",
    block: "start"
  });
});


/*
  Helper for displaying √negative numbers as i√positive number.
*/
function msqrtComplex(value) {
  return `
    <msqrt>
      <mrow>
        <mo>−</mo>
        ${Math.abs(value)}
      </mrow>
    </msqrt>
  `;
}

