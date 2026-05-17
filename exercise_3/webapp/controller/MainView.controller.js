sap.ui.define([
    "sap/ui/core/mvc/Controller"
], (Controller) => {
    "use strict";

    return Controller.extend("exercise3.controller.MainView", {
        onInit() {
        },
        // generate button0
        onGeneratePress() {
            var number =  parseInt(this.byId("input0").getValue());
            if (isNaN(number) || number < 1 || number > 999) {
                this.byId("generatedText").setText("Please insert a number between 1 and 999.");
                return;
            }

            var ones = ["", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine"];
            var teens = ["Ten", "Eleven", "Twelve", "Thirteen", "Fourteen", "Fifteen", "Sixteen", "Seventeen", "Eighteen", "Nineteen"];
            var tens = ["", "", "Twenty", "Thirty", "Forty", "Fifty", "Sixty", "Seventy", "Eighty", "Ninety"];

            var words = "";

            if (number >= 100) {
                words += ones[Math.floor(number / 100)] + " Hundred ";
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
        },
        //Triangle button1
        onTrianglePress() {
            var height = parseInt(this.byId("input1").getValue());
            var result = "";

        if (isNaN(height) || height < 1) {
            this.byId("generatedTriangle").setHtmlText("Please insert a non-negative value.");
            return;
        }
        var i = height;
        
        while (i >= 1) {
            var line = "";

            var j = 1;
            while (j <= (height - i)){
                line += "&nbsp;&nbsp;";
                j++;
            }
            var k = 1;
            while (k <= i) {
                line += "* ";
                k++;
            }
            result += line + "<br/>";
            i--;
        }
        this.byId("generatedTriangle").setHtmlText(result);
        },
        //For X Pattern button2
        onXPress() {
            var height = parseInt(this.byId("input2").getValue());
            var result = "";

        if (isNaN(height) || height < 1 || height % 2 === 0) {
            this.byId("generatedX").setHtmlText("Please insert a non-negative odd number.");
            return;
        }
       for (var i = 0; i <height; i++) {
            var line = "";
            for (var j = 0; j < height; j++) {
                if (j === i || j === height - 1 - i) {
                    line += "* ";
                } else {
                    line += "&nbsp;&nbsp;";
                }
            }
            result += line + "<br/>";
        }
        this.byId("generatedX").setHtmlText(result);
    },
    // Perimeter of the triangle button3
    onPerimeterPress() {
        var a = parseFloat(this.byId("input3").getValue());
        var b = parseFloat(this.byId("input4").getValue());
        var c = parseFloat(this.byId("input5").getValue());
        if (isNaN(a) || isNaN(b) || isNaN(c) || a <= 0 || b <= 0 || c <= 0) {
            this.byId("generatedPerimeter").setText("Please insert non-negative values for all sides.");
            return;
        }
        var perimeter = a + b + c;
        this.byId("generatedPerimeter").setText("Triangle perimeter: " + perimeter);
        },
    // // Top Skillset button4
    onGenerateEmployeePress() {
        
        var record = [
            { "Name": "Gibo",
                "Age": 16,
                "SkillSet": [
                    { "Skill": "SAP UI5" },
                    { "Skill": "SAP HANA" }
                ]
             },
                { "Name": "Patrick",
                    "Age": 22,
                    "SkillSet": [
                        { "Skill": "SAP UI5" },
                        { "Skill": "SAP HANA" },
                        { "Skill": "SAP ABAP" }
                    ]
                },
                { "Name": "MJ",
                    "Age": 24,
                    "SkillSet": [
                        { "Skill": "SAP HANA" }
                    ]
                }

        ];

        var maxSkills = 0;
        var topEmployee = null;

        for (var i = 0; i < record.length; i++) {
            var skillCount = record[i].SkillSet.length;
            if (skillCount > maxSkills) {
                maxSkills = skillCount;
                topEmployee = record[i];
            }
        }

       var output = 
       "Name: " + topEmployee.Name + "<br/>" +
       "Age: " + topEmployee.Age;

         this.byId("generatedEmployee").setHtmlText(output);
      },
    // Generate Color button5
      
    onGenerateColorPress() {
    var color = ["Blue", "Green", "Red", "Orange", "Violet", "Indigo", "Yellow"];
    var o = ["th", "st", "nd", "rd"];
    var result = "";

     for (var i = 0; i < color.length; i++) {

        var num = i + 1;
        var suffix;

        if (num % 100 >= 11 && num % 100 <= 13) {
            suffix = o[0];
        } else if (num % 10 === 1) {
            suffix = o[1];
        } else if (num % 10 === 2) {
            suffix = o[2];
        } else if (num % 10 === 3) {
            suffix = o[3];
        } else {
            suffix = o[0];
        }

        result += num + suffix + " choice is " + color[i] + ".<br/>";
        }

        this.byId("generatedColor").setHtmlText(result);
    }
    });

});