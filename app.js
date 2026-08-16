// function myFunction() {

//   document.getElementById("demo1").innerHTML = `1`;
//   document.getElementById("demo2").innerHTML = `2`;
// }

const form = document.querySelector("form");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  // Line below takes the form data from the HTML page and we have to make sure that
  // the name tags are filled in the HTML elements otherwise we will not get proper key pair values
  // when the data is transformed
  const linesData = new FormData(form);
  // The line below transforms the data into data with Key value pairs
  const linesDataTransformed = Object.fromEntries(linesData);

  const a = parseFloat(linesDataTransformed["a"]);
  const b = parseFloat(linesDataTransformed["b"]);
  const c = parseFloat(linesDataTransformed["c"]);
  console.log(a, b, c);

  const discriminant = b * b - 4 * a * c;

  const solution_one = (-b + Math.sqrt(discriminant)) / (2 * a);
  const solution_two = (-b - Math.sqrt(discriminant)) / (2 * a);

  const x_turning_point = -b / (2 * a);
  const y_truning_point = (4 * a * c - b * b) / (4 * a);

  console.log("The solutions are: ", solution_one, solution_two);

  if (a == 0) {
    document.querySelector(
      ".errorhanger"
    ).innerHTML = `a = 0 so the equation is unsolvable`;
  } else {
    document.querySelector(".part1").innerHTML = `
        The quadratic equation is:
        <br>
        <br>

        <math display="block"> <mrow> <mi>${a}</mi> <msup> <mi>x</mi> <mn>2</mn> </msup> <mo>+</mo> <mi>${b}</mi> <mi>x</mi> <mo>+</mo> <mi>${c}</mi> <mo>=</mo> <mn>0</mn> </mrow> </math>
        <br>

       `;

    document.querySelector(".part2").innerHTML = `
        The solutions to the equation are: x<sub>1</sub> = ${solution_one} and x<sub>2</sub> = ${solution_two}
        <br>
        <br>
       `;

    document.querySelector(".part3").innerHTML = `
        The turning point is (${x_turning_point} , ${y_truning_point})
        <br>
        <br>
    `;

    document.querySelector(".part4").innerHTML = `
    The line of symmetry is x = ${x_turning_point}
    <br><br>
        `;

    document.querySelector(".part5").innerHTML = `
    The y-intercept is ${c}
        `;

    document.querySelector(".part6").innerHTML = `
        `;
  }
});
