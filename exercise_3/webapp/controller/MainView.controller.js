sap.ui.define([
    "sap/ui/core/mvc/Controller"
], (Controller) => {
    "use strict";

    return Controller.extend("exercise3.controller.MainView", {
        onInit() {
        },
        // generate button
        onGeneratePress() {
            var number =  parseInt(this.byId("input0").getValue());
            if (isNaN(number) || number < 1 || number > 999) {
                this.byId("generatedText").setText("Please insert a number between 1 and 999.");
                return;
            }

            var ones = ["", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine"];
            var teens = ["ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen"];
            var tens = ["", "", "twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety"];

            var words = "";

            if (number >= 100) {
                words += ones[Math.floor(number / 100)] + " hundred ";
                number = number % 100;
            }
           if (number >= 10 && number <= 19) {
                words += teens[number - 10];
            } else if (number >= 20) {
                words += tens[Math.floor(number / 10)] + " ";
                number = number % 10;
            }
            if (number > 0 && number < 10) {
                words += ones[number];
            }
            this.byId("generatedText").setText(words.trim());
        }
    });
});