/// <reference path="../global_references.js" />
// @ts-nocheck
// Last Update: 19-08-2026
// Author: Ravi Tripathi
//---Defines Product Codes for China Technology Products--------------
//---Applies to: Three Lever Valve


function productCode_TLV(productCat, technology, model, bdySty, connIn, bdySize, stemDia, actModel) {

    var prefixCode = ""; var bodyCode = ""; var bodyAssyCode = ""; var ceCode = ""; var actCode = "";

    var pxc1 = ""; var pxc2 = ""; var pxc3 = ""; var pxc4 = ""; var pxc5 = "";

    var ppc7 = "X"; var ppc8 = "X"; var ppc9 = "X"; var ppc10 = "X"; var ppc11 = "X";
    var ppc12 = "X"; var ppc13 = "X"; var ppc14 = "X"; var ppc15 = "X"; var ppc16 = "X";
    var ppc17 = "X"; var ppc18 = "X"; 

    var bac7 = "X"; var bac8 = "X"; var bac9 = "X"; var bac10 = "X"; var bac11 = "X";
    var bac12 = "X"; var bac13 = "X"; 

    var cec7 = "X"; var cec8 = "X"; var cec9 = "X"; var cec10 = "X"; 

    var acc7 = "X"; var acc8 = "X"; 

    if (technology == "IMI PA") {


        //--Prefix Code-----------------------------		
        pxc1 = "B"; pxc2 = "H";
        pxc3 = (productCodeLookup(TLVcode_bodyConfig, bdySty, "code") == "mmmm") ? pxc3 : productCodeLookup(TLVcode_bodyConfig, bdySty, "code")

        prefixCode = pxc1.concat(pxc2, pxc3)

        //----Body Code-----------------------------

        ppc7 = "2"      // Body Cofiguration: 2-way
        ppc8 = "1"      // Design Code: EN 12516-2
        ppc9 = "1"      // Rating:PN10
        ppc10 = "R"     // Connection Type: HG/T 20592 PN10RF
        ppc11 = (productCodeLookup(TLVcode_connSize, connIn, "code") == "mmmm") ? ppc11 : productCodeLookup(TLVcode_connSize, connIn, "code")
        ppc12 = (productCodeLookup(TLVcode_bodySize, bdySize, "code") == "mmmm") ? ppc12 : productCodeLookup(TLVcode_bodySize, bdySize, "code")
        ppc13 = "O"     // Flow Direction: Flow to Close (OTP)
        ppc14 = "A"     // Body Material: Q345R
        ppc15 = "1"     // Design Pressure Max:7 bar
        ppc16 = "1"     // Design Temperature Min: -20 degC
        ppc17= "1"       // Design Temperature Max: 300 degC
        ppc18 = "A"     // Quality Specification : API 609
        


        bodyCode = prefixCode.concat("P-", ppc7, ppc8, ppc9, ppc10, ppc11, ppc12, ppc13, ppc14, ppc15, ppc16, ppc17, ppc18)


        //--Body Assembly Code----------------------

        bac7 = "0"      // plug Type: Not applicable

        bac8 = "0"      // plug Type: Not applicable

        bac9 = "-"      //
        bac10 = "1"     // Packing Material: GARLOCK 2091
        stemDia=productCodeLookup(TLVcode_cBodySize_to_StemDia_mapTable,connIn,"stemDia")
        
        bac11 = (productCodeLookup(TLVcode_stemDia, stemDia, "code") == "mmmm") ? bac11 : productCodeLookup(TLVcode_stemDia, stemDia, "code")
        bac12 = "1"     // Stem Material : 20Cr13
        bac13 = "1"     // Leakge class : ANSI FCI 70-2 VI
        

        bodyAssyCode = prefixCode.concat("B-", bac7, bac8, bac9, bac10, bac11, bac12, bac13)


        //--Control Element Code--------------------

        cec7 = "0"             // pce Type :Not Applicable
        cec8 = "-"             //plug/Seat Dia
        cec9 = "A"             //stroke :90 deg
        cec10 = "O"           //flow chracteristic

        ceCode = prefixCode.concat("C-", cec7, cec8, cec9, cec10)


        //--Actuator Code---------------------------	

        acc7 = "P"      // Actuator Type: Pneumatic
        acc8 = (productCodeLookup(TLVcode_actSize, actModel, "code") == "mmmm") ? acc8 : productCodeLookup(TLVcode_actSize, actModel, "code")


        actCode = prefixCode.concat("A-", acc7, acc8)




    } else {


    }

    //======OutputJSON===========================

    var codeObj = { prefixCode: prefixCode, bodyCode: bodyCode, bodyAssyCode: bodyAssyCode, ceCode: ceCode, actCode: actCode }
    var codeJSON = "";
    codeJSON = JSON.stringify(codeObj);
    return codeJSON;



}




//Table: TLVcode_bodyConfig
var TLVcode_bodyConfig = [
    ["bodyType", "code"],
    ["440 Internal Shaft", "1A"],
    ["450 External Shaft", "1A"],
]

//Table: TLVcode_connSize
var TLVcode_connSize = [
    ["connSize", "code"],
    ["DN 600", "A"],
    ["DN 800", "B"],
    ["DN 900", "C"],
    ["DN 1000", "D"],
    ["DN 1200", "E"],
    ["DN 1400", "F"],
    ["DN 1600", "G"],
    ["DN 1800", "H"],
    ["DN 2000", "I"],
]

//Table: TLVcode_bodySize
var TLVcode_bodySize = [
    ["bodySize", "code"],
    ["24-in", "A"],
    ["32-in", "B"],
    ["36-in", "C"],
    ["40-in", "D"],
    ["48-in", "E"],
    ["56-in", "F"],
    ["64-in", "G"],
    ["72-in", "H"],
    ["80-in", "I"],
]

//Table: TLVcode_stemDia
var TLVcode_stemDia = [
    ["stemDia", "code"],
    ["70-mm", "1"],
    ["80-mm", "2"],
    ["100-mm", "3"],
    ["110-mm", "4"],
    ["120-mm", "5"],
]


//Table: TLVcode_actSize
var TLVcode_actSize = [
    ["actSize", "code"],
    ["Norgren SA/8160/M/200", "1"],
    ["Norgren SA/8160/M/320", "2"],
    ["Norgren SA/8160/M/400", "3"],
    ["Norgren SA/8200/M/400", "4"],
    ["Norgren SA/8200/M/550", "5"],
    ["Norgren SA/8250/M/550", "6"],
    ["Norgren SA/8320/M/550", "7"],
]

//Table: BodySize_to_StemDia_mapTable
var TLVcode_cBodySize_to_StemDia_mapTable = [
    ["connSize", "stemDia"],
    ["DN 600", "70-mm"],
    ["DN 800", "80-mm"],
    ["DN 900", "80-mm"],
    ["DN 1000", "100-mm"],
    ["DN 1200", "110-mm"],
    ["DN 1400", "120-mm"],
    ["DN 1600", "120-mm"],
    ["DN 1800", "120-mm"],
    ["DN 2000", "120-mm"],
]



function PC_TLV_prefix(codeJSON) { let codeObj = JSON.parse(codeJSON); let output = codeObj.prefixCode; return output }
function PC_TLV_body(codeJSON) { var codeObj = JSON.parse(codeJSON); var output = codeObj.bodyCode; return output }
function PC_TLV_bodyAssy(codeJSON) { var codeObj = JSON.parse(codeJSON); var output = codeObj.bodyAssyCode; return output }
function PC_TLV_ce(codeJSON) { var codeObj = JSON.parse(codeJSON); var output = codeObj.ceCode; return output }
function PC_TLV_act(codeJSON) { var codeObj = JSON.parse(codeJSON); var output = codeObj.actCode; return output }