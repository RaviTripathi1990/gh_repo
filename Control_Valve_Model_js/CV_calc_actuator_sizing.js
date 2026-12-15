/// <reference path="../global_references.js" />
// @ts-nocheck
//last update: 2026-07-09 [by Ravi Tripathi]

//-----------------REQUIRED ACTUATOR THRUST AND AREA-----------------------------------------------------------------------------------
function reqactsize(apply_req, actType, inputJSON, vdinJSON, actsizeoutJSON, actinputJSON) {
    var inputObj = JSON.parse(inputJSON)
    var vdinObj = JSON.parse(vdinJSON)
    var actsizeoutObj = JSON.parse(actsizeoutJSON)
    var actinputObj = JSON.parse(actinputJSON)

    var unit_pressserv = inputObj.unitpressserv; var unit_press_act = inputObj.unitpressact;

    var model = vdinObj.model; var flowdir = vdinObj.flowdir; var seatleak = vdinObj.seatleak;
    var plugtype = vdinObj.plugtype; var plugseatdia = vdinObj.plugseatdia; var plugsealdia = vdinObj.plugsealdia;
    var plugstepdia = vdinObj.plugstepdia; var plugweight = vdinObj.plugweight; var plugstroke = vdinObj.plugstroke;
    var stemdia = vdinObj.stemdia; var plugsealtype = vdinObj.plugsealtype; var plugseallength = vdinObj.plugseallength;
    var plugsealcof = vdinObj.plugsealcof; var packingtype = vdinObj.packingtype; var packinglength = vdinObj.packinglength;
    var packingmaterial = vdinObj.packingmaterial; var packingcof = vdinObj.packingcof; var unitplugassy_length = vdinObj.unitplugassy_length;
    var unitplugassy_weight = vdinObj.unitplugassy_weight; var unitbodyassy_length = vdinObj.unitbodyassy_length;
    var seattype = vdinObj.seattype;
    var stemMat = vdinObj.stemMat;

    var pli = actsizeoutObj.pli; var shutoffthrust = actsizeoutObj.shutoffthrust;
    var ftlrunning = actsizeoutObj.ftlrunning; var ftlseat = actsizeoutObj.ftlseat;
    var ftcrunning = actsizeoutObj.ftcrunning; var ftcseat = actsizeoutObj.ftcseat;
    var thrusttoseat = actsizeoutObj.thrusttoseat; var ftlseathunt = actsizeoutObj.ftlseathunt;
    var ftcseat_shut = actsizeoutObj.ftcseat_shut;

    alert("****ftlrunning:"+ftlrunning)
    alert("***ftlseat:"+ftlseat)
    alert("**ftcrunning:"+ftcrunning)
    alert("*ftcseat:"+ftcseat)






    var press_sup_max = actinputObj.presssupmax; var press_sup_min = actinputObj.presssupmin; var press_set_min = actinputObj.presssetmin; var sizing_opt = actinputObj.sizingopt;
    var press_shut_in = actinputObj.pressshutin; var press_shut_out = actinputObj.pressshutout; var safefac_opt = actinputObj.safefacopt;
    var safetyfactor = actinputObj.safetyfactor; var acttype = actinputObj.acttype; var actmodel = actinputObj.actmodel;
    var actareain2 = actinputObj.actareain2; var actaction = actinputObj.actaction; var actstrokein1000 = actinputObj.actstrokein1000;
    var failsprings = actinputObj.failsprings; var springdir = actinputObj.springdir; var springdef = actinputObj.springdef;
    var springpack = actinputObj.springpack; var springinstload = actinputObj.springinstload; var springrate = actinputObj.springrate;
    var springP1 = actinputObj.springP1; var springP2 = actinputObj.springP2; var unit_act_length = actinputObj.unit_act_length;
    var unit_act_press = actinputObj.unit_act_press; var unit_act_force = actinputObj.unit_act_force; var unit_act_rate = actinputObj.unit_act_rate;
    var actinvolin3 = actinputObj.actinvolin3; var actoutvolin3 = actinputObj.actoutvolin3;

    var pack_fric = []
    var seal_fric = []
    var hyd_run = []
    var packMax = 0
    var sealMax = 0
    var hydrunMax = -1000000
    var hydrunMin = 1000000
    var numconds = inputObj.numcond
    for (var i = 0; i < numconds; i++) {
        pack_fric[i] = actsizeoutObj.Conds[i].packfrictionload
        seal_fric[i] = actsizeoutObj.Conds[i].sealfrictionload
        hyd_run[i] = actsizeoutObj.Conds[i].hydforcerun
        if (pack_fric[i] > packMax) { packMax = pack_fric[i] }
        if (seal_fric[i] > sealMax) { sealMax = seal_fric[i] }
        if (hyd_run[i] > hydrunMax) { hydrunMax = hyd_run[i] }
        if (hyd_run[i] < hydrunMin) { hydrunMin = hyd_run[i] }
    }

    var unit_pluglength_index = 0
    var unit_plugweight_index = 0
    var unit_bodylength_index = 0
    var unit_actpress_index = 0
    var unit_actforce_index = 0
    var unit_actlength_index = 0
    var unit_springrate_index = 0
    var stemdia_metric = stemdia  // only applied to packinglength for conventional graphite packing

    if (actType == "Pneumatic") {

        if (unitplugassy_length == "mm") { unit_pluglength_index = 33 } else if (unitplugassy_length == "cm") { unit_pluglength_index = 36 } else { unit_pluglength_index = 34 }
        if (unitbodyassy_length == "mm") { unit_bodylength_index = 33 } else if (unitbodyassy_length == "cm") { unit_bodylength_index = 36 } else { unit_bodylength_index = 34 }
        if (unitplugassy_weight == "kg") { unit_plugweight_index = 104 } else if (unitplugassy_weight == "lb") { unit_plugweight_index = 105 }
        if (unit_act_press == "kg/cm2") { unit_actpress_index = 70 } else if (unit_act_press == "psi") { unit_actpress_index = 68 }
        if (unit_act_force == "N") { unit_actforce_index = 19 } else if (unit_act_force == "lbf") { unit_actforce_index = 20 }
        if (unit_act_length == "mm") { unit_actlength_index = 33 } else if (unit_act_length == "cm") { unit_actlength_index = 36 } else { unit_actlength_index = 34 }
        if (unit_act_rate == "N/mm") { unit_springrate_index = 79 } else if (unit_act_rate == "lbf/in") { unit_springrate_index = 80 }

        plugseatdia = unitconvert("length", plugseatdia, unit_pluglength_index, 34)		// plug seat dia in inches	
        stemdia = unitconvert("length", stemdia, unit_pluglength_index, 34)				// dimension in inches	
        plugstroke = plugstroke / 1000													// dimension in inches	

        if (sizing_opt == "User Defined Shutoff Pressure" && model != "VS") {

            var shutoffthrust = 0															// shutoff thust in lbs
            var seal_friction_load = 0
            var pack_friction_load = 0
            var hydforceseat = 0
            var hydforcerun = 0

            var plugsealmat = "Teflon"
            var graphoil = 4000
            var pcav = 0
            var plugseatarea = 0
            var plugsealarea = 0
            var plugsteparea = 0
            var stemarea = 0
            var modelgroup = "Other"
            var ARstress_ratio = 1

            plugsealdia = unitconvert("length", plugsealdia, unit_pluglength_index, 34)		// dimension in inches	
            plugstepdia = unitconvert("length", plugstepdia, unit_pluglength_index, 34)		// dimension in inches	
            plugweight = unitconvert("weight", plugweight, unit_plugweight_index, 105)			// weight in lbs
            packinglength = unitconvert("length", packinglength, unit_bodylength_index, 34)	// dimension in inches	
            plugseallength = unitconvert("length", plugseallength, unit_pluglength_index, 34)	// dimension in inches	
            plugseatarea = (Math.PI / 4) * Math.pow(plugseatdia, 2)
            plugsealarea = (Math.PI / 4) * Math.pow(plugsealdia, 2)
            stemarea = (Math.PI / 4) * Math.pow(stemdia, 2)
            plugsteparea = (Math.PI / 4) * Math.pow(plugstepdia, 2)

            if (press_shut_in > 0) {
                press_shut_in = unitconvert("pressure", press_shut_in, unit_pressserv, 54)				// shutoff in pressure in psiG
                press_shut_out = unitconvert("pressure", press_shut_out, unit_pressserv, 54)			// shutoff out pressure in psiG

                switch (plugsealtype) {
                    case "Teflon": plugsealmat = "Teflon"; plugsealcof = 0.08; plugseallength = Math.max(plugseallength, 0.25); break;
                    case "Teflon NBR": plugsealmat = "Teflon"; plugsealcof = 0.08; plugseallength = Math.max(plugseallength, 0.25); break;
                    case "Teflon FKM": plugsealmat = "Teflon"; plugsealcof = 0.08; plugseallength = Math.max(plugseallength, 0.25); break;
                    case "Teflon EPDM": plugsealmat = "Teflon"; plugsealcof = 0.08; plugseallength = Math.max(plugseallength, 0.25); break;
                    case "Teflon+316SS": plugsealmat = "Teflon"; plugsealcof = 0.08; plugseallength = Math.max(plugseallength, 0.25); break;
                    case "PTFE / Elgiloy": plugsealmat = "Teflon"; plugsealcof = 0.08; plugseallength = Math.max(plugseallength, 0.25); break;
                    case "None": plugsealmat = "None"; plugsealcof = 0.0; break;
                    case "Graphite": plugsealmat = "Graphoil"; plugsealcof = 0.15;
                        if (plugsealdia < 4) { plugseallength = Math.max(plugseallength, 0.173) } else if (plugsealdia >= 4 && plugsealdia < 6) { plugseallength = Math.max(plugseallength, 0.218) }
                        else if (plugsealdia >= 6 && plugsealdia <= 8) { plugseallength = Math.max(plugseallength, 0.313) } else { plugseallength = Math.max(plugseallength, 0.305) }; break;
                    case "Piston Ring": plugsealmat = "Piston Ring"; plugsealcof = 0.25; plugseallength = Math.max(plugseallength, 0.125); break;
                    case "Inconel": plugsealmat = "Piston Ring"; plugsealcof = 0.25; plugseallength = Math.max(plugseallength, 0.125); break;
                    case "Saint Gobain": plugsealmat = "Cryogenic Single"; plugsealcof = 0.14; plugseallength = Math.max(plugseallength, 0.25); break;
                    case "Cryogenic Single": plugsealmat = "Cryogenic Single"; plugsealcof = 0.14; plugseallength = Math.max(plugseallength, 0.25); break;
                    case "Cryogenic Double": plugsealmat = "Cryogenic Double"; plugsealcof = 0.14; plugseallength = Math.max(plugseallength, 0.25); break;
                }
                switch (plugsealmat) {
                    case "Teflon": seal_friction_load = 1.3 * Math.PI * plugsealdia * plugsealcof * plugseallength * Math.abs((press_shut_in - press_shut_out) / 2); break;
                    case "Graphoil": seal_friction_load = 1.3 * Math.PI * plugsealdia * plugsealcof * plugseallength * (graphoil / 2); break;
                    case "Piston Ring": seal_friction_load = 1.3 * Math.PI * plugsealdia * plugsealcof * plugseallength * Math.abs((press_shut_in - press_shut_out) / 2); break;
                    case "None": seal_friction_load = 0; break;
                    case "Cryogenic Single": seal_friction_load = 100 * plugsealdia + 1.3 * Math.PI * plugsealdia * plugsealcof * plugseallength * Math.abs((press_shut_in - press_shut_out) / 2); break;
                    case "Cryogenic Double": seal_friction_load = 200 * plugsealdia + 1.3 * Math.PI * plugsealdia * plugsealcof * plugseallength * Math.abs((press_shut_in - press_shut_out) / 2); break;
                }
            } else { seal_friction_load = 0 }

            if (model == "840GC" || model == "840G" || model == "840H" || model == "860G" || model == "860H" || model == "900D" || model == "840-3D" || model == "840GF" || model == "840HF" || model == "860GF" || model == "860HF" || model == "840G-Plus" || model == "840H-Plus" || model == "840G-ESF" || model == "840H-ESF" || model == "860G-ESF" || model == "860H-ESF" || model == "830T" || model == "860HPC") { modelgroup = "Conventional" }
            let p_cav = 0
            if (press_shut_in > 0) {
                if (flowdir == "Flow to Close (OTP)") { if (plugtype == "Unbalanced") { p_cav = press_shut_in } else { p_cav = press_shut_out } }
                else if (flowdir == "Flow to Open (UTP)") { if (plugtype == "Unbalanced") { p_cav = press_shut_out } else { p_cav = press_shut_in } }
                switch (packingmaterial) {
                    case "Teflon": packingcof = 0.08; pack_friction_load = Math.max(100, 1.3 * Math.PI * stemdia * packingcof * packinglength * p_cav / 2); break;
                    case "Teflon (Virgin)": packingcof = 0.08; pack_friction_load = Math.max(100, 1.3 * Math.PI * stemdia * packingcof * packinglength * p_cav / 2); break;
                    case "PlusOne 300": packingcof = 0.08; pack_friction_load[i] = Math.max(100, 1.3 * Math.PI * stemdia * packingcof * packinglength * p_cav / 2); break;
                    case "PlusOne 600": packingcof = 0.08; pack_friction_load = Math.max(100, 1.3 * Math.PI * stemdia * packingcof * packinglength * p_cav / 2); break;
                    case "LiveSeal B": packingcof = 0.08; pack_friction_load = Math.max(100, 1.3 * Math.PI * stemdia * packingcof * packinglength * p_cav / 2); break;
                    case "EEEasy-Seal v.1": packingcof = 0.04; pack_friction_load = Math.max(100, 1.3 * Math.PI * stemdia * packingcof * packinglength * p_cav / 2); break;
                    case "EEEasy-Seal v.2": packingcof = 0.04; pack_friction_load = Math.max(100, 1.3 * Math.PI * stemdia * packingcof * packinglength * p_cav / 2); break;
                    case "Graphite": if (modelgroup == "Conventional") { packingcof = 0.1; ARstress_ratio = 0.5; if (stemdia_metric == 10 || stemdia_metric == 16) { packinglength = 0.66437 } else if (stemdia_metric == 20) { packinglength = 0.78248 } else if (stemdia_metric == 25) { packinglength = 0.885827 } else if (stemdia_metric == 32) { packinglength = 1.003937 } else { packinglength = 1.077756 } } else { packingcof = 0.15; ARstress_ratio = 1 };
                        pack_friction_load[i] = Math.max(100, 1.3 * Math.PI * stemdia * packingcof * packinglength * (2250 + Math.max(0, p_cav - 2250) * 750 / 1750) * ARstress_ratio); break;
                    case "Garlock 9001 QuickSet": packingcof = 0.15; pack_friction_load = Math.max(100, 1.3 * Math.PI * stemdia * packingcof * packinglength * (2250 + Math.max(0, p_cav - 2250) * 750 / 1750)); break;
                    case "Garlock EVSP 9000": packingcof = 0.15; pack_friction_load = Math.max(100, 1.3 * Math.PI * stemdia * packingcof * packinglength * (2250 + Math.max(0, p_cav - 2250) * 750 / 1750)); break;
                    case "NA": pack_friction_load = 0; break;
                }
            } else { pack_friction_load = 0 }

            if (press_shut_in > 0) {
                switch (flowdir) {
                    case "Flow to Close (OTP)": if (plugtype == "Balanced") { hydforceseat = (press_shut_out - press_shut_in) * plugsealarea + (press_shut_in - press_shut_out) * plugseatarea - (press_shut_out - 14.7) * stemarea }
                    else if (plugtype == "Pressurized") { hydforceseat = 0.1 * (press_shut_out - press_shut_in) * plugsealarea + 0.1 * (press_shut_in - press_shut_out) * plugseatarea - (press_shut_out - 14.7) * stemarea }
                    else { hydforceseat = (press_shut_in - 14.7) * (plugseatarea - stemarea) - (press_shut_out - 14.7) * plugseatarea }; break;
                    case "Flow to Open (UTP)": hydforceseat = (press_shut_in - press_shut_out) * plugsealarea + (press_shut_out - press_shut_in) * plugseatarea - (press_shut_in - 14.7) * stemarea; break;
                }
            } else { hydforceseat = 0 }


            if (press_shut_in > 0) {
                switch (flowdir) {
                    case "Flow to Close (OTP)": if (plugtype == "Balanced") { hydforcerun = (press_shut_out - press_shut_in) * plugsealarea + (press_shut_in - press_shut_out) * plugsteparea - (press_shut_out - 14.7) * stemarea }
                    else if (plugtype == "Pressurized") { hydforcerun = 0.1 * (press_shut_out - press_shut_in) * plugsealarea + 0.1 * (press_shut_in - press_shut_out) * plugsteparea - (press_shut_out - 14.7) * stemarea }
                    else { hydforcerun = (press_shut_in - 14.7) * (plugsteparea - stemarea) - (press_shut_out - 14.7) * stemarea }; break;
                    case "Flow to Open (UTP)": hydforcerun = (press_shut_in - press_shut_out) * plugsealarea + (press_shut_out - press_shut_in) * plugsteparea - (press_shut_in - 14.7) * stemarea; break;
                }
            } else { hydforcerun = 0 }

            shutoffthrust = Math.PI * plugseatdia * pli
            ftcseat = plugweight + hydforceseat - 0.3 * (seal_friction_load + pack_friction_load)
            ftcrunning = plugweight + hydforcerun - seal_friction_load - pack_friction_load
            ftlseat = plugweight + hydforceseat + 0.3 * (seal_friction_load + pack_friction_load)
            ftlrunning = plugweight + hydforcerun + seal_friction_load + pack_friction_load
            thrusttoseat = ftcseat - shutoffthrust
        }

        //----------ADJUST FOR SAFETY FACTOR-----------------------

        if (safefac_opt == "Yes") {
            shutoffthrust = shutoffthrust
            ftcseat = ftcseat
            ftcrunning = (safetyfactor + 100) / 100 * ftcrunning
            ftlseat = ftlseat
            ftlrunning = (safetyfactor + 100) / 100 * ftlrunning
        }
        //  thrusttoseat = ftcseat - shutoffthrust }

        //-----------DEFINE DEFAULT SPRING THRUSTS (AS APPLICABLE)---------------------

        var springpreload = 0
        var springcompload = 0

        if (failsprings == "Yes") {
            if (springdef == "Pressure") {
                springP1 = unitconvert("pressure drop", springP1, unit_actpress_index, 68)					// convert to psi
                springP2 = unitconvert("pressure drop", springP2, unit_actpress_index, 68)					// convert to psi
                springpreload = (springP1) * actareain2
                springcompload = (springP2) * actareain2
                springrate = (springcompload - springpreload) / (actstrokein1000 / 1000)
            } else {
                springpreload = unitconvert("force", springinstload, unit_actforce_index, 20)				// convert to lbf
                springrate = unitconvert("spring rate", springrate, unit_springrate_index, 80)				// convert to lbf/in
                springcompload = springpreload + springrate * (actstrokein1000 / 1000)
            }
        }

        //-----------ESTIMATE MIN REQUIRED ACTUATOR SIZE-------------------

        var reqactarea_ftcseat = 0
        var reqactarea_ftcrunning = 0
        var reqactarea_ftlseat = 0
        var reqactarea_ftlrunning = 0
        var reqactarea_shutoff = 0
        var reqactarea = 0

        press_sup_min = unitconvert("pressure", press_sup_min, unit_press_act, 54)			// supply press in psiG
        press_sup_max = unitconvert("pressure", press_sup_max, unit_press_act, 54)			// supply press in psiG
        press_set_min = unitconvert("pressure", press_set_min, unit_press_act, 54)			// supply press in psiG

        if (actmodel == "MSD-III") { press_sup_max = press_set_min }
        else if (actmodel == "SCV" || actmodel == "SCVM") { press_sup_max = press_sup_max }
        else if (press_sup_max > 100) { press_sup_max = 100 }   // 100psi


        if (failsprings == "Yes") {
            if (actaction == "Single") {
                if (springdir == "Open") {
                    springcompload = springcompload - springrate * ((actstrokein1000 - plugstroke * 1000) / 1000)   //If plugstroke is shorter than actstroke, the stem length will be extended instead of adjusting spring installed load. It is the engineering practice for MSD-III.			
                    reqactarea_ftcseat = (springcompload + Math.max(0, ftcseat * (-1))) / (press_sup_max)
                    reqactarea_ftcrunning = (springpreload + Math.max(0, ftcrunning * (-1))) / (press_sup_max)
                    reqactarea_shutoff = (springcompload + Math.max(0, thrusttoseat * (-1))) / (press_sup_max)
                } else {
                    springcompload = springcompload - springrate * ((actstrokein1000 - plugstroke * 1000) / 1000)
                    reqactarea_ftlseat = (Math.max(0, ftlseat) + springpreload) / (press_sup_max)
                    reqactarea_ftlrunning = (Math.max(0, ftlrunning) + springcompload) / (press_sup_max)
                }
            } else {
                if (springdir == "Open") {
                    springpreload = springpreload + springrate * ((actstrokein1000 - plugstroke * 1000) / 1000)   //revised
                    reqactarea_ftcseat = (springcompload + Math.max(0, ftcseat * (-1))) / (press_sup_min * 0.8)
                    reqactarea_ftcrunning = (springpreload + Math.max(0, ftcrunning * (-1))) / (press_sup_min * 0.8)
                    reqactarea_ftlseat = (Math.max(0, ftlseat) - springcompload) / (press_sup_min * 0.8)
                    reqactarea_ftlrunning = (Math.max(0, ftlrunning) - springpreload) / (press_sup_min * 0.8)
                    reqactarea_shutoff = (springcompload + Math.max(0, thrusttoseat * (-1))) / (press_sup_max)
                } else {
                    springcompload = springcompload - springrate * ((actstrokein1000 - plugstroke * 1000) / 1000)
                    reqactarea_ftcseat = (Math.max(0, ftcseat * (-1)) - springpreload) / (press_sup_min * 0.8)
                    reqactarea_ftcrunning = (Math.max(0, ftcrunning * (-1)) - springcompload) / (press_sup_min * 0.8)
                    reqactarea_ftlseat = (Math.max(0, ftlseat) + springpreload) / (press_sup_min * 0.8)
                    reqactarea_ftlrunning = (Math.max(0, ftlrunning) + springcompload) / (press_sup_min * 0.8)
                    reqactarea_shutoff = (Math.max(0, thrusttoseat * (-1)) - springpreload) / (press_sup_max)
                }
            }
        } else {
            reqactarea_ftcseat = Math.max(0, ftcseat * (-1)) / (press_sup_min * 0.8)
            reqactarea_ftcrunning = Math.max(0, ftcrunning * (-1)) / (press_sup_min * 0.8)
            reqactarea_ftlseat = Math.max(0, ftlseat) / (press_sup_min * 0.8)
            reqactarea_ftlrunning = Math.max(0, ftlrunning) / (press_sup_min * 0.8)
            reqactarea_shutoff = Math.max(0, thrusttoseat * (-1)) / (press_sup_max)
        }

        reqactarea = Math.max(reqactarea_ftcseat, reqactarea_ftcrunning, reqactarea_ftlseat, reqactarea_ftlrunning, reqactarea_shutoff)

        //----This section added by Ravi to calculate the Spring force for STI Actuator Model ---------

        if (actmodel == "SCV" || actmodel == "SCVM") {

            if (failsprings == "Yes") {

                springpreload = unitconvert("force", springinstload, unit_actforce_index, 20)				// convert to lbf
                //springrate : already converted above.
                var deltaX_preload = springpreload / springrate // in
                springcompload = (deltaX_preload + plugstroke) * springrate //lbf

            }

        }


        //-----------EVALUATE ACTUAL ACTUATOR THRUST----------------

        availactforce_ftcseat = 0
        availactforce_ftcrunning = 0
        availactforce_ftlseat = 0
        availactforce_ftlrunning = 0
        availactforce_shutoff = 0

        var press_sup_singleActing = (actmodel == "SCV" || actmodel == "SCVM") ? (press_sup_min * 0.8) : (press_sup_max);
        

        if (failsprings == "Yes") {
            if (actaction == "Single") {
                if (springdir == "Open") {
                    availactforce_ftcseat = (press_sup_singleActing * actareain2) - springcompload
                    availactforce_ftcrunning = (press_sup_singleActing * actareain2) - springpreload
                    availactforce_ftlseat = springcompload
                    availactforce_ftlrunning = springpreload
                    availactforce_shutoff = (press_sup_max * actareain2) - springcompload
                } else {
                    availactforce_ftcseat = springpreload
                    availactforce_ftcrunning = springcompload
                    availactforce_ftlseat = (press_sup_singleActing * actareain2) - springpreload
                    availactforce_ftlrunning = (press_sup_singleActing * actareain2) - springcompload
                    availactforce_shutoff = springpreload
                }

            } else {
                if (springdir == "Open") {
                    availactforce_ftcseat = (press_sup_min * 0.8 * actareain2) - springcompload
                    availactforce_ftcrunning = (press_sup_min * 0.8 * actareain2) - springpreload
                    availactforce_ftlseat = (press_sup_min * 0.8 * actareain2) + springcompload
                    availactforce_ftlrunning = (press_sup_min * 0.8 * actareain2) + springpreload
                    availactforce_shutoff = (press_sup_max * actareain2) - springcompload
                } else {
                    availactforce_ftcseat = (press_sup_min * 0.8 * actareain2) + springpreload
                    availactforce_ftcrunning = (press_sup_min * 0.8 * actareain2) + springcompload
                    availactforce_ftlseat = (press_sup_min * 0.8 * actareain2) - springpreload
                    availactforce_ftlrunning = (press_sup_min * 0.8 * actareain2) - springcompload
                    availactforce_shutoff = (press_sup_max * actareain2) + springpreload
                }
            }
        } else {
            availactforce_ftcseat = (press_sup_min * 0.8 * actareain2)
            availactforce_ftcrunning = (press_sup_min * 0.8 * actareain2)
            availactforce_ftlseat = (press_sup_min * 0.8 * actareain2)
            availactforce_ftlrunning = (press_sup_min * 0.8 * actareain2)
            availactforce_shutoff = (press_sup_max * actareain2)
        }

        var check_ftcseat = 0					// 0 if not acceptable, 1 if acceptable
        var check_ftcrunning = 0				// 0 if not acceptable, 1 if acceptable
        var check_ftlseat = 0					// 0 if not acceptable, 1 if acceptable
        var check_ftlrunning = 0				// 0 if not acceptable, 1 if acceptable
        var check_shutoff = 0					// 0 if not acceptable, 1 if acceptable
        var check_actsize = 0					// 0 if not acceptable, 1 if acceptable

        if (availactforce_ftcseat > Math.max(0, ftcseat * (-1))) { check_ftcseat = 1 }
        if (availactforce_ftcrunning > Math.max(0, ftcrunning * (-1))) { check_ftcrunning = 1 }
        if (availactforce_ftlseat > Math.max(0, ftlseat)) { check_ftlseat = 1 }
        if (availactforce_ftlrunning > Math.max(0, ftlrunning)) { check_ftlrunning = 1 }
        if (availactforce_shutoff > Math.max(0, shutoffthrust + ftcseat * (-1), thrusttoseat * (-1))) { check_shutoff = 1 }
        if (check_ftcseat == 1 && check_ftcrunning == 1 && check_ftlseat == 1 && check_ftlrunning == 1 && check_shutoff == 1) { check_actsize = 1 }

        //----------RESOLUTION----------------------------------------

        var Vi = actinvolin3
        var Vo = actoutvolin3
        var A = actareain2
        var AT = 0

        if (actmodel == "CCI" && failsprings == "No") { AT = 1 }
        else if (actmodel == "CCI" && failsprings == "Yes") { AT = 2 }
        else if (actmodel == "MSD-III") { AT = 3 }
        else if (actmodel == "SCV" && failsprings == "No") { AT = 4 }
        else if (actmodel == "SCV" && failsprings == "Yes") { AT = 5 }
        else if (actmodel == "SCVM" && failsprings == "No") { AT = 4 }
        else if (actmodel == "SCVM" && failsprings == "Yes") { AT = 5 }
        else if (actmodel == "HE" && failsprings == "No") { AT = 6 }
        else if (actmodel == "HE" && failsprings == "Yes") { AT = 7 }
        else if (actmodel == "SP" && failsprings == "No") { AT = 8 }
        else if (actmodel == "SP" && failsprings == "Yes") { AT = 9 }

        var ASM = 0

        if (springdir == "Open") { ASM = 2 }
        else if (springdir == "Closed") { ASM = 1 }

        var FSI = springpreload
        var K = springrate
        var Stk = plugstroke

        var Fst = packMax + sealMax
        var Fdyn = Fst / 1.3

        var Ps = unitconvert("pressure", press_sup_max, 54, 53)

        var L1 = 0
        var L2 = 0
        var SP = 0
        var SPtemp = 0
        var Ltemp = 0
        var hydrunPsa = 0
        var hydrunPso = 0
        var Psa = 0
        var Pso = 0
        var Res = 0
        var ResMax = 0
        var SPMax = 0

        for (var i = 0; i < 11; i++) {
            SP = i * 10 / 100
            if (ASM == 2) { SPtemp = 1 - SP; hydrunPsa = hydrunMin; hydrunPso = hydrunMax } else { SPtemp = SP; hydrunPsa = hydrunMax; hydrunPso = hydrunMin }
            L1 = Vi / A + Stk * SPtemp
            L2 = Vo / A - Stk * SPtemp
            if (AT == 3) {
                Pso = 14.7
                Psa = (Pso * A + hydrunPsa + FSI + K * Stk * SPtemp + Fst) / A
            } else {
                Psa = Ps * 2 / 3
                Pso = (Psa * A - hydrunPso - FSI - K * Stk * SPtemp - Fst) / A
            }
            if (AT == 3) { Ltemp = 0 } else { Ltemp = Pso / L2 }
            Res = (Fst - Fdyn) / ((1.4 * A * (Psa / L1 + Ltemp) + K) * Stk)
            if (Res > ResMax) { ResMax = Res; SPMax = SP }
        }
        ResMax = roundDyn(ResMax * 100)
        SPMax = SPMax * 100

        //-----------OPENING HUNTING %-----------------------------

        var hunting = 0
        var hunting_warn = ""
        if (failsprings == "Yes") {
            hunting = roundDyn(ftlseathunt / springrate / plugstroke * 100)
        } else {
            hunting = 0
        }
        if (hunting > 17.0) { hunting_warn = "Unacceptable hunting!" }

        //-----------ACTUATOR SUPPLIED PLI-------------------------
        var avail_pli = 0
        var pli_warn = ""
        var pli_warn_start = "Est. PLI from Actuator less than ("
        var pli_warn_end = ") Required"
        avail_pli = roundDyn((availactforce_shutoff + Math.min(ftcseat, ftcseat_shut)) / (plugseatdia * Math.PI))
        if (avail_pli < pli) { pli_warn = pli_warn_start.concat(pli, pli_warn_end) }

        //-----------DETERMINE BUCKLING STRESS AND IF ACTUATOR OVERSIZED-------------------
        var stemMatE = 0
        var length = 0
        var MoI = 0
        var buckling = 0
        var buck_safety_factor = 1
        if (stemMat == "17-4PH" || stemMat == "17-4PH cond H1150M" || stemMat == "17-4PH cond H900") { stemMatE = 28000 }
        else if (stemMat == "316 SS" || stemMat == "316L SS") { stemMatE = 24000 }
        else if (stemMat == "410 SS") { stemMatE = 29250 }
        else if (stemMat == "INC 718" || stemMat == "UNS N07718 (718)") { stemMatE = 29720 }
        else if (stemMat == "SUH660") { stemMatE = 30000 }
        else if (stemMat == "XM-19 (Nitronic 50)") { stemMatE = 28500 }
        else { stemMatE = 28000 }
        length = Math.max(plugstroke * 2, 12)
        MoI = (Math.PI / 4) * Math.pow(stemdia / 2, 4)
        buckling = (Math.pow(Math.PI, 2) * stemMatE * 1000 * MoI) / (Math.pow(length, 2) * buck_safety_factor)
        var buckling_warning = ""
        if (apply_req == "Apply Requirements" && availactforce_shutoff > buckling) { buckling_warning = "Actuator oversized.  May result in stem buckling!" }

        //-------------EVALUATION OF SPRING FORCE FOR DOUBLE ACTING PISTON

        var check_springForce = 1                      // 0 if not acceptable, 1 if acceptable


        alert("-------springpreload:"+springpreload)
        alert("------spring Rate:"+K)
        alert("------Stroke:"+Stk)

        alert("------ftlrunning:"+ftlrunning)
        alert("------ftlseat:"+ftlseat)

        alert("------ftcrunning:"+ftcrunning)
        alert("------ftcseat:"+ftcseat)




        if (failsprings == "Yes" && actaction == "Double") {
            if (springdir == "Open") {
                if (springpreload < ftlrunning && (springpreload + K * Stk) < ftlseat) { check_springForce = 0 }
                //	if(springpreload < Math.max(0,ftlseat,ftlrunning)) { check_springForce = 0 }
            }
            else {
                if (springpreload < Math.max(0, ftcseat * (-1), ftcrunning * (-1))) { check_springForce = 0 }
            }
        }

        //-----------DEFINE WARNINGS-------------------------------

        var warn_ftcseat = ""
        var warn_ftcrunning = ""
        var warn_ftlseat = ""
        var warn_ftlrunning = ""
        var warn_shutoff = ""
        var warn_actsize = ""
        var warn_combo = ""

        if (check_actsize == 0) { warn_actsize = "Actuator is undersized!" }
        if (check_ftcseat == 0) {
            if (actaction == "Single" && springdir == "Closed") { warn_ftcseat = " Insufficient spring to close on seat." }
            else { warn_ftcseat = " Insufficient thrust to close on seat." }
        }
        if (check_ftcrunning == 0) {
            if (actaction == "Single" && springdir == "Closed") { warn_ftcrunning = " Insuffcient spring to close at full stroke." }
            else { warn_ftcrunning = " Insuffcient thrust to close at full stroke." }
        }
        if (check_ftlseat == 0) {
            if (actaction == "Single" && springdir == "Open") { warn_ftlseat = " Insufficient spring to lift off seat." }
            else { warn_ftlseat = " Insufficient thrust to lift off seat." }
        }
        if (check_ftlrunning == 0) {
            if (actaction == "Single" && springdir == "Open") { warn_ftlrunning = " Insufficient spring to open to full stroke." }
            else { warn_ftlrunning = " Insufficient thrust to open to full stroke." }
        }
        if (check_shutoff == 0) {
            if (actaction == "Single" && springdir == "Closed") { warn_shutoff = "Insufficient spring to shutoff." }
            else { warn_shutoff = " Insufficient thrust to shutoff." }
        }
        warn_combo = warn_actsize.concat(warn_ftcseat, warn_ftcrunning, warn_ftlseat, warn_ftlrunning, warn_shutoff)
    }

    //-----------CREATE JSON OUTPUT----------------------------

    var reqactsizeJSON = ""

    if (actType != "Pneumatic") {
        ftcseat = 0; ftcrunning = 0; ftlseat = 0; ftlrunning = 0;
        thrusttoseat = 0; springpreload = 0; springcompload = 0; springrate = 0;
        reqactarea_ftcseat = 0; reqactarea_ftcrunning = 0; reqactarea_ftlseat = 0; reqactarea_ftlrunning = 0;
        reqactarea_shutoff = 0; reqactarea = 0; availactforce_ftcseat = 1; availactforce_ftcrunning = 1;
        availactforce_ftlseat = 1; availactforce_ftlrunning = 1; availactforce_shutoff = 1; check_ftcseat = 1;
        check_ftcrunning = 1; check_ftlseat = 1; check_ftlrunning = 1; check_shutoff = 1;
        check_actsize = 1; warn_combo = ""; springP1 = 0; springP2 = 0;
        check_springForce = 1;
    }

    var reqactsizeObj = {
        ftcseat: ftcseat, ftcrunning: ftcrunning, ftlseat: ftlseat,
        ftlrunning: ftlrunning, thrusttoseat: thrusttoseat, shutoffthrust: shutoffthrust,
        springpreload: springpreload,
        springcompload: springcompload, springrate: springrate, reqactarea_ftcseat: reqactarea_ftcseat,
        reqactarea_ftcrunning: reqactarea_ftcrunning, reqactarea_ftlseat: reqactarea_ftlseat, reqactarea_ftlrunning: reqactarea_ftlrunning,
        reqactarea_shutoff: reqactarea_shutoff, reqactarea: reqactarea,
        availactforce_ftcseat: availactforce_ftcseat, availactforce_ftcrunning: availactforce_ftcrunning,
        availactforce_ftlseat: availactforce_ftlseat, availactforce_ftlrunning: availactforce_ftlrunning,
        availactforce_shutoff: availactforce_shutoff,
        check_ftcseat: check_ftcseat, check_ftcrunning: check_ftcrunning, check_ftlseat: check_ftlseat,
        check_ftlrunning: check_ftlrunning, check_shutoff: check_shutoff, check_actsize: check_actsize,
        warn_combo: warn_combo, springP1: springP1, springP2: springP2,
        resmax: ResMax, spmax: SPMax, AT: AT,
        avail_pli: avail_pli, pli_warn: pli_warn,
        buckling: buckling, buckling_warning: buckling_warning,
        hunting: hunting, hunting_warn: hunting_warn, check_springForce: check_springForce
    }

    reqactsizeJSON = JSON.stringify(reqactsizeObj)
    return reqactsizeJSON
}

//-------------------------------------------------------------------------------------------------------------------------------
//-----------------------------------------------------------------------------------------------------------------------------
function actsize_actdetails_inputJSON(actType, actSiz, actStroke, press_sup_max, press_sup_min, press_set_min, sizing_opt, press_shutoff_in, press_shutoff_out, safefac_opt, safetyfactor,
    acttype, actmodel, actareain2, actinvolin3, actoutvolin3, actaction, actstrokein1000, failsprings, springdir, springdef, springpack, springinstload, springInstalledForce_STI_N,
    springrate, springP1, springP2, unit_act_length, unit_act_press, unit_act_force, unit_act_rate) {
    var outputJSON = ""
    let actSizNumber = 0;
    let sti_actinvolin3 = 0;
    let sti_actoutvolin3 = 0;
    let sti_LES_mm = 0;
    let sti_UES_mm = 0;

    if (actType != "Pneumatic") {
        sizing_opt = "Operating Conditions"; press_shutoff_in = 0; press_shutoff_out = 0; safefac_opt = "No";
        safetyfactor = 0; acttype = "Non"; actmodel = "-"; actareain2 = 0;
        actinvolin3 = 0; actoutvolin3 = 0; actaction = "Double"; actstrokein1000 = 0;
        failsprings = "No"; springdir = "Open"; springdef = "None"; springpack = "None";
        springinstload = 0; springrate = 0; springP1 = 0; springP2 = 0;
        unit_act_length = "mm"; unit_act_press = "kg/cm2"; unit_act_force = "N"; unit_act_rate = "N/mm";
    }

    if (actmodel == "SCV" || actmodel == "SCVM") {

        springrate = MyTwoWayLookup(Table_SpringDetail, springpack, "springRate_N/mm")
        var spring_freeLength = MyTwoWayLookup(Table_SpringDetail, springpack, "springLength_mm")
        var spring_compLength = MyTwoWayLookup(Table_SpringDetail, springpack, "Sn_nom_mm")
        springinstload = springInstalledForce_STI_N//springrate * (spring_freeLength - spring_compLength)
        actSizNumber = Number(actSiz.match(/\d+/)[0])
        actStrokeNumber = Number(actStroke.match(/\d+/)[0])
        actareain2 = (Math.PI / 4 * actSizNumber * actSizNumber / (25.4 * 25.4))
        sti_LES_mm = MyTwoWayLookup(Table01_BA_LES_SH_C, actSizNumber, actStrokeNumber) - 0
        sti_UES_mm = MyTwoWayLookup(Table01_BA_UES_SH_C, actSizNumber, actStrokeNumber) - 0
        sti_actinvolin3 = (sti_LES_mm / 25.4) * actareain2;
        sti_actoutvolin3 = ((sti_UES_mm + actStrokeNumber) / 25.4 * actareain2);

        actinvolin3 = sti_actinvolin3;
        actoutvolin3 = sti_actoutvolin3;


    }

    var outputObj = {
        presssupmax: press_sup_max, presssupmin: press_sup_min, presssetmin: press_set_min, sizingopt: sizing_opt, pressshutin: press_shutoff_in,
        pressshutout: press_shutoff_out, safefacopt: safefac_opt, safetyfactor: safetyfactor, acttype: acttype,
        actmodel: actmodel, actSiz: actSiz, actStroke: actStroke, actareain2: actareain2, actinvolin3: actinvolin3, actoutvolin3: actoutvolin3,
        actaction: actaction, actstrokein1000: actstrokein1000,
        failsprings: failsprings, springdir: springdir, springdef: springdef, springpack: springpack,
        springinstload: springinstload, springrate: springrate, springP1: springP1, springP2: springP2, sti_LES_mm: sti_LES_mm, sti_UES_mm: sti_UES_mm,
        unit_act_length: unit_act_length, unit_act_press: unit_act_press, unit_act_force: unit_act_force, unit_act_rate: unit_act_rate
    }

    outputJSON = JSON.stringify(outputObj)
    return outputJSON
}



//-----------------REQUIRED ACTUATOR THRUST BASED ON OPERATING CONDITIONS-----------------------------------------------------
function actsize_outputJSON(inputJSON, servcondsinJSON, servcondsoutJSON, vdinJSON, designJSON, cryogenicDef) {
    var inputObj = JSON.parse(inputJSON)
    var servcondsinObj = JSON.parse(servcondsinJSON)
    var servcondsoutObj = JSON.parse(servcondsoutJSON)
    var vdinObj = JSON.parse(vdinJSON)
    var designObj = JSON.parse(designJSON)

    var unit_pressserv = inputObj.unitpressserv; var unit_press_act = inputObj.unitpressact; var unit_distance = inputObj.unitdistance;
    var unit_area = inputObj.unitarea; var unit_force = inputObj.unitforce;
    var number_conditions = inputObj.numcond; var unit_pressshutoff = inputObj.unitpressdes;

    var model = vdinObj.model; var flowdir = vdinObj.flowdir; var seatleak = vdinObj.seatleak;
    var plugtype = vdinObj.plugtype; var plugseatdia = vdinObj.plugseatdia; var plugsealdia = vdinObj.plugsealdia;
    var plugstepdia = vdinObj.plugstepdia; var plugweight = vdinObj.plugweight; var plugstroke = vdinObj.plugstroke;
    var stemdia = vdinObj.stemdia; var plugsealtype = vdinObj.plugsealtype; var plugseallength = vdinObj.plugseallength;
    var plugsealcof = vdinObj.plugsealcof; var packingtype = vdinObj.packingtype; var packinglength = vdinObj.packinglength;
    var packingmaterial = vdinObj.packingmaterial; var packingcof = vdinObj.packingcof; var unitplugassy_length = vdinObj.unitplugassy_length;
    var unitplugassy_weight = vdinObj.unitplugassy_weight; var unitbodyassy_length = vdinObj.unitbodyassy_length;
    var seattype = vdinObj.seattype;
    var plugSize_mm = vdinObj.plugSize;
    var shutoff_press_in = unitconvert("pressure", designObj.shutoffpressin, unit_pressshutoff, 54);

    var array_press_in = [];
    var array_press_out = [];
    var array_condcheck = [];
    var array_results_dss_1008_VS = [];
    var dp_max = 0



    for (var i = 0; i < number_conditions; i++) {
        array_condcheck[i] = servcondsoutObj[i].condcheck;
        // array_press_in[i] = unitconvert("pressure",servcondsinObj[i].pressin,unit_pressserv,51);							
        // array_press_out[i] = unitconvert("pressure",servcondsinObj[i].pressout,unit_pressserv,51);
        array_press_in[i] = servcondsoutObj[i].pressin
        array_press_out[i] = servcondsoutObj[i].pressout
        if (array_press_in[i] - array_press_out[i] > dp_max) { dp_max = array_press_in[i] - array_press_out[i] }
        array_results_dss_1008_VS[i] = 0;

    }

    if (model == "VS") {

        for (var i = 0; i < number_conditions; i++) {
            array_condcheck[i] = servcondsoutObj[i].condcheck;

            if (array_condcheck[i] == 1) { array_press_in[i] = unitconvert("pressure", servcondsoutObj[i].pressin, unit_pressserv, 57); }

            shutoff_press_in = unitconvert("pressure", designObj.shutoffpressin, unit_pressshutoff, 57);
            array_results_dss_1008_VS[i] = calcActForcesDSS1008(model, plugtype, plugSize_mm, array_press_in[i], shutoff_press_in)

        }

    }

    var unit_pluglength_index = 0
    var unit_plugweight_index = 0
    var unit_bodylength_index = 0

    if (unitplugassy_length == "mm") { unit_pluglength_index = 33 } else if (unitplugassy_length == "cm") { unit_pluglength_index = 36 } else { unit_pluglength_index = 34 }
    if (unitbodyassy_length == "mm") { unit_bodylength_index = 33 } else if (unitbodyassy_length == "cm") { unit_bodylength_index = 36 } else { unit_bodylength_index = 34 }
    if (unitplugassy_weight == "kg") { unit_plugweight_index = 104 } else if (unitplugassy_weight == "lb") { unit_plugweight_index = 105 }

    //------DETERMINE REQUIRED PLI------

    var modelgroup = ""
    var pli = 0
    var leakclassfactor = 1

    if (model == "840GC" || model == "840G" || model == "840H" || model == "860G" || model == "860H" || model == "900D" || model == "840-3D" || model == "860-3D" || model == "840GF" || model == "840HF" || model == "860GF" || model == "860HF" || model == "840G-Plus" || model == "840H-Plus" || model == "840H-ESF" || model == "860G-ESF" || model == "860H-ESF" || model == "830T") { modelgroup = "Conventional" }
    else if (model == "100DSV" || model == "100DSV-LF" || model == "100DSV-OG" || model == "100DLC" || model == "100DR" || model == "100DR-3000" || model == "100DR-3750" || model == "100DPC" || model == "100DPC-MT" || model == "100DPC-S" || model == "BE") { modelgroup = "DRAG" }
    else if (model == "100MMT-SV") { modelgroup = "MMT" }
    else if (model == "100DMT") { modelgroup = "100DMT" }
    else if (model == "VS") { modelgroup = "VS" }
    else if (model == "AB370F" || model == "AB200" || model == "AB300") { modelgroup = "ABJ" }  //GES-2001_8.1.2
    else if (model == "860HPC" || model == "860HPC-HT") { modelgroup = "Choke" }
    else { modelgroup = "None" }

    plugseatdia = unitconvert("length", plugseatdia, unit_pluglength_index, 34)		// plug seat dia in inches

    switch (modelgroup) {
        case "Conventional":
            if (seattype == "Soft-Seat") {
                if (plugseatdia > 12.1) { pli = 100 } else if (plugseatdia > 4) { pli = 70 } else { pli = 40 }
            } else {
                if (seatleak == "ANSI Class III") { if (plugseatdia > 12.1) { pli = 70 } else { pli = 40 } }
                else if (seatleak == "ANSI Class IV") {
                    if (cryogenicDef == "Cryogenic") { pli = 300 }
                    else { if (plugseatdia > 12.1) { pli = 150 } else if (plugseatdia > 4) { pli = 70 } else { pli = 40 } }
                }
                else if (seatleak == "ANSI Class V") {
                    if (cryogenicDef == "Cryogenic") { pli = 700 }
                    else { if (plugseatdia > 12.1) { pli = 500 } else if (plugseatdia > 4) { pli = 350 } else { pli = 250 } }
                }
                else if (seatleak == "ANSI Class VI") {
                    if (cryogenicDef == "Cryogenic") { pli = 300 }
                    else { if (plugseatdia > 12.1) { pli = 100 } else if (plugseatdia > 4) { pli = 70 } else { pli = 40 } }
                }
                else { pli = 0 }
            }
            break;

        case "DRAG":
            if (seattype == "Soft-Seat") {
                pli = 100
            } else {
                if (seatleak == "ANSI Class III") { pli = 100 }
                else if (seatleak == "ANSI Class IV") { pli = 300 }
                else if (seatleak == "ANSI Class V") { pli = 500 }
                else if (seatleak == "ANSI Class VI") { pli = 100 }
                else { if (dp_max > 207) { pli = 1500 } else { pli = 1000 } }
            }
            break;

        case "MMT":
            if (seattype == "Soft-Seat") {
                pli = 100
            } else {
                if (seatleak == "ANSI Class III") { pli = 100 }
                else if (seatleak == "ANSI Class IV") { pli = 300 }
                else if (seatleak == "ANSI Class V") { pli = 500 }
                else if (seatleak == "ANSI Class VI") { pli = 100 }
                else { if (dp_max > 207) { pli = 1500 } else { pli = 1000 } }
            }
            break;

        case "100DMT":
            if (seattype == "Soft-Seat") {
                pli = 100
            } else {
                if (seatleak == "ANSI Class III") { pli = 40 }
                else if (seatleak == "ANSI Class IV") { pli = 60 }
                else if (seatleak == "ANSI Class V") { pli = 100 }
                else if (seatleak == "ANSI Class VI") { pli = 100 }
                else { pli = 0 }
            }
            break;

        case "ABJ":
            if (seatleak == "ANSI Class V") { leakclassfactor = 2.5 }
            pli = (shutoff_press_in * 0.0703 + 70.3) * (2.204622 * 25.4) / (83.76 * Math.PI) * leakclassfactor
            pli = Math.ceil(pli)
            break;

        case "Choke":
            pli = 300
            break;

        case "VS":
            if (seattype == "Soft-Seat") {
                pli = 100
            } else {
                if (seatleak == "ANSI Class III") { pli = 100 }
                else if (seatleak == "ANSI Class IV") { pli = 300 }
                else if (seatleak == "ANSI Class V") { pli = 500 }
                else if (seatleak == "ANSI Class VI") { pli = 100 }
                else { if (dp_max > 207) { pli = 1500 } else { pli = 1000 } }
            }
            break;

    }

    //----DETERMINE LOADS FOR EACH CONDITION-----

    var seal_friction_load = []
    var seal_friction_load_shut = []
    var pack_friction_load = []
    var pack_friction_load_shut = []
    var hydforceseat = []
    var hydforceseatshut = []
    var hydforcerun = []
    var closeonseat = []
    var closeonseatshut = []
    var liftoffseat = []
    var liftoffseathunt = []
    var runningopen = []
    var runningclose = []
    var thrustonseat = []

    var plugsealmat = "Teflon"
    var graphoil = 4000
    var pcav = 0
    var plugseatarea = 0
    var plugsealarea = 0
    var plugsteparea = 0
    var stemarea = 0
    var stemdia_metric = stemdia       // only applied to packinglength for conventional graphite packing

    plugsealdia = unitconvert("length", plugsealdia, unit_pluglength_index, 34)		// dimension in inches	
    plugstepdia = unitconvert("length", plugstepdia, unit_pluglength_index, 34)		// dimension in inches	
    plugweight = unitconvert("weight", plugweight, unit_plugweight_index, 105)			// weight in lbs
    plugstroke = plugstroke / 1000													// dimension in inches	
    stemdia = unitconvert("length", stemdia, unit_pluglength_index, 34)				// dimension in inches	
    packinglength = unitconvert("length", packinglength, unit_bodylength_index, 34)	// dimension in inches	
    plugseallength = unitconvert("length", plugseallength, unit_pluglength_index, 34)	// dimension in inches	
    plugseatarea = (Math.PI / 4) * Math.pow(plugseatdia, 2)
    plugsealarea = (Math.PI / 4) * Math.pow(plugsealdia, 2)
    stemarea = (Math.PI / 4) * Math.pow(stemdia, 2)
    plugsteparea = (Math.PI / 4) * Math.pow(plugstepdia, 2)

    var shutoffthrust = Math.PI * plugseatdia * pli				// shutoff thust in lbs
    var ftlrunning = -1000000									// force to lift running in lbs
    var ftlseat = -1000000										// force to lift off seat in lbs
    var ftlseathunt = -1000000
    var ftcrunning = 1000000									// force to close running in lbs
    var ftcseat = 1000000										// force to close on seat in lbs
    var thrusttoseat = 0										// thrust to close and shutoff in lbs
    var plugfricmax = 0											// maximum plug seal friction in lbs
    var packfricmax = 0											// maximum packing friction in lbs
    var hydrunmax = -10000000									// highest positive hydraulic running force in lbs
    var hydrunmin = 10000000									// lowest negative hydraulic running force in lbs
    var ftcseat_shut = 1000000									// shutoff force to close on seat in lbs
    var ARstress_ratio = 1

    // Note: Positive force values mean actuator pulling up and negative force values mean actuator pushing down

    for (var i = 0; i < number_conditions; i++) {
        if (array_condcheck[i] == 1) {
            array_press_in[i] = unitconvert("pressure", array_press_in[i], 51, 54);	// pressure in psiG
            array_press_out[i] = unitconvert("pressure", array_press_out[i], 51, 54);	// pressure in psiG
            switch (plugsealtype) {
                case "Teflon": plugsealmat = "Teflon"; plugsealcof = 0.08; plugseallength = Math.max(plugseallength, 0.25); break;
                case "Teflon NBR": plugsealmat = "Teflon"; plugsealcof = 0.08; plugseallength = Math.max(plugseallength, 0.25); break;
                case "Teflon FKM": plugsealmat = "Teflon"; plugsealcof = 0.08; plugseallength = Math.max(plugseallength, 0.25); break;
                case "Teflon EPDM": plugsealmat = "Teflon"; plugsealcof = 0.08; plugseallength = Math.max(plugseallength, 0.25); break;
                case "Teflon+316SS": plugsealmat = "Teflon"; plugsealcof = 0.08; plugseallength = Math.max(plugseallength, 0.25); break;
                case "PTFE / Elgiloy": plugsealmat = "Teflon"; plugsealcof = 0.08; plugseallength = Math.max(plugseallength, 0.25); break;
                case "None": plugsealmat = "None"; plugsealcof = 0.0; break;
                case "Graphite": plugsealmat = "Graphoil"; plugsealcof = 0.15;
                    if (plugsealdia < 4) { plugseallength = Math.max(plugseallength, 0.173) } else if (plugsealdia >= 4 && plugsealdia < 6) { plugseallength = Math.max(plugseallength, 0.218) }
                    else if (plugsealdia >= 6 && plugsealdia <= 8) { plugseallength = Math.max(plugseallength, 0.313) } else { plugseallength = Math.max(plugseallength, 0.305) }; break;
                case "Piston Ring": plugsealmat = "Piston Ring"; plugsealcof = 0.25; plugseallength = Math.max(plugseallength, 0.125); break;
                case "Inconel": plugsealmat = "Piston Ring"; plugsealcof = 0.25; plugseallength = Math.max(plugseallength, 0.125); break;
                case "Saint Gobain": plugsealmat = "Cryogenic Single"; plugsealcof = 0.14; plugseallength = Math.max(plugseallength, 0.25); break;
                case "Cryogenic Single": plugsealmat = "Cryogenic Single"; plugsealcof = 0.14; plugseallength = Math.max(plugseallength, 0.25); break;
                case "Cryogenic Double": plugsealmat = "Cryogenic Double"; plugsealcof = 0.14; plugseallength = Math.max(plugseallength, 0.25); break;
            }
            switch (plugsealmat) {
                case "Teflon": seal_friction_load[i] = 1.3 * Math.PI * plugsealdia * plugsealcof * plugseallength * Math.abs((array_press_in[i] - array_press_out[i]) / 2); break;
                case "Graphoil": seal_friction_load[i] = 1.3 * Math.PI * plugsealdia * plugsealcof * plugseallength * (graphoil / 2); break;
                case "Piston Ring": seal_friction_load[i] = 1.3 * Math.PI * plugsealdia * plugsealcof * plugseallength * Math.abs((array_press_in[i] - array_press_out[i]) / 2); break;
                case "None": seal_friction_load[i] = 0; break;
                case "Cryogenic Single": seal_friction_load[i] = 100 * plugsealdia + 1.3 * Math.PI * plugsealdia * plugsealcof * plugseallength * Math.abs((array_press_in[i] - array_press_out[i]) / 2); break;
                case "Cryogenic Double": seal_friction_load[i] = 200 * plugsealdia + 1.3 * Math.PI * plugsealdia * plugsealcof * plugseallength * Math.abs((array_press_in[i] - array_press_out[i]) / 2); break;
            }
        } else { seal_friction_load[i] = 0 }

        if (array_condcheck[i] == 1) {
            if (flowdir == "Flow to Close (OTP)") { if (plugtype == "Unbalanced") { p_cav = array_press_in[i] } else { p_cav = array_press_out[i] } }
            else if (flowdir == "Flow to Open (UTP)") { if (plugtype == "Unbalanced") { p_cav = array_press_out[i] } else { p_cav = array_press_in[i] } }
            switch (packingmaterial) {
                case "Teflon": packingcof = 0.08; pack_friction_load[i] = Math.max(100, 1.3 * Math.PI * stemdia * packingcof * packinglength * p_cav / 2); break;
                case "Teflon (Virgin)": packingcof = 0.08; pack_friction_load[i] = Math.max(100, 1.3 * Math.PI * stemdia * packingcof * packinglength * p_cav / 2); break;
                case "PlusOne 300": packingcof = 0.08; pack_friction_load[i] = Math.max(100, 1.3 * Math.PI * stemdia * packingcof * packinglength * p_cav / 2); break;
                case "PlusOne 600": packingcof = 0.08; pack_friction_load[i] = Math.max(100, 1.3 * Math.PI * stemdia * packingcof * packinglength * p_cav / 2); break;
                case "LiveSeal B": packingcof = 0.08; pack_friction_load[i] = Math.max(100, 1.3 * Math.PI * stemdia * packingcof * packinglength * p_cav / 2); break;
                case "EEEasy-Seal v.1": packingcof = 0.04; pack_friction_load[i] = Math.max(100, 1.3 * Math.PI * stemdia * packingcof * packinglength * p_cav / 2); break;
                case "EEEasy-Seal v.2": packingcof = 0.04; pack_friction_load[i] = Math.max(100, 1.3 * Math.PI * stemdia * packingcof * packinglength * p_cav / 2); break;
                case "Graphite": if (modelgroup == "Conventional") { packingcof = 0.1; ARstress_ratio = 0.5; if (stemdia_metric == 10 || stemdia_metric == 16) { packinglength = 0.66437 } else if (stemdia_metric == 20) { packinglength = 0.78248 } else if (stemdia_metric == 25) { packinglength = 0.885827 } else if (stemdia_metric == 32) { packinglength = 1.003937 } else { packinglength = 1.077756 } } else { packingcof = 0.15; ARstress_ratio = 1 };
                    pack_friction_load[i] = Math.max(100, 1.3 * Math.PI * stemdia * packingcof * packinglength * (2250 + Math.max(0, p_cav - 2250) * 750 / 1750) * ARstress_ratio); break;
                case "Garlock 9001 QuickSet": packingcof = 0.15; pack_friction_load[i] = Math.max(100, 1.3 * Math.PI * stemdia * packingcof * packinglength * (2250 + Math.max(0, p_cav - 2250) * 750 / 1750)); break;
                case "Garlock EVSP 9000": packingcof = 0.15; pack_friction_load[i] = Math.max(100, 1.3 * Math.PI * stemdia * packingcof * packinglength * (2250 + Math.max(0, p_cav - 2250) * 750 / 1750)); break;
                case "NA": pack_friction_load[i] = 0; break;
            }
        } else { pack_friction_load[i] = 0 }

        if (array_condcheck[i] == 1) {
            switch (flowdir) {
                case "Flow to Close (OTP)": if (plugtype == "Balanced") { hydforceseat[i] = (array_press_out[i] - array_press_in[i]) * plugsealarea + (array_press_in[i] - array_press_out[i]) * plugseatarea - (array_press_out[i] * stemarea) }
                else if (plugtype == "Pressurized") { hydforceseat[i] = 0.1 * (array_press_out[i] - array_press_in[i]) * plugsealarea + 0.1 * (array_press_in[i] - array_press_out[i]) * plugseatarea - (array_press_out[i] * stemarea) }
                else { hydforceseat[i] = (array_press_in[i]) * (plugseatarea - stemarea) - (array_press_out[i]) * plugseatarea }; break;
                case "Flow to Open (UTP)": if (plugtype == "Balanced") { hydforceseat[i] = (array_press_in[i] - array_press_out[i]) * plugsealarea + (array_press_out[i] - array_press_in[i]) * plugseatarea - (array_press_in[i] * stemarea) }
                else { hydforceseat[i] = (array_press_out[i]) * (plugseatarea - stemarea) - (array_press_in[i]) * plugseatarea }; break;
            }
        } else { hydforceseat[i] = 0 }



        //----------------------calculate hydforceseat, seal friction & packing friction forces for shut-off condition----------------------------------------

        if (array_condcheck[i] == 1) {
            switch (plugsealtype) {
                case "Teflon": plugsealmat = "Teflon"; plugsealcof = 0.08; plugseallength = Math.max(plugseallength, 0.25); break;
                case "Teflon NBR": plugsealmat = "Teflon"; plugsealcof = 0.08; plugseallength = Math.max(plugseallength, 0.25); break;
                case "Teflon FKM": plugsealmat = "Teflon"; plugsealcof = 0.08; plugseallength = Math.max(plugseallength, 0.25); break;
                case "Teflon EPDM": plugsealmat = "Teflon"; plugsealcof = 0.08; plugseallength = Math.max(plugseallength, 0.25); break;
                case "Teflon+316SS": plugsealmat = "Teflon"; plugsealcof = 0.08; plugseallength = Math.max(plugseallength, 0.25); break;
                case "PTFE / Elgiloy": plugsealmat = "Teflon"; plugsealcof = 0.08; plugseallength = Math.max(plugseallength, 0.25); break;
                case "None": plugsealmat = "None"; plugsealcof = 0.0; break;
                case "Graphite": plugsealmat = "Graphoil"; plugsealcof = 0.15;
                    if (plugsealdia < 4) { plugseallength = Math.max(plugseallength, 0.173) } else if (plugsealdia >= 4 && plugsealdia < 6) { plugseallength = Math.max(plugseallength, 0.218) }
                    else if (plugsealdia >= 6 && plugsealdia <= 8) { plugseallength = Math.max(plugseallength, 0.313) } else { plugseallength = Math.max(plugseallength, 0.305) }; break;
                case "Piston Ring": plugsealmat = "Piston Ring"; plugsealcof = 0.25; plugseallength = Math.max(plugseallength, 0.125); break;
                case "Inconel": plugsealmat = "Piston Ring"; plugsealcof = 0.25; plugseallength = Math.max(plugseallength, 0.125); break;
                case "Saint Gobain": plugsealmat = "Cryogenic Single"; plugsealcof = 0.14; plugseallength = Math.max(plugseallength, 0.25); break;
                case "Cryogenic Single": plugsealmat = "Cryogenic Single"; plugsealcof = 0.14; plugseallength = Math.max(plugseallength, 0.25); break;
                case "Cryogenic Double": plugsealmat = "Cryogenic Double"; plugsealcof = 0.14; plugseallength = Math.max(plugseallength, 0.25); break;
            }
            switch (plugsealmat) {
                case "Teflon": seal_friction_load_shut[i] = 1.3 * Math.PI * plugsealdia * plugsealcof * plugseallength * Math.abs((shutoff_press_in) / 2); break;
                case "Graphoil": seal_friction_load_shut[i] = 1.3 * Math.PI * plugsealdia * plugsealcof * plugseallength * (graphoil / 2); break;
                case "Piston Ring": seal_friction_load_shut[i] = 1.3 * Math.PI * plugsealdia * plugsealcof * plugseallength * Math.abs((shutoff_press_in) / 2); break;
                case "None": seal_friction_load_shut[i] = 0; break;
                case "Cryogenic Single": seal_friction_load_shut[i] = 100 * plugsealdia + 1.3 * Math.PI * plugsealdia * plugsealcof * plugseallength * Math.abs((shutoff_press_in) / 2); break;
                case "Cryogenic Double": seal_friction_load_shut[i] = 200 * plugsealdia + 1.3 * Math.PI * plugsealdia * plugsealcof * plugseallength * Math.abs((shutoff_press_in) / 2); break;
            }
        } else { seal_friction_load_shut[i] = 0 }

        if (array_condcheck[i] == 1) {
            if (flowdir == "Flow to Close (OTP)") { if (plugtype == "Unbalanced") { p_cav = shutoff_press_in } else { p_cav = 14.7 } }
            else if (flowdir == "Flow to Open (UTP)") { if (plugtype == "Unbalanced") { p_cav = 14.7 } else { p_cav = shutoff_press_in } }
            switch (packingmaterial) {
                case "Teflon": packingcof = 0.08; pack_friction_load_shut[i] = Math.max(100, 1.3 * Math.PI * stemdia * packingcof * packinglength * p_cav / 2); break;
                case "Teflon (Virgin)": packingcof = 0.08; pack_friction_load_shut[i] = Math.max(100, 1.3 * Math.PI * stemdia * packingcof * packinglength * p_cav / 2); break;
                case "PlusOne 300": packingcof = 0.08; pack_friction_load_shut[i] = Math.max(100, 1.3 * Math.PI * stemdia * packingcof * packinglength * p_cav / 2); break;
                case "PlusOne 600": packingcof = 0.08; pack_friction_load_shut[i] = Math.max(100, 1.3 * Math.PI * stemdia * packingcof * packinglength * p_cav / 2); break;
                case "LiveSeal B": packingcof = 0.08; pack_friction_load_shut[i] = Math.max(100, 1.3 * Math.PI * stemdia * packingcof * packinglength * p_cav / 2); break;
                case "EEEasy-Seal v.1": packingcof = 0.04; pack_friction_load_shut[i] = Math.max(100, 1.3 * Math.PI * stemdia * packingcof * packinglength * p_cav / 2); break;
                case "EEEasy-Seal v.2": packingcof = 0.04; pack_friction_load_shut[i] = Math.max(100, 1.3 * Math.PI * stemdia * packingcof * packinglength * p_cav / 2); break;
                case "Graphite": if (modelgroup == "Conventional") { packingcof = 0.1; ARstress_ratio = 0.5; if (stemdia_metric == 10 || stemdia_metric == 16) { packinglength = 0.66437 } else if (stemdia_metric == 20) { packinglength = 0.78248 } else if (stemdia_metric == 25) { packinglength = 0.885827 } else if (stemdia_metric == 32) { packinglength = 1.003937 } else { packinglength = 1.077756 } } else { packingcof = 0.15; ARstress_ratio = 1 };
                    pack_friction_load_shut[i] = Math.max(100, 1.3 * Math.PI * stemdia * packingcof * packinglength * (2250 + Math.max(0, p_cav - 2250) * 750 / 1750) * ARstress_ratio); break;
                case "Garlock 9001 QuickSet": packingcof = 0.15; pack_friction_load_shut[i] = Math.max(100, 1.3 * Math.PI * stemdia * packingcof * packinglength * (2250 + Math.max(0, p_cav - 2250) * 750 / 1750)); break;
                case "Garlock EVSP 9000": packingcof = 0.15; pack_friction_load_shut[i] = Math.max(100, 1.3 * Math.PI * stemdia * packingcof * packinglength * (2250 + Math.max(0, p_cav - 2250) * 750 / 1750)); break;
                case "NA": pack_friction_load[i] = 0; break;
            }
        } else { pack_friction_load_shut[i] = 0 }


        if (array_condcheck[i] == 1) {
            switch (flowdir) {
                case "Flow to Close (OTP)": if (plugtype == "Balanced") { hydforceseatshut[i] = (shutoff_press_in * plugseatarea) - (shutoff_press_in * plugsealarea) }
                else if (plugtype == "Pressurized") { hydforceseatshut[i] = 0.1 * (shutoff_press_in * plugseatarea) - 0.1 * (shutoff_press_in * plugsealarea) }
                else { hydforceseatshut[i] = (shutoff_press_in) * (plugseatarea - stemarea) }; break;
                case "Flow to Open (UTP)": if (plugtype == "Balanced") { hydforceseatshut[i] = shutoff_press_in * (plugsealarea - plugseatarea - stemarea) }
                else { hydforceseatshut[i] = (-1) * shutoff_press_in * plugseatarea }; break;
            }
        } else { hydforceseatshut[i] = 0 }


        //-----------------------------------------------------------

        if (array_condcheck[i] == 1) {
            switch (flowdir) {
                case "Flow to Close (OTP)": if (plugtype == "Balanced") { hydforcerun[i] = (array_press_out[i] - array_press_in[i]) * plugsealarea + (array_press_in[i] - array_press_out[i]) * plugsteparea - (array_press_out[i] * stemarea) }
                else if (plugtype == "Pressurized") { hydforcerun[i] = 0.1 * (array_press_out[i] - array_press_in[i]) * plugsealarea + 0.1 * (array_press_in[i] - array_press_out[i]) * plugsteparea - (array_press_out[i] * stemarea) }
                else { hydforcerun[i] = (array_press_in[i]) * (plugsteparea - stemarea) - (array_press_out[i] * stemarea) }; break;
                case "Flow to Open (UTP)": if (plugtype == "Balanced") { hydforcerun[i] = (array_press_in[i] - array_press_out[i]) * plugsealarea + (array_press_out[i] - array_press_in[i]) * plugsteparea - (array_press_in[i] * stemarea) }
                else { hydforcerun[i] = (array_press_out[i] - array_press_in[i]) * plugsteparea - (array_press_out[i] * stemarea) }; break;
            }
        } else { hydforcerun[i] = 0 }

        closeonseat[i] = plugweight + hydforceseat[i] - seal_friction_load[i] - pack_friction_load[i]
        closeonseatshut[i] = plugweight + hydforceseatshut[i] - seal_friction_load_shut[i] - pack_friction_load_shut[i]
        runningclose[i] = plugweight + hydforcerun[i] - seal_friction_load[i] - pack_friction_load[i]
        liftoffseat[i] = plugweight + hydforceseat[i] + seal_friction_load[i] + pack_friction_load[i]
        runningopen[i] = plugweight + hydforcerun[i] + seal_friction_load[i] + pack_friction_load[i]
        thrustonseat[i] = Math.min(closeonseat[i], closeonseatshut[i]) - shutoffthrust
        liftoffseathunt[i] = plugweight + hydforceseatshut[i] + 0.3 * (seal_friction_load[i] + pack_friction_load[i])

      

        if (closeonseat[i] < ftcseat_shut) { ftcseat_shut = Math.min(closeonseat[i], closeonseatshut[i]) }
        if (closeonseat[i] < ftcseat) { ftcseat = closeonseat[i] }
        if (runningclose[i] < ftcrunning) { ftcrunning = runningclose[i] }
        if (liftoffseat[i] > ftlseat) { ftlseat = liftoffseat[i] }
        if (runningopen[i] > ftlrunning) { ftlrunning = runningopen[i] }
        if (seal_friction_load[i] > plugfricmax) { plugfricmax = seal_friction_load[i] }
        if (pack_friction_load[i] > packfricmax) { packfricmax = pack_friction_load[i] }
        if (hydforcerun[i] > hydrunmax) { hydrunmax = hydforcerun[i] }
        if (hydforcerun[i] < hydrunmin) { hydrunmin = hydforcerun[i] }
        if (liftoffseathunt[i] > ftlseathunt) { ftlseathunt = liftoffseathunt[i] }
    }

    thrusttoseat = ftcseat_shut - shutoffthrust

    if (model == "VS") {


        ftlrunning = -1000000;
        ftlseat = -1000000
        ftcrunning = 1000000
        ftcseat = 1000000;
        hydrunmax = -10000000;
        hydrunmin = 10000000;
        ftcseat_shut = 1000000;
        thrusttoseat = 0;
        plugfricmax = 0;
        packfricmax = 0;

        const unit_force_N = 19;
        const unit_force_lbf = 20;

        // NOTE: Forces coming out from dss-1008 are in Newton so converting them here in lbf, just for consistency


        for (var i = 0; i < number_conditions; i++) {


            //array_results_dss_1008_VS[i] = calcActForcesDSS1008(model, plugtype, plugSize_mm, array_press_in[i], shutoff_press_in);

            closeonseat[i] = -1 * (unitconvert("force", array_results_dss_1008_VS[i].reqForce_closeOnSeat, unit_force_N, unit_force_lbf));
            liftoffseat[i] = (unitconvert("force", array_results_dss_1008_VS[i].reqForce_liftFromSeat, unit_force_N, unit_force_lbf));
            runningopen[i] = (unitconvert("force", array_results_dss_1008_VS[i].reqForce_lift_running, unit_force_N, unit_force_lbf));
            runningclose[i] = -1 * (unitconvert("force", array_results_dss_1008_VS[i].reqForce_close_running, unit_force_N, unit_force_lbf));
            thrustonseat[i] = -1 * (unitconvert("force", array_results_dss_1008_VS[i].reqForce_closeOnSeat, unit_force_N, unit_force_lbf));
            closeonseatshut[i] = (unitconvert("force", array_results_dss_1008_VS[i].reqForce_closeOnSeat, unit_force_N, unit_force_lbf));
            hydforcerun[i] = (unitconvert("force", array_results_dss_1008_VS[i].fluidForce_running, unit_force_N, unit_force_lbf));
            hydforceseat[i] = (unitconvert("force", array_results_dss_1008_VS[i].fluidShutoff_Force, unit_force_N, unit_force_lbf));
            pack_friction_load[i] = (unitconvert("force", array_results_dss_1008_VS[i].stuffingBoxFriction_Force, unit_force_N, unit_force_lbf));
            seal_friction_load[i] = (unitconvert("force", array_results_dss_1008_VS[i].staticFriction_Force_running, unit_force_N, unit_force_lbf));




            if (closeonseat[i] < ftcseat) { ftcseat = closeonseat[i] }
            if (liftoffseat[i] > ftlseat) { ftlseat = liftoffseat[i] }
            if (runningopen[i] > ftlrunning) { ftlrunning = runningopen[i] }
            if (runningclose[i] < ftcrunning) { ftcrunning = runningclose[i] }

            thrusttoseat = ftcseat
            shutoffthrust = Math.abs(ftcseat)

            if (seal_friction_load[i] > plugfricmax) { plugfricmax = seal_friction_load[i] }
            if (pack_friction_load[i] > packfricmax) { packfricmax = pack_friction_load[i] }
            if (hydforcerun[i] > hydrunmax) { hydrunmax = hydforcerun[i] }
            if (hydforcerun[i] < hydrunmin) { hydrunmin = hydforcerun[i] }


        }


    }


    //----CREATE JSON OUTPUT-----
    var actsizearrayObj = []
    for (var i = 0; i < number_conditions; i++) {
        var step = {
            sealfrictionload: seal_friction_load[i],
            packfrictionload: pack_friction_load[i],
            hydforceseat: hydforceseat[i],
            hydforcerun: hydforcerun[i],
            closeonseat: closeonseat[i],
            closeonseatshut: closeonseatshut[i],
            liftoffseat: liftoffseat[i],
            runningopen: runningopen[i],
            runningclose: runningclose[i],
            thrustonseat: thrustonseat[i],
            dss_1008_VS: array_results_dss_1008_VS[i],
        };
        actsizearrayObj.push(step);
    }

    var actsizeOutput = {
        model,
        pli,
        shutoffthrust,
        ftlrunning,
        ftlseat,
        ftlseathunt,
        ftcrunning,
        ftcseat,
        thrusttoseat,
        plugfricmax,
        packfricmax,
        hydrunmax,
        hydrunmin,
        ftcseat_shut,
        Conds: actsizearrayObj,
    }

    var actsizeoutJSON = JSON.stringify(actsizeOutput)

    return actsizeoutJSON
}
//-------------------------------------------------------------------------------------------
function actsize_valvedetails_inputJSON(model, flowdir, seatleak, plugtype, plugseatdia, plugsealdia, plugstepdia, plugweight, plugstroke, stemdia,
    plugsealtype, plugseallength, plugsealcof, packingtype, packinglength, packingmaterial, packingcof, unitplugassy_length,
    unitplugassy_weight, unitbodyassy_length, actType, stemMat, plugSize) {
    var vdinJSON = ""
    var vdin_object = {
        model: model, flowdir: flowdir, seatleak: seatleak, plugtype: plugtype,
        plugseatdia: plugseatdia, plugsealdia: plugsealdia, plugstepdia: plugstepdia, plugweight: plugweight,
        plugstroke: plugstroke, stemdia: stemdia, plugsealtype: plugsealtype, plugseallength: plugseallength,
        plugsealcof: plugsealcof, packingtype: packingtype, packinglength: packinglength, packingmaterial: packingmaterial,
        packingcof: packingcof,
        unitplugassy_length: unitplugassy_length,
        unitplugassy_weight: unitplugassy_weight,
        unitbodyassy_length: unitbodyassy_length,
        actType: actType,
        stemMat: stemMat,
        plugSize: plugSize
    }
    vdinJSON = JSON.stringify(vdin_object)
    return vdinJSON
}
//--------------------------------------------------------------------------------------------

// Calculate the required actuator area to prevent bath sink effect for LST trim
// Return the calculated area with insq.
function actReqAreaLST(pceSty, actModel, actSupplyPressMax, actSetPress, pressure_diff_max_cond, unit_index_pressDiff, unit_index_actPress, seatContactDia) {
    let reqAct_Area = 0
    let seatContactArea = Math.pow(seatContactDia, 2) / 4 * Math.PI  //unit of area is mm2
    let actSupplyPress = 0.00001
    let pressThrottling = unitconvert("pressure drop", pressure_diff_max_cond, unit_index_pressDiff, 70)  //convert pressure to kg/cm2

    if (pceSty == "Anti-Cav (1-stage)-LST" || pceSty == "Anti-Cav (2-stage)-LST") {
        if (actModel == "MSD-III") {
            switch (actSetPress) {
                case "5 kg/cm2":
                    actSupplyPress = 5;
                    break;
                case "4.2 kg/cm2":
                    actSupplyPress = 4.2;
                    break;
                case "3.2 kg/cm2":
                    actSupplyPress = 3.2;
                    break;
            }
        } else {
            actSupplyPress = unitconvert("pressure", actSupplyPressMax, unit_index_actPress, 62);  //convert pressure to kg/cm2G
            actSupplyPress = Math.min(actSupplyPress, 7);
        }
        reqAct_Area = pressThrottling * seatContactArea / (0.5 * actSupplyPress)
    }

    return reqAct_Area = unitconvert("area", reqAct_Area, 2, 3)  //convert area to in2
}