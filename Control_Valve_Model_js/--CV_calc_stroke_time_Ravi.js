/// <reference path="../global_references.js" />
// @ts-nocheck
//----------------STROKE TIME CALCULATIONS--------------------------------------------
function stroketime(actType, inputJSON, actdetailJSON, actreqJSON, actinputJSON, actratingJSON, scheminputJSON) {
    var stroketimeJSON = ""

    var inputObj = JSON.parse(inputJSON)
    var actdetailObj = JSON.parse(actdetailJSON)
    var actreqObj = JSON.parse(actreqJSON)
    var actinputObj = JSON.parse(actinputJSON)
    var actratingObj = JSON.parse(actratingJSON)
    var scheminputObj = JSON.parse(scheminputJSON)

    //---Extract all Attributes from JSON strings-----

    var unit_press_act = inputObj.unitpressact;

    var model = actdetailObj.model; var flowdir = actdetailObj.flowdir;
    var seatleak = actdetailObj.seatleak; var plugtype = actdetailObj.plugtype;
    var plugseatdia = actdetailObj.plugseatdia; var plugsealdia = actdetailObj.plugsealdia;
    var plugstepdia = actdetailObj.plugstepdia; var plugweight = actdetailObj.plugweight;
    var plugstroke = actdetailObj.plugstroke; var stemdia = actdetailObj.stemdia;
    var plugsealtype = actdetailObj.plugsealtype; var plugseallength = actdetailObj.plugseallength;
    var plugsealcof = actdetailObj.plugsealcof; var packingtype = actdetailObj.packingtype;
    var packinglength = actdetailObj.packinglength; var packingmaterial = actdetailObj.packingmaterial;
    var packingcof = actdetailObj.packingcof; var unitplugassy_length = actdetailObj.unitplugassy_length;
    var unitplugassy_weight = actdetailObj.unitplugassy_weight; var unitbodyassy_length = actdetailObj.unitbodyassy_length;

    var ftcseat = actreqObj.ftcseat; var ftcrunning = actreqObj.ftcrunning;
    var ftlseat = actreqObj.ftlseat; var ftlrunning = actreqObj.ftlrunning;
    var plugfricmax = actreqObj.plugfricmax; var packfricmax = actreqObj.packfricmax;
    var hydrunmax = actreqObj.hydrunmax; var hydrunmin = actreqObj.hydrunmin;

    var press_sup_max = actinputObj.presssupmax; var press_sup_min = actinputObj.presssupmin;
    var press_set_min = actinputObj.presssetmin;
    var sizing_opt = actinputObj.sizingopt; var press_shut_in = actinputObj.pressshutoffin;
    var press_shut_out = actinputObj.pressshutoffout; var safefac_opt = actinputObj.safefacopt;
    var safetyfactor = actinputObj.safetyfactor; var acttype = actinputObj.acttype;
    var actmodel = actinputObj.actmodel; var actareain2 = actinputObj.actareain2;
    var actinvolin3 = actinputObj.actinvolin3; var actoutvolin3 = actinputObj.actoutvolin3;
    var actaction = actinputObj.actaction; var actstrokein1000 = actinputObj.actstrokein1000;
    var failsprings = actinputObj.failsprings; var springdir = actinputObj.springdir;
    var springdef = actinputObj.springdef; var springpack = actinputObj.springpack;
    var springinstload = actinputObj.springinstload; var springrate = actinputObj.springrate;
    var springP1 = actinputObj.springP1; var springP2 = actinputObj.springP2;
    var unit_act_length = actinputObj.unit_act_length; var unit_act_press = actinputObj.unit_act_press;
    var unit_act_force = actinputObj.unit_act_force; var unit_act_rate = actinputObj.unit_act_rate;

    var ftcseat = actratingObj.ftcseat; var ftcrunning = actratingObj.ftcrunning;
    var ftlseat = actratingObj.ftlseat; var ftlrunning = actratingObj.ftlrunning;
    var thrusttoseat = actratingObj.thrusttoseat; var springpreload = actratingObj.springpreload;
    var springcompload = actratingObj.springcompload; var springrateA = actratingObj.springrate;
    var reqactarea_ftcseat = actratingObj.reqactarea_ftcseat; var reqactarea_ftcrunning = actratingObj.reqactarea_ftcrunning;
    var reqactarea_ftlseat = actratingObj.reqactarea_ftlseat; var reqactarea_ftlrunning = actratingObj.reqactarea_ftlrunning;
    var reqactarea_shutoff = actratingObj.reqactarea_shutoff; var reqactarea = actratingObj.reqactarea;
    var availactforce_ftcseat = actratingObj.availactforce_ftcseat; var availactforce_ftcrunning = actratingObj.availactforce_ftcrunning;
    var availactforce_ftlseat = actratingObj.availactforce_ftlseat; var availactforce_ftlrunning = actratingObj.availactforce_ftlrunning;
    var availactforce_shutoff = actratingObj.availactforce_shutoff; var check_ftcseat = actratingObj.check_ftcseat;
    var check_ftcrunning = actratingObj.check_ftcrunning; var check_ftlseat = actratingObj.check_ftlseat;
    var check_ftlrunning = actratingObj.check_ftlrunning; var check_shutoff = actratingObj.check_shutoff;
    var check_actsize = actratingObj.check_actsize; var warn_combo = actratingObj.warn_combo;

    var modfeedCv = scheminputObj.modfeedCv; var modexhCv = scheminputObj.modexhCv; var tripfeedCv = scheminputObj.tripfeedCv;
    var tripexhCv = scheminputObj.tripexhCv; var tripfeedCvCL = scheminputObj.tripfeedCvCL; var tripexhCvCL = scheminputObj.tripexhCvCL; var strokemodopen = scheminputObj.strokemodopen; var strokemodclose = scheminputObj.strokemodclose;
    var stroketripopen = scheminputObj.stroketripopen; var stroketripclose = scheminputObj.stroketripclose; var actsvctype = scheminputObj.actsvctype;
    var failmodesupply = scheminputObj.failmodesupply;
    var modfeedCv_CL = scheminputObj.modfeedCv_CL; var modexhCv_CL = scheminputObj.modexhCv_CL;

    //----Define stroke time variables-----

    var time_modopen = 0; var time_modclose = 0; var time_tripopen = 0; var time_tripclose = 0;
    var dead_modopen = 0; var dead_modclose = 0; var dead_tripopen = 0; var dead_tripclose = 0;
    var check_modopen = "Yes"; var check_modclose = "Yes"; var check_tripopen = "Yes"; var check_tripclose = "Yes";
    var warn_modopen = ""; var warn_modclose = ""; var warn_tripopen = ""; var warn_tripclose = "";

    if (actType == "Pneumatic") {

        if (check_actsize != 0) {

            var AT = 0							// 	Actuator type  1 = Standard (without Spring), 2 = Standard (with Spring), 3 = MSD III, 4 = SC/V (without spring)
            // 	5 = SC/V (with spring), 6 = HE (without spring), 7 = HE (with spring), 8 = SP (without spring), 9 = SP (with springs)
            // 10 = other type of actuator
            var deadtime_MSD = 0                // Intrinsic dead time for MSD-III actuator 

            if (actmodel == "MSD-III") { AT = 3, deadtime_MSD = 0.5 }
            else if (actmodel == "CCI") { if (failsprings == "No") { AT = 1 } else { AT = 2 } }
            else if (actmodel == "SC/V" || actmodel == "SCV" || actmodel == "SCVM") { if (failsprings == "No") { AT = 4 } else { AT = 5 } }
            else if (actmodel == "HE") { if (failsprings == "No") { AT = 6 } else { AT = 7 } }
            else if (actmodel == "SP") { if (failsprings == "No") { AT = 8 } else { AT = 9 } }
            else { AT = 10 }

            var ASM = 0							// Spring Mode (0 = No Spring, 1 = Spring Close, 2 = Spring Open) 

            if (failsprings == "No") { ASM = 0 } else { if (failmodesupply == "Open") { ASM = 2 } else if (failmodesupply == "Close") { ASM = 1 } else { ASM = 0 } }

            var Stk = plugstroke / 1000			// Required stroke (in inches)			
            var aStk = actstrokein1000 / 1000		// Available actuator stroke (in inches)

            var Wp = 0								// Plug weight (converted to lbs)
            var Ps = 0								// Min air supply pressure (converted to psiA)

            Wp = unitconvert("weight", plugweight, unitindex(unitplugassy_weight), 105)

            if (AT == 3) { Ps = unitconvert("pressure", press_set_min, unit_press_act, 53) }
            else { Ps = unitconvert("pressure", press_sup_max, unit_press_act, 53) }

            var k = 0								// Spring Rate (in lbf/in)
            var FSI = 0							// Spring preload (in lbf)

            if (springdef != "None") { k = springrateA; FSI = springpreload } else { k = 0; FSI = 0 }

            var SD = 0 								// 	Stroke Option - Applies to both Mod and Trip; 1 = Open, -1 = Close, 0 = In Place 
            var CVIi = 0							// 	Schematic Feed capacity (converted to Cv)
            var CVOi = 0							// 	Schematic Exhaust capacity (converted to Cv)
            var Hrun = 0.0							// 	Hydraulic Running Force (convered to lbf)
            var Frun = 0							//  Dynamic friction (packing friction + bal seal friction) (converted to lbf)
            var covfactor = 1.3                     //  Friction Conversion Factor (Static to Dynamic)     

            if (actmodel == "MSD-III") { covfactor = 1.5 }   // This exception is intended to resolve errors that occur when the friction force is close to the actuator spring force. 
            // When applying 1.5, the calculation is about 5% faster, but 0.5 sec adder for MSD-III can cover this difference.                                                   
            Frun = (plugfricmax + packfricmax) / covfactor

            //---Modulating Open---
            SD = 1
            CVIi = modfeedCv
            CVOi = modexhCv
            if (flowdir = "Flow to Open (UTP)") { Hrun = hydrunmin } else { Hrun = hydrunmax }
            time_modopen = roundDyn(StrokeValve(SD, CVIi, CVOi, Hrun, AT, Stk, actareain2, actoutvolin3, actinvolin3, ASM, Wp, Ps, k, FSI, Frun, "FullTime")) + deadtime_MSD
            dead_modopen = roundDyn(StrokeValve(SD, CVIi, CVOi, Hrun, AT, Stk, actareain2, actoutvolin3, actinvolin3, ASM, Wp, Ps, k, FSI, Frun, "DeadTime"))

            switch (strokemodopen) {
                case "<0.5": if (time_modopen > 0.5) { check_modopen = "No" }; break;
                case "<1": if (time_modopen >= 1) { check_modopen = "No" }; break;
                case "<2": if (time_modopen >= 2) { check_modopen = "No" }; break;
                case "<3": if (time_modopen >= 3) { check_modopen = "No" }; break;
                case "<4": if (time_modopen >= 4) { check_modopen = "No" }; break;
                case "<5": if (time_modopen >= 5) { check_modopen = "No" }; break;
                case "<6": if (time_modopen >= 6) { check_modopen = "No" }; break;
                case "<7": if (time_modopen >= 7) { check_modopen = "No" }; break;
                case "<8": if (time_modopen >= 8) { check_modopen = "No" }; break;
                case "<9": if (time_modopen >= 9) { check_modopen = "No" }; break;
                case "<10": if (time_modopen >= 10) { check_modopen = "No" }; break;
                case "<15": if (time_modopen >= 15) { check_modopen = "No" }; break;
                case "<20": if (time_modopen >= 20) { check_modopen = "No" }; break;
                case "<30": if (time_modopen >= 30) { check_modopen = "No" }; break;
                case "<60": if (time_modopen >= 60) { check_modopen = "No" }; break;
                case "Factory Standard": check_modopen = "Yes"; break;
                case "NA": check_modopen = "Yes"; break;
            }

            //---Modulating Close---
            SD = -1
            CVIi = modfeedCv_CL
            CVOi = modexhCv_CL
            if (flowdir = "Flow to Open (UTP)") { Hrun = hydrunmax } else { Hrun = hydrunmin }
            time_modclose = roundDyn(StrokeValve(SD, CVIi, CVOi, Hrun, AT, Stk, actareain2, actoutvolin3, actinvolin3, ASM, Wp, Ps, k, FSI, Frun, "FullTime")) + deadtime_MSD
            dead_modclose = roundDyn(StrokeValve(SD, CVIi, CVOi, Hrun, AT, Stk, actareain2, actoutvolin3, actinvolin3, ASM, Wp, Ps, k, FSI, Frun, "DeadTime"))

            switch (strokemodclose) {
                case "<0.5": if (time_modclose > 0.5) { check_modclose = "No" }; break;
                case "<1": if (time_modclose >= 1) { check_modclose = "No" }; break;
                case "<2": if (time_modclose >= 2) { check_modclose = "No" }; break;
                case "<3": if (time_modclose >= 3) { check_modclose = "No" }; break;
                case "<4": if (time_modclose >= 4) { check_modclose = "No" }; break;
                case "<5": if (time_modclose >= 5) { check_modclose = "No" }; break;
                case "<6": if (time_modclose >= 6) { check_modclose = "No" }; break;
                case "<7": if (time_modclose >= 7) { check_modclose = "No" }; break;
                case "<8": if (time_modclose >= 8) { check_modclose = "No" }; break;
                case "<9": if (time_modclose >= 9) { check_modclose = "No" }; break;
                case "<10": if (time_modclose >= 10) { check_modclose = "No" }; break;
                case "<15": if (time_modclose >= 15) { check_modclose = "No" }; break;
                case "<20": if (time_modclose >= 20) { check_modclose = "No" }; break;
                case "<30": if (time_modclose >= 30) { check_modclose = "No" }; break;
                case "<60": if (time_modclose >= 60) { check_modclose = "No" }; break;
                case "Factory Standard": check_modclose = "Yes"; break;
                case "NA": check_modclose = "Yes"; break;
            }

            //---Trip Open---
            SD = 1
            CVIi = tripfeedCv
            CVOi = tripexhCv
            if (flowdir = "Flow to Open (UTP)") { Hrun = hydrunmin } else { Hrun = hydrunmax }
            time_tripopen = roundDyn(StrokeValve(SD, CVIi, CVOi, Hrun, AT, Stk, actareain2, actoutvolin3, actinvolin3, ASM, Wp, Ps, k, FSI, Frun, "FullTime")) + deadtime_MSD
            dead_tripopen = roundDyn(StrokeValve(SD, CVIi, CVOi, Hrun, AT, Stk, actareain2, actoutvolin3, actinvolin3, ASM, Wp, Ps, k, FSI, Frun, "DeadTime"))

            switch (stroketripopen) {
                case "<0.5": if (time_tripopen > 0.5) { check_tripopen = "No" }; break;
                case "<1": if (time_tripopen >= 1) { check_tripopen = "No" }; break;
                case "<2": if (time_tripopen >= 2) { check_tripopen = "No" }; break;
                case "<3": if (time_tripopen >= 3) { check_tripopen = "No" }; break;
                case "<4": if (time_tripopen >= 4) { check_tripopen = "No" }; break;
                case "<5": if (time_tripopen >= 5) { check_tripopen = "No" }; break;
                case "<6": if (time_tripopen >= 6) { check_tripopen = "No" }; break;
                case "<7": if (time_tripopen >= 7) { check_tripopen = "No" }; break;
                case "<8": if (time_tripopen >= 8) { check_tripopen = "No" }; break;
                case "<9": if (time_tripopen >= 9) { check_tripopen = "No" }; break;
                case "<10": if (time_tripopen >= 10) { check_tripopen = "No" }; break;
                case "<15": if (time_tripopen >= 15) { check_tripopen = "No" }; break;
                case "<20": if (time_tripopen >= 20) { check_tripopen = "No" }; break;
                case "<30": if (time_tripopen >= 30) { check_tripopen = "No" }; break;
                case "<60": if (time_tripopen >= 60) { check_tripopen = "No" }; break;
                case "Factory Standard": check_tripopen = "Yes"; break;
                case "NA": check_tripopen = "Yes"; break;
            }

            //---Trip Close---
            SD = -1
            CVIi = tripfeedCvCL
            CVOi = tripexhCvCL
            if (flowdir = "Flow to Open (UTP)") { Hrun = hydrunmax } else { Hrun = hydrunmin }
            time_tripclose = roundDyn(StrokeValve(SD, CVIi, CVOi, Hrun, AT, Stk, actareain2, actoutvolin3, actinvolin3, ASM, Wp, Ps, k, FSI, Frun, "FullTime")) + deadtime_MSD
            dead_tripclose = roundDyn(StrokeValve(SD, CVIi, CVOi, Hrun, AT, Stk, actareain2, actoutvolin3, actinvolin3, ASM, Wp, Ps, k, FSI, Frun, "DeadTime"))

            switch (stroketripclose) {
                case "<0.5": if (time_tripclose > 0.5) { check_tripclose = "No" }; break;
                case "<1": if (time_tripclose >= 1) { check_tripclose = "No" }; break;
                case "<2": if (time_tripclose >= 2) { check_tripclose = "No" }; break;
                case "<3": if (time_tripclose >= 3) { check_tripclose = "No" }; break;
                case "<4": if (time_tripclose >= 4) { check_tripclose = "No" }; break;
                case "<5": if (time_tripclose >= 5) { check_tripclose = "No" }; break;
                case "<6": if (time_tripclose >= 6) { check_tripclose = "No" }; break;
                case "<7": if (time_tripclose >= 7) { check_tripclose = "No" }; break;
                case "<8": if (time_tripclose >= 8) { check_tripclose = "No" }; break;
                case "<9": if (time_tripclose >= 9) { check_tripclose = "No" }; break;
                case "<10": if (time_tripclose >= 10) { check_tripclose = "No" }; break;
                case "<15": if (time_tripclose >= 15) { check_tripclose = "No" }; break;
                case "<20": if (time_tripclose >= 20) { check_tripclose = "No" }; break;
                case "<30": if (time_tripclose >= 30) { check_tripclose = "No" }; break;
                case "<60": if (time_tripclose >= 60) { check_tripclose = "No" }; break;
                case "Factory Standard": check_tripclose = "Yes"; break;
                case "NA": check_tripclose = "Yes"; break;
            }

            if (check_modopen == "No") { warn_modopen = "Estimated stroke time greater than required!" }
            if (check_modclose == "No") { warn_modclose = "Estimated stroke time greater than required!" }
            if (check_tripopen == "No") { warn_tripopen = "Estimated stroke time greater than required!" }
            if (check_tripclose == "No") { warn_tripclose = "Estimated stroke time greater than required!" }
        }
    }

    if (actType != "Pneumatic") {
        time_modopen = 0; time_modclose = 0; time_tripopen = 0; time_tripclose = 0;
        dead_modopen = 0; dead_modclose = 0; dead_tripopen = 0; dead_tripclose = 0;
        check_modopen = "Yes"; check_modclose = "Yes"; check_tripopen = "Yes"; check_tripclose = "Yes";
        warn_modopen = ""; warn_modclose = ""; warn_tripopen = ""; warn_tripclose = "";
    }
    var stroketimeObj = {
        time_modopen: time_modopen, time_modclose: time_modclose, time_tripopen: time_tripopen, time_tripclose: time_tripclose,
        dead_modopen: dead_modopen, dead_modclose: dead_modclose, dead_tripopen: dead_tripopen, dead_tripclose: dead_tripclose,
        check_modopen: check_modopen, check_modclose: check_modclose, check_tripopen: check_tripopen, check_tripclose: check_tripclose,
        warn_modopen: warn_modopen, warn_modclose: warn_modclose, warn_tripopen: warn_tripopen, warn_tripclose: warn_tripclose
    }
    stroketimeJSON = JSON.stringify(stroketimeObj)
    return stroketimeJSON
}

//----------------STROKE TIME INPUT JSON-----------------------------------------
function stroketime_input_JSON(actType, modfeedCv, modexhCv, modfeedCv_CL, modexhCv_CL, tripfeedCv, tripexhCv, tripfeedCvCL, tripexhCvCL, strokemodopen, strokemodclose, stroketripopen, stroketripclose, actsvctype, failmodesupply) {
    var strokeinJSON = ""
    if (actType != "Pneumatic") {
        modfeedCv = 1; modexhCv = 1; tripfeedCv = 1; tripexhCv = 1; tripfeedCvCL = 1; tripexhCvCL = 1; strokemodopen = "<0.5";
        strokemodclose = "<0.5"; stroketripopen = "<0.5"; stroketripclose = "<0.5"; actsvctype = "On/Off"; failmodesupply = "Open";
    }
    var strokeinObj = {
        modfeedCv: modfeedCv, modexhCv: modexhCv, modfeedCv_CL: modfeedCv_CL, modexhCv_CL: modexhCv_CL,
        tripfeedCv: tripfeedCv, tripexhCv: tripexhCv, tripfeedCvCL: tripfeedCvCL, tripexhCvCL: tripexhCvCL,
        strokemodopen: strokemodopen, strokemodclose: strokemodclose, stroketripopen: stroketripopen, stroketripclose: stroketripclose,
        actsvctype: actsvctype, failmodesupply: failmodesupply
    }

    strokeinJSON = JSON.stringify(strokeinObj)
    return strokeinJSON
}
//--------------------------------------------------------------------------------

//---SUBROUTINE FOR DETERMINING STROKE TIME---------------------------------------------------------------------

function StrokeValve(SD, CVIi, CVOi, Hr, AT, Stk, A, VO, VI, ASM, Wp, Ps, k, FSI, Frun, CalcMode) {
    var Time = 0



    if (SD != 0) {
        var CVI = 0.75 * CVIi; var CVO = 0.75 * CVOi; var VAII; var VAOI;
        var Ft; var dltme;

        if (AT == 1 || AT == 2 || AT == 4 || AT == 5 || AT == 6 || AT == 7 || AT == 8 || AT == 9 || AT == 10) {
            if (SD == 1) { if (ASM == 1) { VAII = VO - A * Stk; VAOI = VO } else { VAII = VI; VAOI = VI + A * Stk } }
            else { if (ASM == 1) { VAII = VI; VAOI = VI + A * Stk } else { VAII = VO - A * Stk; VAOI = VO } }
        }
        else { VAII = VI; VAOI = VO }

        if (ASM == 1) { Ft = -(FSI + Hr) } else { Ft = -(-FSI + Hr) }
        if (Stk <= 3.5) { dltme = 1 / 8192 } else { if (Wp < 10) { dltme = 1 / 4096 } else if (Wp < 100) { dltme = 1 / 2048 } else { dltme = 1 / 1024 } }

        var deltal = dltme; var Delta = dltme / 2; var Patm = 14.7; var Frica = Frun;
        var tme = 0.2; var xd = 0; var x = 0; var Pai = Patm
        var Pao;

        //----Determines the initial pressure in actuator

        if (AT == 1 || AT == 2 || AT == 4 || AT == 5 || AT == 6 || AT == 7 || AT == 8 || AT == 9 || AT == 10) { Pao = Ps }
        else if (AT == 3) { if (SD == 1) { if (ASM == 1) { Pao = Patm } else { Pao = Ps } } else if (SD == -1) { if (ASM == 1) { Pao = Ps } else { Pao = Patm } } }

        //----Determines the initial pressure in actuator

        dltme = 0

        //----Loop 'x' reach StopStroke

        var StrokeEnd

        if (CalcMode == "DeadTime") { StrokeEnd = 0.001 }
        else if (CalcMode == "HalfTime") { StrokeEnd = Stk / 2 }
        else if (CalcMode == "FullTime") { StrokeEnd = Stk * 1 }

        var deadtme; var halftme; var fulltme; var Force; var Frica;
        var xdd; var xddum; var dldum; var xx; var Vai;
        var Vao; var dp1; var dp2; var Dpai; var Dpao;

        do {
            if (x < 0.000001) { deadtme = tme }
            if (x < Stk / 2) { halftme = tme }
            if (x < Stk) { fulltme = tme }
            tme = tme + dltme
            if (xd == 0) { dltme = deltal }
            else if (xd > 0) { dltme = Delta }
            else { dltme = dltme }

            //-----Net force [Acting on Actuator] calculation-----------------------

            if (SD == 1) {
                if (ASM == 0) { Force = ((Pai - Pao) * A) + (Ft * SD) + (k * x * SD) }
                else if (ASM == 1) { Force = ((Pai - Pao) * A) + (Ft * SD) + (-k * x * SD) }
                else if (ASM == 2) { Force = ((Pai - Pao) * A) + (Ft * SD) + (k * (Stk - x) * SD) }
            }
            else {
                if (ASM == 0) { Force = ((Pai - Pao) * A) + (Ft * SD) + (k * x * SD) }
                else if (ASM == 1) { Force = ((Pai - Pao) * A) + (Ft * SD) + (-k * (Stk - x) * SD) }
                else if (ASM == 2) { Force = ((Pai - Pao) * A) + (Ft * SD) + (k * x * SD) }
            }

            //------------ Friction Force calculation-----------------------

            if (xd != 0) { Frica = -(Frun) * (Math.abs(xd) / xd) }
            else if (Math.abs(Force) < 1.3 * Frun) { Frica = -Force }
            else { Frica = -(Frun) * (Math.abs(Force) / Force) }

            //-------------Acceleration calculation----------------

            if (x == 0) { if (((Force + Frica) * 384) / Wp < 0) { xdd = 0 } else { xdd = ((Force + Frica) * 384) / Wp } }
            else { xdd = ((Force + Frica) * 384) / Wp }

            xddum = xd + xdd * dltme                    // Dummy Velocity variable
            if (xdd != 0) { dldum = -(xd / xdd) }       // Dummy delta time variable

            if (xd == 0) { xx = (xd + ((xdd / 2) * dltme)) * dltme }
            else if (xddum == 0) { xx = (xd + ((xdd / 2) * dltme)) * dltme }
            else if (Math.abs(xd * xddum) / (xd * xddum) > 0) { xx = (xd + ((xdd / 2) * dltme)) * dltme }
            else { xx = (xd + ((xdd / 2) * dldum)) * dldum }

            x = xx + x                                 // Next Position is calculated

            if (xd == 0) { xd = xddum }
            else if (Math.abs(xd * xddum) / (xd * xddum) > 0) { xd = xddum }
            else if (xddum == 0) { xd = xddum }
            else { xd = 0 }

            Vai = VAII + A * x
            Vao = VAOI - A * x
            dp1 = (Math.pow(Pao, 2)) - (Math.pow(Patm, 2))      // Dummy outlet pressure change [DS-402 : 7.13]
            dp2 = (Math.pow(Ps, 2)) - (Math.pow(Pai, 2))        // Dummy inlet pressure change  [DS-402 : 7.14]

            //------- The Change in inlet Pressure ----------------------
            if (Pai >= Ps * 0.528) { if (dp2 != 0) { Dpai = ((417.4 * CVI * dp2 / (Math.sqrt((Math.abs(dp2))) * Vai)) * dltme) - ((1.4 * Pai * A * xd * dltme) / Vai) } else { Dpai = -1.4 * Pai * A * xd * dltme / Vai } }
            else if (Pai < Ps * 0.528) { Dpai = (353.5 * CVI * Ps * dltme / Vai) - (1.4 * Pai * A * xd * dltme / Vai) }
           
            //------- The Change in outlet Pressure ----------------------
            if (Patm >= Pao * 0.528) { if (dp1 != 0) { Dpao = -417.4 * CVO * dp1 / (Vao * Math.sqrt((Math.abs(dp1)))) * Math.pow((Pao / Patm), (1 / 7)) * dltme + 1.4 * Pao * A * xd * dltme / Vao } else { Dpao = 1.4 * Pao * A * xd * dltme / Vao } }
            else if (Patm < Pao * 0.528) { Dpao = -353.3 * CVO * Pao / Vao * Math.pow((Pao / Patm), (1 / 7)) * dltme + 1.4 * Pao * A / Vao * xd * dltme }

            // The Actuator Inlet pressure and Outlet pressure calculation--------------------- 
            if (AT == 1 || AT == 2 || AT == 4 || AT == 5 || AT == 6 || AT == 7 || AT == 8 || AT == 9 || AT == 10) { Pai = Pai + Dpai; Pao = Pao + Dpao }
            else if (AT == 3) {
                if (SD == 1) { if (ASM == 1) { Pai = Pai + Dpai; Pao = Pao } else { Pai = Pai; Pao = Pao + Dpao } }
                else if (SD == -1) { if (ASM == 1) { Pai = Pai; Pao = Pao + Dpao } else { Pai = Pai + Dpai; Pao = Pao } }
            }

        } while (x < StrokeEnd && tme < 60.0);

        //Loop 'x' reach StopStroke

        if (CalcMode == "DeadTime") { Time = deadtme }
        else if (CalcMode == "HalfTime") { Time = halftme }
        else if (CalcMode == "FullTime") { Time = fulltme }

    }


    return Time
}

//----------------ACTUATOR FEED/EXHAUST CV CALCULATIONS--------------------------------------------
function actFeedExhCv(codeString, Cv_FLTR, Cv_AFR, Cv_PSNR, Cv_SOV, Cv_AL, Cv_VB1, Cv_QE, Cv_3WAY, Cv_ACT) {

    var codeDigit = []

    for (var i = 0; i < codeString.length; i++) {
        codeDigit[i] = codeString.charAt(i)
    }

    if (codeDigit[8] == "h") { codeDigit[8] = 0.5 }

    for (var i = 6; i < 10; i++) {
        if (codeDigit[i] == "D") { codeDigit[i] = 0.5 }
    }

    if (codeDigit[0] == 0) { var actCv = 0 }
    else {
        var actCv = roundDyn(codeDigit[0] * (Math.pow(Math.pow(codeDigit[1] / Cv_FLTR, 2) + Math.pow(codeDigit[2] / Cv_AFR, 2) + Math.pow(codeDigit[3] / Cv_PSNR, 2) + Math.pow(codeDigit[4] / Cv_SOV, 2) + Math.pow(codeDigit[5] / Cv_AL, 2) + Math.pow(codeDigit[6] / Cv_VB1, 2) + Math.pow(codeDigit[7] / Cv_QE, 2) + Math.pow(codeDigit[8] / Cv_3WAY, 2) + Math.pow(codeDigit[9] / Cv_ACT, 2), -0.5)))
    }

    return actCv
}

//----------------Actuator Connection CV Selections--------------------------------------------
//-- Actuator Connection Capacity is selected based on fitting connection size (1/4": 0.91, 3/8": 1.99, 1/2": 4.26, 3/4": 9.73}
//-- The capacity is calculated based on KDS-5003, 2.13.2

function actConnectionCv(actModel, actSiz) {

    var actConCv = 1000

    if (actModel == "SP") { actConCv = 9.73 }
    if (actModel == "MSD-III") {
        if (actSiz == "250RA" || actSiz == "250DA") { actConCv = 0.91 }
        else if (actSiz == "290RA" || actSiz == "290DA") { actConCv = 1.99 }
        else if (actSiz == "370RA" || actSiz == "370DA") { actConCv = 4.26 }
        else { actConCv = 9.73 }
    }

    return actConCv
}
