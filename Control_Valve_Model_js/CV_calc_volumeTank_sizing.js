/// <reference path="../global_references.js" />
// @ts-nocheck
function volumetanksize(VTsize_opt, press_VT_initial, inputJSON, vdinJSON, actsizeoutJSON, actinputJSON, gasProcess) {
    var inputObj = JSON.parse(inputJSON)
    var vdinObj = JSON.parse(vdinJSON)
    var actsizeoutObj = JSON.parse(actsizeoutJSON)
    var actinputObj = JSON.parse(actinputJSON)

    var unit_press_act = inputObj.unitpressact;
    var plugstroke = vdinObj.plugstroke / 1000;		              // stroke in inches     
    var ftlrunning = actsizeoutObj.ftlrunning;
    var ftcrunning = actsizeoutObj.ftcrunning;
    var A = actinputObj.actareain2;
    var Vi = actinputObj.actinvolin3;
    var Vo = actinputObj.actoutvolin3;
    var volumeTank_size = 923                                     // volume in cubic inch (4 US gallon as default)
    var VCO = Vi + A * plugstroke                                 // Volume consumption for open
    var VCC = Vo                                                  // Volume consumption for close
    var PRO = Math.abs(ftlrunning * 1.1) / A + 14.7               // Minimum required system pressure to open, press in psiA
    var PRC = Math.abs(ftcrunning * 1.1) / A + 14.7               // Minimum required system pressure to close, press in psiA
    var PFSO = 0                                                  // Final system pressure with starting open
    var PFSC = 0                                                  // Final system pressure with starting close
    var NofStroke = VTsize_opt                                    // Required number of stroke for sizing
    var Nodd = Math.ceil(NofStroke / 2)	                          // Total number of odd-numbered strokes
    var Neven = Math.floor(NofStroke / 2)	                      // Total number of even-numbered strokes
    var PRM_open = (NofStroke % 2 == 0) ? PRC : PRO
    var PRM_close = (NofStroke % 2 == 0) ? PRO : PRC
    var countNO = 0
    press_VT_initial = unitconvert("pressure", press_VT_initial, unit_press_act, 53)	// press in psiA
    var CpRatio = (gasProcess == "Isothermal") ? 1 : 1.4                                  // Specific Heat Ratio (Isothermal: 1, Adiabatic: 1.4)

    for (var i = 0; i < 1000; i++) {
        countNO = countNO + 1
        volumeTank_size = volumeTank_size + 231;              // Adding 1 gallon 
        PFSO = press_VT_initial * Math.pow(volumeTank_size, NofStroke * CpRatio) / Math.pow(volumeTank_size + VCO, Nodd * CpRatio) / Math.pow(volumeTank_size + VCC, Neven * CpRatio);
        PFSC = press_VT_initial * Math.pow(volumeTank_size, NofStroke * CpRatio) / Math.pow(volumeTank_size + VCO, Neven * CpRatio) / Math.pow(volumeTank_size + VCC, Nodd * CpRatio);
        if (PFSO >= PRM_open && PFSC >= PRM_close) { break; };
    }
    volumeTank_size = Math.ceil(unitconvert("volume", volumeTank_size, 99, 101))        // Convert Volume from cubic inch to US gallon

    if (PRM_open >= press_VT_initial || PRM_close >= press_VT_initial) { volumeTank_size = "Not enough charged pressure!" }

    return volumeTank_size
}

// ---- Volume tank model Selection based on calculated volume ----
function volumetankModel(reqVolume) {
    let tankModel = "KRR 120G_H"
    let volumeTankList = [
        [20, "KRR 20G_H"],
        [30, "KRR 30G_H"],
        [60, "KRR 60G_H"],
        [120, "KRR 120G_H"]
    ]

    for (var i = 0; i < volumeTankList.length; i++) {
        if (reqVolume <= volumeTankList[i][0]) { tankModel = volumeTankList[i][1]; break; }
    }
    return tankModel
}