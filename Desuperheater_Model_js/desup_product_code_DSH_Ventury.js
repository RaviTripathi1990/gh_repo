// --Last Update: 02-09-2026
//--by Who : Ravi Tripathi
//---Defines Product Codes for Probe Style desuperheater Products--------------
//---Applies to: AB5600,AB5710,AB5900

function productCode_DSVentury(productCat, model, desCode, steamConnSize, steamConnType, steamConnRating, wtrConnSize, wtrConnType, wtrConnRating, bdyMat, seatDia, injHoleType, injHoleDia, injHoleQty, mixChamrMat, plugMat, plugStprMat, seatRingMat, springMat, wtrFlngMat, wtrPipeMat) {

    var prefixCode = ""; var bodyCode = ""; var bodyAssyCode = ""; var ceCode = ""; var actCode = ""; var schemCode = ""; var dsCode = "";

    var pxc1 = ""; var pxc2 = ""; var pxc3 = ""; var pxc4 = ""; var pxc5 = "";



    var acc7 = "X"; var acc8 = "XX"; var acc9 = "X"; var acc10 = "X"; var acc11 = "X";
    var acc12 = "X"; var acc13 = "X"; var acc14 = "X"; var acc15 = "XX"; var acc16 = "X";
    var acc17 = "X"; var acc18 = "X"; var acc19 = "X"; var acc20 = "-"; var acc21 = "A"; var acc22 = "A";

    var csc7 = "XX"; var csc8 = "X"; var csc9 = "X"; var csc10 = "X"; var csc11 = "X";
    var csc12 = "X"; var csc13 = "XX"; var csc14 = "X"; var csc15 = "XX"; var csc16 = "X";
    var csc17 = "X"; var csc18 = "X"; var csc19 = "X"; var csc20 = "X"; var csc21 = "X";
    var csc22 = "X"; var csc23 = "X"; var csc24 = "X"; var csc25 = "X"; var csc26 = "X";
    var csc27 = "X"; var csc28 = "X"; var csc29 = "X"; var csc30 = "-"; var csc31 = "A";
    var csc32 = "A";

    var dsc7 = "X"; var dsc8 = "X"; var dsc9 = "X"; var dsc10 = "X"; var dsc11 = "X";
    var dsc12 = "X"; var dsc13 = "X"; var dsc14 = "X"; var dsc15 = "X"; var dsc16 = "X";
    var dsc17 = "-"; var dsc18 = "X"; var dsc19 = "X"; var dsc20 = "X"; var dsc21 = "XX";
    var dsc22 = "X"; var dsc23 = "-"; var dsc24 = "X"; var dsc25 = "X"; var dsc26 = "X";
    var dsc27 = "X"; var dsc28 = "X"; var dsc29 = "X"; var dsc30 = "X"; var dsc31 = "-";
    var dsc32 = "A"; var dsc33 = "A"



    if (model == "AB5600" || model == "AB5710" || model == "AB5900") {

        //--Prefix Code-----------------------------		
        pxc1 = "D"; pxc2 = "A";	pxc4 = "D";
        pxc3 = (productCodeLookup(DSVNTRYcode_productLine, model, "code") == "mmmm") ? pxc3 : productCodeLookup(DSVNTRYcode_productLine, model, "code")

        prefixCode = pxc1.concat(pxc2, pxc3, pxc4)



        //----Desuperheater Code--------------------
        dsc7 = (productCodeLookup(DSVNTRYcode_designCode, desCode, "code") == "mmmm") ? dsc7 : productCodeLookup(DSVNTRYcode_designCode, desCode, "code")
        dsc8 = (productCodeLookup(DSVNTRYcode_steamConnSize, steamConnSize, "code") == "mmmm") ? dsc8 : productCodeLookup(DSVNTRYcode_steamConnSize, steamConnSize, "code")
        //dsc9 = (productCodeLookup(DSVNTRYcode_steamConnType, steamConnType, "code") == "mmmm") ? dsc9 : productCodeLookup(DSVNTRYcode_steamConnType, steamConnType, "code")



        if (desCode == "ASME" && steamConnType == "RF Flange") { dsc9 = "F" }
        if (desCode == "ASME" && steamConnType == "RJ Flange") { dsc9 = "J" }
        if (desCode == "JIS" && steamConnType == "RF Flange") { dsc9 = "L" }
        if (desCode == "JIS" && steamConnType == "FF Flange") { dsc9 = "M" }
        if (desCode == "JPI" && steamConnType == "RF Flange") { dsc9 = "N" }
        if (desCode == "JPI" && steamConnType == "RJ Flange") { dsc9 = "P" }



        dsc10 = (productCodeLookup(DSVNTRYcode_steamConnRating, steamConnRating, "code") == "mmmm") ? dsc10 : productCodeLookup(DSVNTRYcode_steamConnRating, steamConnRating, "code")

        dsc11 = dsc9;
        dsc12 = dsc10;

        dsc13 = (productCodeLookup(DSVNTRYcode_wtrConnSize, wtrConnSize, "code") == "mmmm") ? dsc13 : productCodeLookup(DSVNTRYcode_wtrConnSize, wtrConnSize, "code")
        //dsc14 = (productCodeLookup(DSVNTRYcode_wtrConnType, wtrConnType, "code") == "mmmm") ? dsc14 : productCodeLookup(DSVNTRYcode_wtrConnType, wtrConnType, "code")

        if (desCode == "ASME" && wtrConnType == "RF Flange") { dsc14 = "F" }
        if (desCode == "ASME" && wtrConnType == "RJ Flange") { dsc14 = "J" }
        if (desCode == "JIS" && wtrConnType == "RF Flange") { dsc14 = "L" }
        if (desCode == "JIS" && wtrConnType == "FF Flange") { dsc14 = "M" }
        if (desCode == "JPI" && wtrConnType == "RF Flange") { dsc14 = "N" }
        if (desCode == "JPI" && wtrConnType == "RJ Flange") { dsc14 = "P" }
        if (wtrConnType == "Buttweld") { dsc14 = "B" }



        dsc15 = (productCodeLookup(DSVNTRYcode_wtrConnRating, wtrConnRating, "code") == "mmmm") ? dsc15 : productCodeLookup(DSVNTRYcode_wtrConnRating, wtrConnRating, "code")

        dsc16 = (productCodeLookup(DSVNTRYcode_bodyMat, bdyMat, "code") == "mmmm") ? dsc16 : productCodeLookup(DSVNTRYcode_bodyMat, bdyMat, "code")
        dsc17 = "-";

        dsc18 = (productCodeLookup(DSVNTRYcode_seatDia, seatDia, "code") == "mmmm") ? dsc18 : productCodeLookup(DSVNTRYcode_seatDia, seatDia, "code")
        dsc19 = (productCodeLookup(DSVNTRYcode_injHoleType, injHoleType, "code") == "mmmm") ? dsc19 : productCodeLookup(DSVNTRYcode_injHoleType, injHoleType, "code")

        dsc20 = (productCodeLookup(DSVNTRYcode_injHoleDia, injHoleDia, "code") == "mmmm") ? dsc20 : productCodeLookup(DSVNTRYcode_injHoleDia, injHoleDia, "code")
        
        injHoleQty=(model == "AB5900")?"Not Applicable":productCodeLookup(DSVNTRYcode_steamConnSize_vs_injHoleQty_mapTable, steamConnSize, "injHoleQty")
        dsc21 = (productCodeLookup(DSVNTRYcode_injHoleQty, injHoleQty, "code") == "mmmm") ? dsc21 : productCodeLookup(DSVNTRYcode_injHoleQty, injHoleQty, "code")

        //dsc22  is part of dsc21

        dsc23 = "-"

        dsc24 = (productCodeLookup(DSVNTRYcode_mixChamrMat, mixChamrMat, "code") == "mmmm") ? dsc24 : productCodeLookup(DSVNTRYcode_mixChamrMat, mixChamrMat, "code")

        dsc25 = (productCodeLookup(DSVNTRYcode_plugMat, plugMat, "code") == "mmmm") ? dsc25 : productCodeLookup(DSVNTRYcode_plugMat, plugMat, "code")
        dsc26 = (productCodeLookup(DSVNTRYcode_plugStprMat, plugStprMat, "code") == "mmmm") ? dsc26 : productCodeLookup(DSVNTRYcode_plugStprMat, plugStprMat, "code")

        dsc27 = (productCodeLookup(DSVNTRYcode_seatRingMat, seatRingMat, "code") == "mmmm") ? dsc27 : productCodeLookup(DSVNTRYcode_seatRingMat, seatRingMat, "code")

        dsc28 = (productCodeLookup(DSVNTRYcode_springMat, springMat, "code") == "mmmm") ? dsc28 : productCodeLookup(DSVNTRYcode_springMat, springMat, "code")
        dsc29 = (productCodeLookup(DSVNTRYcode_wtrFlngMat, wtrFlngMat, "code") == "mmmm") ? dsc29 : productCodeLookup(DSVNTRYcode_wtrFlngMat, wtrFlngMat, "code")
        dsc30 = (productCodeLookup(DSVNTRYcode_wtrPipeMat, wtrPipeMat, "code") == "mmmm") ? dsc30 : productCodeLookup(DSVNTRYcode_wtrPipeMat, wtrPipeMat, "code")


        dsCode = prefixCode.concat("-", dsc7, dsc8, dsc9, dsc10, dsc11, dsc12, dsc13, dsc14, dsc15, dsc16, dsc17, dsc18, dsc19, dsc20, dsc21, dsc23, dsc24, dsc25, dsc26, dsc27, dsc28, dsc29, dsc30, dsc31, dsc32, dsc33)


    }
    else {

    }

    //======OutputJSON===========================

    var codeObj = {
        prefixCode: prefixCode, dsCode: dsCode, bodyCode: bodyCode, bodyAssyCode: bodyAssyCode, ceCode: ceCode, actCode: actCode, schemCode: schemCode
    }
    var codeJSON = "";
    codeJSON = JSON.stringify(codeObj);
    return codeJSON;


}


//----ABJ Desup Ventury Style PRODUCT CODE TABLES


//Table: DSVNTRYcode_productLine
var DSVNTRYcode_productLine = [
    ["model", "code"],
    ["AB5100", "21"],
    ["AB5110", "22"],
    ["AB5600", "23"],
    ["AB5710", "24"],
    ["AB5900", "25"],
    ["AB6301", "31"],
    ["AB6350", "32"],
    ["AB6500", "33"],
]


//Table: DSVNTRYcode_designCode
var DSVNTRYcode_designCode = [
    ["designCode", "code"],
    ["ASME", "1"],
    ["ASME B31.1", "1"],
    ["ASME VIII Div 1", "2"],
    ["JIS", "3"],
]


//Table: DSVNTRYcode_steamConnSize
var DSVNTRYcode_steamConnSize = [
    ["steamConnSize", "code"],
    ["2 in", "A"],
    ["3 in", "B"],
    ["4 in", "C"],
    ["6 in", "D"],
    ["8 in", "E"],
    ["10 in", "F"],
    ["12 in", "G"],
    ["14 in", "H"],
    ["16 in", "J"],
    ["18 in", "K"],
    ["20 in", "L"],
    ["24 in", "M"],
]


//Table: DSVNTRYcode_steamConnType
var DSVNTRYcode_steamConnType = [
    ["steamConnType", "code"],
    ["RF Flange (ASME)", "F"],
    ["RTJ Flange (ASME)", "J"],
    ["RF Flange (JIS)", "L"],
    ["FF Flange (JIS)", "M"],
    ["RF Flange (JPI)", "N"],
    ["RTJ Flange (JPI)", "P"],
]


//Table: DSVNTRYcode_steamConnRating
var DSVNTRYcode_steamConnRating = [
    ["steamConnRating", "code"],
    ["ANSI 150", "1"],
    ["ANSI 300", "2"],
    ["ANSI 400", "3"],
    ["ANSI 600", "4"],
    ["ANSI 900", "5"],
    ["ANSI 1500", "6"],
    ["JIS 10K", "A"],
    ["JIS 20K", "B"],
    ["JIS 30K", "C"],
    ["JIS 40K", "D"],
    ["JIS 63K", "E"],
]


//Table: DSVNTRYcode_wtrConnSize
var DSVNTRYcode_wtrConnSize = [
    ["wtrConnSize", "code"],
    ["3/4 in", "A"],
    ["1 in", "B"],
    ["1 1/2 in", "C"],
    ["2 in", "D"],
    ["2 1/2 in", "E"],
    ["3 in", "F"],
]


//Table: DSVNTRYcode_wtrConnType
var DSVNTRYcode_wtrConnType = [
    ["wtrConnType", "code"],
    ["RF Flange (ASME)", "F"],
    ["RTJ Flange (ASME)", "J"],
    ["RF Flange (JIS)", "L"],
    ["FF Flange (JIS)", "M"],
    ["RF Flange (JPI)", "N"],
    ["RTJ Flange (JPI)", "P"],
    ["Buttweld", "B"],
]


//Table: DSVNTRYcode_wtrConnRating
var DSVNTRYcode_wtrConnRating = [
    ["wtrConnRating", "code"],
    ["ANSI 150", "1"],
    ["ANSI 300", "2"],
    ["ANSI 400", "3"],
    ["ANSI 600", "4"],
    ["ANSI 900", "5"],
    ["ANSI 1500", "6"],
    ["JIS 10K", "A"],
    ["JIS 20K", "B"],
    ["JIS 30K", "C"],
    ["JIS 40K", "D"],
    ["JIS 63K", "E"],
]


//Table: DSVNTRYcode_bodyMat
var DSVNTRYcode_bodyMat = [
    ["bodyMat", "code"],
    ["ASTM A216 WCB", "A"],
    ["ASTM A217 WC6", "B"],
    ["ASTM A217 WC9", "C"],
    ["ASME SA216 WCB", "D"],
    ["ASME SA217 WC6", "E"],
    ["ASME SA217 WC9", "F"],
    ["JIS SCPH2", "G"],
    ["JIS SCPH21", "H"],
    ["JIS SCPH32", "J"],
]


//Table: DSVNTRYcode_seatDia
var DSVNTRYcode_seatDia = [
    ["seatDia", "code"],
    ["34.0 mm", "A"],
    ["43.0 mm", "B"],
    ["55.0 mm", "C"],
    ["66.5 mm", "D"],
    ["74.0 mm", "E"],
    ["98.5 mm", "F"],
    ["120.0 mm", "G"],
    ["123.0 mm", "H"],
    ["133.5 mm", "I"],
    ["168.0 mm", "J"],
    ["168.3 mm", "K"],
    ["178.0 mm", "L"],
    ["209.0 mm", "M"],
    ["218.0 mm", "N"],
    ["235.0 mm", "O"],
    ["260.5 mm", "P"],
    ["279.5 mm", "Q"],
    ["330.0 mm", "R"],
    ["456.0 mm", "S"],
    ["548.0 mm", "T"],
]


//Table: DSVNTRYcode_injHoleDia
var DSVNTRYcode_injHoleDia = [
    ["injHoleDia", "code"],
    ["2.5 mm", "A"],
    ["3.0 mm", "B"],
    ["3.5 mm", "C"],
    ["4.0 mm", "D"],
    ["5.0 mm", "E"],
    ["6.0 mm", "F"],
    ["7.0 mm", "G"],
    ["8.0 mm", "H"],
    ["9.0 mm", "I"],
    ["10.0 mm", "J"],
    ["11.0 mm", "K"],
    ["Not Applicable", "Y"],
]


//Table: DSVNTRYcode_injHoleType
var DSVNTRYcode_injHoleType = [
    ["injHoleType", "code"],
    ["Integral Seat Type", "I"],
    ["Distribution Plate Type", "D"],
]

//Table: DSVNTRYcode_steamConnSize
var DSVNTRYcode_steamConnSize_vs_injHoleQty_mapTable = [
    ["steamConnSize", "injHoleQty"],
    ["2 in", "06"],
    ["3 in", "06"],
    ["4 in", "08"],
    ["6 in", "12"],
    ["8 in", "12"],
    ["10 in", "12"],
    ["12 in", "12"],
    ["14 in", "12"],
    ["16 in", "12"],
    ["18 in", "16"],
    ["20 in", "16"],
    ["24 in", "16"],
    ["30 in", "16"],
]

//Table: DSVNTRYcode_injHoleQty
var DSVNTRYcode_injHoleQty = [
    ["injHoleQty", "code"],
    ["06", "06"],
    ["08", "08"],
    ["12", "12"],
    ["16", "16"],
    ["Not Applicable", "YY"],
]


//Table: DSVNTRYcode_mixChamrMat
var DSVNTRYcode_mixChamrMat = [
    ["mixChamrMat", "code"],
    ["ASTM A216 WCB", "A"],
    ["ASTM A217 WC6", "B"],
    ["ASTM A217 WC9", "C"],
    ["ASME SA216 WCB", "D"],
    ["ASME SA217 WC6", "E"],
    ["ASME SA217 WC9", "F"],
    ["JIS SCPH2", "G"],
    ["JIS SCPH21", "H"],
    ["JIS SCPH32", "J"],
    ["Not Applicable", "Y"],
]


//Table: DSVNTRYcode_plugMat
var DSVNTRYcode_plugMat = [
    ["plugMat", "code"],
    ["A182 F11", "A"],
    ["A182 F22", "B"],
    ["A217 WC6", "C"],
]


//Table: DSVNTRYcode_plugStprMat
var DSVNTRYcode_plugStprMat = [
    ["plugStprMat", "code"],
    ["A182 F11", "A"],
    ["A182 F22", "B"],
    ["SB410", "C"],
    ["Not Applicable", "Y"],
]


//Table: DSVNTRYcode_seatRingMat
var DSVNTRYcode_seatRingMat = [
    ["seatRingMat", "code"],
    ["A182 F11", "A"],
    ["A182 F22", "B"],
    ["JIS S25C", "C"],
]


//Table: DSVNTRYcode_springMat
var DSVNTRYcode_springMat = [
    ["springMat", "code"],
    ["A638 660 (eq.)", "A"],
    ["A286", "B"],
]


//Table: DSVNTRYcode_wtrFlngMat
var DSVNTRYcode_wtrFlngMat = [
    ["wtrFlngMat", "code"],
    ["A105", "A"],
    ["A182 F11", "B"],
    ["A182 F91", "C"],
    ["Not Applicable", "Y"],
]


//Table: DSVNTRYcode_wtrPipeMat
var DSVNTRYcode_wtrPipeMat = [
    ["wtrPipeMat", "code"],
    ["A182 F11", "A"],
    ["JIS G3456 STPT370", "B"],
    ["JIS G3458 STPA23", "C"],
    ["Not Applicable", "Y"],
]


//Table: DSVNTRYcode_QA1
var DSVNTRYcode_QA1 = [
    ["QA1", "code"],
    ["No specific QA", "A"],
    ["Material Std Specification", "B"],
    ["JIS", "J"],
    ["JQR", "X"],
]


//Table: DSVNTRYcode_QA2
var DSVNTRYcode_QA2 = [
    ["QA2", "code"],
    ["No specific QA 2", "A"],
    ["JIS", "J"],
    ["Special requirements", "X"],
]





function PCDSVEN_prefix(codeJSON) { let codeObj = JSON.parse(codeJSON); let output = codeObj.prefixCode; return output }
function PCDSVEN_desup(codeJSON) { var codeObj = JSON.parse(codeJSON); var output = codeObj.dsCode; return output }



