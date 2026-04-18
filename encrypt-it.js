/*
 * Starter file 
 */


(function() {
  "use strict";

  /**
   * The starting point in our program, setting up a listener
   * for the "load" event on the window, signalling the HTML DOM has been constructed
   * on the page. When this event occurs, the attached function (init) will be called.
   */
  window.addEventListener("load", init);

  /**
   * TODO: Write a function comment using JSDoc.
   */
  function init() {
    // Note: In this function, we usually want to set up our event handlers
    // for UI elements on the page.
    let button = document.getElementById("encrypt-it");
    button.addEventListener("click", handleShift);
    let restbutton = document.getElementById("reset");
    restbutton.addEventListener("click", handleReset)
  }

  // Add any other functions in this area (you should not implement your
  // entire program in the init function, for similar reasons that
  // you shouldn't write an entire Java program in the main method).

  function handleShift(){
    console.log("The Encrypt Button surely has been clicked, hasn't it?");
    let result = document.getElementById("input-text").value.toLowerCase();
    let end = "";
    for (let i = 0; i < result.length; i++){
      if (result[i] < 'a' || result[i] > 'z') {
        end += result[i];
      } else if (result[i] == 'z') {
        end += 'a';
      } else { 
        let letter = result.charCodeAt(i);
        let resultLetter = String.fromCharCode(letter + 1);
        end += resultLetter;
      }
    }
    document.getElementById("result").innerText = end;
  }

  function handleReset(){
    document.getElementById("input-text").value = "";
    document.getElementById("result").innerText = "";
  }

})();
