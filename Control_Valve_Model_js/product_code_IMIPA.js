/// <reference path="../global_references.js" />
// @ts-nocheck
// Last Update: 13-08-2026
// Author: Ravi Tripathi
//---Defines Product Codes for China Technology Products--------------
//---Applies to: VHB-C, VHBS-C


function productCode_IMIPA(productCat, technology, model, bdyType, desCode, rateIn, connType, connIn, bdySize, plugSize, flowdir, bdyMat, ThreeWayType, plugType, pceType, stroke, stemDia, stemConn, bntConn, pkgMat, flowChar, pceMat, actType, actModel,drainSize,drainMat) {

    var prefixCode = ""; var bodyCode = ""; var bodyAssyCode = ""; var ceCode = ""; var actCode = "";

    var pxc1 = ""; var pxc2 = ""; var pxc3 = ""; var pxc4 = ""; var pxc5 = "";

    var ppc7 = "X"; var ppc8 = "X"; var ppc9 = "X"; var ppc10 = "X"; var ppc11 = "X";
    var ppc12 = "X"; var ppc13 = "X"; var ppc14 = "X"; var ppc15 = "X"; var ppc16 = "X";
    var ppc17 = "-"; var ppc18 = "X"; var ppc19 = "X"; var ppc20 = "A"; var ppc21 = "A";

    var bac7 = "X"; var bac8 = "X"; var bac9 = "X"; var bac10 = "X"; var bac11 = "X";
    var bac12 = "X"; var bac13 = "X"; var bac14 = "X"; var bac15 = "X"; var bac16 = "X";
    var bac17 = "X"; var bac18 = "X"; var bac19 = "X"; var bac20 = "-"; var bac21 = "A";
    var bac22 = "A";

    var cec7 = "X"; var cec8 = "X"; var cec9 = "X"; var cec10 = "X"; var cec11 = "X";
    var cec12 = "X"; var cec13 = "-"; var cec14 = "A"; var cec15 = "A"; var cec16 = "X";


    var acc7 = "X"; var acc8 = "XX"; var acc9 = "X"; var acc10 = "X"; var acc11 = "-";
    var acc12 = "A"; var acc13 = "A";


    if (technology == "IMI PA") {


        //--Prefix Code-----------------------------		
        pxc1 = (productCat == "Choke Valve") ? "K" : "V"; pxc2 = "H";
        pxc3 = (productCodeLookup(IMIPAcode_productLine, model, "code") == "mmmm") ? pxc3 : productCodeLookup(IMIPAcode_productLine, model, "code")

        prefixCode = pxc1.concat(pxc2, pxc3)

        //----Body Code-----------------------------

        ppc7 = (productCodeLookup(IMIPAcode_bodyConfig, bdyType, "code") == "mmmm") ? ppc7 : productCodeLookup(IMIPAcode_bodyConfig, bdyType, "code")
        ppc8 = (productCodeLookup(IMIPAcode_designCode, desCode, "code") == "mmmm") ? ppc8 : productCodeLookup(IMIPAcode_designCode, desCode, "code")
        ppc9 = (productCodeLookup(IMIPAcode_rating, rateIn, "code") == "mmmm") ? ppc9 : productCodeLookup(IMIPAcode_rating, rateIn, "code")
        ppc10 = (productCodeLookup(IMIPAcode_connType, connType, "code") == "mmmm") ? ppc10 : productCodeLookup(IMIPAcode_connType, connType, "code")
        ppc11 = (productCodeLookup(IMIPAcode_connSize, connIn, "code") == "mmmm") ? ppc11 : productCodeLookup(IMIPAcode_connSize, connIn, "code")
        ppc12 = (productCodeLookup(IMIPAcode_bodySize, bdySize, "code") == "mmmm") ? ppc12 : productCodeLookup(IMIPAcode_bodySize, bdySize, "code")
        ppc13 = (productCodeLookup(IMIPAcode_plugSize, plugSize, "code") == "mmmm") ? ppc13 : productCodeLookup(IMIPAcode_plugSize, plugSize, "code")
        ppc14 = (productCodeLookup(IMIPAcode_flowDir, flowdir, "code") == "mmmm") ? ppc14 : productCodeLookup(IMIPAcode_flowDir, flowdir, "code")
        ppc15 = (productCodeLookup(IMIPAcode_threeWayType, ThreeWayType, "code") == "mmmm") ? ppc15 : productCodeLookup(IMIPAcode_threeWayType, ThreeWayType, "code")
        ppc16 = (productCodeLookup(IMIPAcode_bodyMat, bdyMat, "code") == "mmmm") ? ppc16 : productCodeLookup(IMIPAcode_bodyMat, bdyMat, "code")
        ppc18 = (productCodeLookup(IMIPAcode_drainSize, drainSize, "code") == "mmmm") ? ppc18 : productCodeLookup(IMIPAcode_drainSize, drainSize, "code")
        ppc19 = (productCodeLookup(IMIPAcode_drainMat, drainMat, "code") == "mmmm") ? ppc19 : productCodeLookup(IMIPAcode_drainMat, drainMat, "code")


        bodyCode = prefixCode.concat("P-", ppc7, ppc8, ppc9, ppc10, ppc11, ppc12, ppc13, ppc14, ppc15, ppc16, ppc17, ppc18, ppc19,ppc20,ppc21)


        //--Body Assembly Code----------------------

        bac7 = (productCodeLookup(IMIPAcode_plugType, plugType, "code") == "mmmm") ? bac7 : productCodeLookup(IMIPAcode_plugType, plugType, "code")

        bac8 = (productCodeLookup(IMIPAcode_trimType, pceType, "code") == "mmmm") ? bac8 : productCodeLookup(IMIPAcode_trimType, pceType, "code")
        bac9 = ppc13 //
        bac10 = (productCodeLookup(IMIPAcode_stroke, stroke, "code") == "mmmm") ? bac10 : productCodeLookup(IMIPAcode_stroke, stroke, "code")
        bac11 = (productCodeLookup(IMIPAcode_stemDia, stemDia, "code") == "mmmm") ? bac11 : productCodeLookup(IMIPAcode_stemDia, stemDia, "code")
        bac12 = (productCodeLookup(IMIPAcode_stemConnector, stemConn, "code") == "mmmm") ? bac12 : productCodeLookup(IMIPAcode_stemConnector, stemConn, "code")
        bac13 = ppc14 //
        bac14 = (productCodeLookup(IMIPAcode_bntConn, bntConn, "code") == "mmmm") ? bac14 : productCodeLookup(IMIPAcode_bntConn, bntConn, "code")
        bac15 = ppc12 //
        bac16 = ppc8 //
        bac17 = ppc9 //
        //bac18 = (productCodeLookup(IMIPAcode_bodyAssyMat, bodyAssyMat, "code") == "mmmm") ? bac18 : productCodeLookup(IMIPAcode_bodyAssyMat, bodyAssyMat, "code")
        bac19 = (productCodeLookup(IMIPAcode_packingMat, pkgMat, "code") == "mmmm") ? bac19 : productCodeLookup(IMIPAcode_packingMat, pkgMat, "code")


        bodyAssyCode = prefixCode.concat("B-", bac7, bac8, bac9, bac10, bac11, bac12, bac13, bac14, bac15, bac16, bac17, bac18, bac19, bac20, bac21, bac22)


        //--Control Element Code--------------------

        cec7 = bac8             // pce Type
        cec8 = bac9             //plug/Seat Dia
        cec9 = bac10            //stroke
        cec10 = bac13           //flow direction
        cec11 = (productCodeLookup(IMIPAcode_flowChar, flowChar, "code") == "mmmm") ? cec11 : productCodeLookup(IMIPAcode_flowChar, flowChar, "code")
        cec12 = (productCodeLookup(IMIPAcode_pceMat, pceMat, "code") == "mmmm") ? cec12 : productCodeLookup(IMIPAcode_pceMat, pceMat, "code")

        ceCode = prefixCode.concat("C-", cec7, cec8, cec9, cec10, cec11, cec12, cec13, cec14, cec15, cec16)


        //--Actuator Code---------------------------	

        acc7 = (productCodeLookup(IMIPAcode_actType, actType, "code") == "mmmm") ? acc7 : productCodeLookup(IMIPAcode_actType, actType, "code")
        acc8 = (productCodeLookup(IMIPAcode_actModel, actModel, "code") == "mmmm") ? acc8 : productCodeLookup(IMIPAcode_actModel, actModel, "code")

        acc9 = bac12             // Stem Connector
        acc10 = bac14         //bonnect connection   

        actCode = prefixCode.concat("A-", acc7, acc8,acc9, acc10, acc11, acc12, acc13)




    } else {


    }

    //======OutputJSON===========================

    var codeObj = { prefixCode: prefixCode, bodyCode: bodyCode, bodyAssyCode: bodyAssyCode, ceCode: ceCode, actCode: actCode }
    var codeJSON = "";
    codeJSON = JSON.stringify(codeObj);
    return codeJSON;



}


//----VIENNA PRODUCT CODE TABLES



//Table: IMIPAcode_productLine
var IMIPAcode_productLine = [
    ["model", "code"],
    ["VHB-C", "1B"],
    ["VHBS-C", "1S"],
]


//Table: IMIPAcode_bodyConfig
var IMIPAcode_bodyConfig = [
    ["bodyType", "code"],
    ["3-Way", "3"],
]


//Table: IMIPAcode_designCode
var IMIPAcode_designCode = [
    ["designCode", "code"],
    ["ASME", "1"],
    ["ASME B16.34", "1"],
    ["ASME B16.34 Special Class", "2"],
    ["ASME VIII Div 1", "4"],
    ["EN 12516-1", "5"],
    ["EN 12516-2", "6"],
    ["EN 12952-3", "7"],
]


//Table: IMIPAcode_rating
var IMIPAcode_rating = [
    ["rating", "code"],
    ["n4500", "1"],
]


//Table: IMIPAcode_connType
var IMIPAcode_connType = [
    ["connType", "code"],
    ["Buttweld", "B"],
]


//Table: IMIPAcode_connSize
var IMIPAcode_connSize = [
    ["connSize", "code"],
    ["400-mm", "A"],
    ["450-mm", "B"],
    ["500-mm", "C"],
    ["550-mm", "D"],
    ["600-mm", "E"],
    ["650-mm", "F"],
    ["700-mm", "G"],
]


//Table: IMIPAcode_bodySize
var IMIPAcode_bodySize = [
    ["bodySize", "code"],
    ["360-mm", "1"],
    ["420-mm", "2"],
]


//Table: IMIPAcode_plugSize
var IMIPAcode_plugSize = [
    ["plugSize", "code"],
    ["360-mm", "1"],
    ["420-mm", "2"],
]


//Table: IMIPAcode_flowDir
var IMIPAcode_flowDir = [
    ["flowDir", "code"],
    ["Flow to Close (OTP)", "O"],
]


//Table: IMIPAcode_threeWayType 
var IMIPAcode_threeWayType = [
    ["threeWayType ", "code"],
    ["Diverting", "D"],
    ["Mixing", "M"],
]


//Table: IMIPAcode_bodyMat
var IMIPAcode_bodyMat = [
    ["bodyMat", "code"],
    ["DIN WB36", "A"],
]

//Table: IMIPAcode_drainSize
var IMIPAcode_drainSize = [
    ["drainSize", "code"],
    ["32-mm", "1"],
    ["40-mm", "2"],
    ["Special", "3"],
]

//Table: IMIPAcode_drainMat
var IMIPAcode_drainMat = [
    ["drainMat", "code"],
    ["A105", "1"],
    ["WB36", "2"],
    ["F91", "3"],
]

//Table: IMIPAcode_QA1 
var IMIPAcode_QA1 = [
    ["QA1", "code"],
    ["No specific QA", "A"],
    ["Material Std Specification", "B"],
    ["PED", "C"],
    ["TR CU 032/2013", "D"],
    ["NACE MR-01-75 / ISO 15156", "E"],
    ["API6A", "F"],
    ["ASME B16.34 special class", "G"],
    ["Norsok", "H"],
    ["IBR", "I"],
    ["JIS", "J"],
    ["EN 10204 2.2 Certificate", "K"],
    ["EN 10204 3.1 Cert/ASME CMTR", "L"],
    ["EN 10204 3.2 Certificate", "M"],
    ["Material restrictions", "R"],
    ["Statoil", "S"],
    ["JQR", "X"],
]


//Table: IMIPAcode_QA2
var IMIPAcode_QA2 = [
    ["QA2", "code"],
    ["No specific QA 2", "A"],
    ["PED", "C"],
    ["TR CU 032/2013", "D"],
    ["NACE MR-01-75 / ISO 15156", "E"],
    ["API6A", "F"],
    ["ASME B16.34 special class", "G"],
    ["Norsok", "H"],
    ["IBR", "I"],
    ["JIS", "J"],
    ["EN 10204 2.2 Certificate", "K"],
    ["EN 10204 3.1 Cert/ASME CMTR", "L"],
    ["EN 10204 3.2 Certificate", "M"],
    ["Material restrictions", "R"],
    ["Special requirements", "X"],
]


//Table: IMIPAcode_plugType
var IMIPAcode_plugType = [
    ["plugType", "code"],
    ["Unbalanced", "U"],
]


//Table: IMIPAcode_trimType 
var IMIPAcode_trimType = [
    ["trimType ", "code"],
    ["Not Applicable", "0"],
    ["1-stage DHC", "C"],
]


//Table: IMIPAcode_stroke
var IMIPAcode_stroke = [
    ["stroke", "code"],
    ["50 mm", "A"],
]


//Table: IMIPAcode_stemDia
var IMIPAcode_stemDia = [
    ["stemDia", "code"],
    ["72", "1"],
]


//Table: IMIPAcode_stemConnector
var IMIPAcode_stemConnector = [
    ["stemConnector", "code"],
    ["Threaded", "1"],
]


//Table: IMIPAcode_bntConn
var IMIPAcode_bntConn = [
    ["bntConn", "code"],
    ["Bolted", "B"],
]


//Table: IMIPAcode_bodyAssmMat
var IMIPAcode_bodyAssyMat = [
    ["bodyAssyMat", "code"],
    ["Standard", "1"],
]


//Table: IMIPAcode_packingMat
var IMIPAcode_packingMat = [
    ["packingMat", "code"],
    ["Garlock EVSP 9000", "1"],
]


//Table: IMIPAcode_flowChar
var IMIPAcode_flowChar = [
    ["flowChar", "code"],
    ["Linear", "L"],
]


//Table: IMIPAcode_pceMat
var IMIPAcode_pceMat = [
    ["pceMat", "code"],
    ["Not Applicable", "0"],
    ["X10CrMoVNb9-1", "C"],
]


//Table: IMIPAcode_cvTest
var IMIPAcode_cvTest = [
    ["cvTest", "code"],
    ["Not Applicable", "0"],
    ["Required (Whole Assembly)", "1"],
    ["Required (Control Element Only)", "2"],
    ["Required (Control Element Only - Partial)", "3"],
]


//Table: IMIPAcode_actType
var IMIPAcode_actType = [
    ["actType", "code"],
    ["Manual", "M"],
]


//Table: IMIPAcode_actSize
var IMIPAcode_actModel = [
    ["actModel", "code"],
    ["VHB HW", "1"],
    ["VHBS HW", "2"],
]








function PCI_prefix(codeJSON) { let codeObj = JSON.parse(codeJSON); let output = codeObj.prefixCode; return output }
function PCI_body(codeJSON) { var codeObj = JSON.parse(codeJSON); var output = codeObj.bodyCode; return output }
function PCI_bodyAssy(codeJSON) { var codeObj = JSON.parse(codeJSON); var output = codeObj.bodyAssyCode; return output }
function PCI_ce(codeJSON) { var codeObj = JSON.parse(codeJSON); var output = codeObj.ceCode; return output }
function PCI_act(codeJSON) { var codeObj = JSON.parse(codeJSON); var output = codeObj.actCode; return output }

