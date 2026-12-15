//last update: 2024-04-07 // Ravi Tripathi

//---JSON OF PLUG DETAILS-----------------------------------------------


function ESWS_plug_JSON(dia_seatContact, dia_plugStep, dia_plugSeal, dia_stem, seal_CoF, seal_len, pkg_CoF, pkg_len, weight_plug, plug_type, flow_dir, seat_leak,
    pilotSeat_area, pilotSeat_alpha, pilot_area, pilot_alpha, balance_area, balance_alpha, guide_area, guide_alpha, seal_type, stroke, pilotBore_mm, pilotSealDia_mm, seatSealID_mm, seatSealOD_mm, retainerHoleDia, retainerHoleQty) {

    stroke = Math.round(stroke / 1000 * 25.4 * 10) / 10
    var outputObj = {
        dia_seatContact: dia_seatContact, dia_plugStep: dia_plugStep, dia_plugSeal: dia_plugSeal, dia_stem: dia_stem,
        seal_CoF: seal_CoF, seal_len: seal_len, pkg_CoF: pkg_CoF, pkg_len: pkg_len,
        weight_plug: weight_plug, plug_type: plug_type, flow_dir: flow_dir, seat_leak: seat_leak,
        pilotSeat_area: pilotSeat_area, pilotSeat_alpha: pilotSeat_alpha, pilot_area: pilot_area, pilot_alpha: pilot_alpha,
        balance_area: balance_area, balance_alpha: balance_alpha, guide_area: guide_area, guide_alpha: guide_alpha,
        seal_type: seal_type, stroke: stroke, pilotBore_mm: pilotBore_mm, pilotSealDia_mm: pilotSealDia_mm, seatSealID_mm: seatSealID_mm, seatSealOD_mm: seatSealOD_mm, retainerHoleDia: retainerHoleDia, retainerHoleQty: retainerHoleQty,
    }
    var outputJSON = ""
    outputJSON = JSON.stringify(outputObj)
    return outputJSON;
}


function SiRA_plug_JSON(dia_seatContact, dia_plugStep, dia_plugSeal, dia_stem, seal_CoF, seal_len, pkg_CoF, pkg_len, weight_plug, plug_type, flow_dir, seat_leak, seal_type, stroke) {

    var outputObj = {
        dia_seatContact: dia_seatContact, dia_plugStep: dia_plugStep, dia_plugSeal: dia_plugSeal, dia_stem: dia_stem,
        seal_CoF: seal_CoF, seal_len: seal_len, pkg_CoF: pkg_CoF, pkg_len: pkg_len,
        weight_plug: weight_plug, plug_type: plug_type, flow_dir: flow_dir, seat_leak: seat_leak,
        seal_type: seal_type, stroke: stroke,
    }
    var outputJSON = ""
    outputJSON = JSON.stringify(outputObj)
    return outputJSON;
}

function BTG_plug_JSON(dia_seatContact, dia_plugStep, dia_plugSeal, dia_stem, seal_CoF, seal_len, pkg_CoF, pkg_len, weight_plug, plug_type, flow_dir, seat_leak,
    pilotSeat_area, pilotSeat_alpha, pilot_area, pilot_alpha, balance_area, balance_alpha, guide_area, guide_alpha, seal_type, stroke) {

    stroke = Math.round(stroke / 1000 * 25.4 * 10) / 10
    var outputObj = {
        dia_seatContact: dia_seatContact, dia_plugStep: dia_plugStep, dia_plugSeal: dia_plugSeal, dia_stem: dia_stem,
        seal_CoF: seal_CoF, seal_len: seal_len, pkg_CoF: pkg_CoF, pkg_len: pkg_len,
        weight_plug: weight_plug, plug_type: plug_type, flow_dir: flow_dir, seat_leak: seat_leak,
        pilotSeat_area: pilotSeat_area, pilotSeat_alpha: pilotSeat_alpha, pilot_area: pilot_area, pilot_alpha: pilot_alpha,
        balance_area: balance_area, balance_alpha: balance_alpha, guide_area: guide_area, guide_alpha: guide_alpha,
        seal_type: seal_type, stroke: stroke,
    }
    var outputJSON = ""
    outputJSON = JSON.stringify(outputObj)
    return outputJSON;
}

function NBSE_VBSE_plug_JSON(dia_seatContact, dia_plugStep, dia_plugSeal, dia_stem, seal_CoF, seal_len, pkg_CoF, pkg_len, weight_plug, plug_type, flow_dir, seat_leak,
    pilotSeat_area, pilotSeat_alpha, pilot_area, pilot_alpha, balance_area, balance_alpha, guide_area, guide_alpha, seal_type, stroke) {

    stroke = Math.round(stroke / 1000 * 25.4 * 10) / 10
    var outputObj = {
        dia_seatContact: dia_seatContact, dia_plugStep: dia_plugStep, dia_plugSeal: dia_plugSeal, dia_stem: dia_stem,
        seal_CoF: seal_CoF, seal_len: seal_len, pkg_CoF: pkg_CoF, pkg_len: pkg_len,
        weight_plug: weight_plug, plug_type: plug_type, flow_dir: flow_dir, seat_leak: seat_leak,
        pilotSeat_area: pilotSeat_area, pilotSeat_alpha: pilotSeat_alpha, pilot_area: pilot_area, pilot_alpha: pilot_alpha,
        balance_area: balance_area, balance_alpha: balance_alpha, guide_area: guide_area, guide_alpha: guide_alpha,
        seal_type: seal_type, stroke: stroke,
    }
    var outputJSON = ""
    outputJSON = JSON.stringify(outputObj)
    return outputJSON;
}

function DRAG_plug_JSON(dia_seatContact, dia_plugStep, dia_plugSeal, dia_stem, seal_CoF, seal_len, pkg_CoF, pkg_len, weight_plug, plug_type, flow_dir, seat_leak,
    pilotSeat_area, pilotSeat_alpha, pilot_area, pilot_alpha, balance_area, balance_alpha, guide_area, guide_alpha, seal_type, stroke) {

    stroke = Math.round(stroke / 1000 * 25.4 * 10) / 10
    var outputObj = {
        dia_seatContact: dia_seatContact, dia_plugStep: dia_plugStep, dia_plugSeal: dia_plugSeal, dia_stem: dia_stem,
        seal_CoF: seal_CoF, seal_len: seal_len, pkg_CoF: pkg_CoF, pkg_len: pkg_len,
        weight_plug: weight_plug, plug_type: plug_type, flow_dir: flow_dir, seat_leak: seat_leak,
        pilotSeat_area: pilotSeat_area, pilotSeat_alpha: pilotSeat_alpha, pilot_area: pilot_area, pilot_alpha: pilot_alpha,
        balance_area: balance_area, balance_alpha: balance_alpha, guide_area: guide_area, guide_alpha: guide_alpha,
        seal_type: seal_type, stroke: stroke,
    }
    var outputJSON = ""
    outputJSON = JSON.stringify(outputObj)
    return outputJSON;
}

//----------------------------------------------------------------------------------------------------------------------------------------------------------
//---REQUIRED ACTUATOR FORCES-------------------------------------------

function act_plugForces(inputJSON, resultJSON, desJSON, plugESWSJSON, plugBTGJSON, plugNBSEJSON, plugSiRAJSON, plugDRAGJSON, technology, actsizingOp, shutoff_press, outlet_press, array_BTG_p2, array_NBSE_p2, array_SiRA_p2, array_BTG_pCage, array_NBSE_pCage, array_SiRA_pCage, array_DRAG_pCage) {

    // var inputObj = JSON.parse(inputJSON); 
    // var resultObj = JSON.parse(resultJSON); 
    // var plugBTGObj = JSON.parse(plugBTGJSON); 
    // var plugNBSEObj = JSON.parse(plugNBSEJSON);
    // var desObj = JSON.parse(desJSON); 
    // var plugSiRAObj = JSON.parse(plugSiRAJSON); 
    // var plugDRAGObj = JSON.parse(plugDRAGJSON); 
    // var plugESWSObj = JSON.parse(plugESWSJSON);

    var inputObj = safeParse(inputJSON, "inputJSON");
    var resultObj = safeParse(resultJSON, "resultJSON");
    var desObj = safeParse(desJSON, "desJSON");

    var plugESWSObj = safeParse(plugESWSJSON, "plugESWSJSON");
    var plugBTGObj = safeParse(plugBTGJSON, "plugBTGJSON");
    var plugNBSEObj = safeParse(plugNBSEJSON, "plugNBSEJSON");
    var plugSiRAObj = safeParse(plugSiRAJSON, "plugSiRAJSON");
    var plugDRAGObj = safeParse(plugDRAGJSON, "plugDRAGJSON");

    console.log("VALUE:", plugDRAGJSON);
    console.log("TYPE:", typeof plugDRAGJSON);
    console.log("LENGTH:", plugDRAGJSON && plugDRAGJSON.length);
    console.log("FIRST CHAR:", plugDRAGJSON && plugDRAGJSON[0]);

    if (!inputObj || !resultObj || !desObj) {
        console.error("Critical JSON missing. Function stopped.");
        return JSON.stringify({ error: "Invalid JSON input" });
    }



    //console.log("inputJSON preview:", inputJSON ? inputJSON.substring(0, 200) : null);
    //console.log("inputObj:", JSON.stringify(inputObj, null, 2));

    //alert("inputJSON"+inputJSON)






    var applyReq = inputObj.apply_req;
    var unit_pressure = inputObj.unit_pressure; var unit_press_des = inputObj.unit_press_des; var unit_force = inputObj.unit_force;
    let num_conds = inputObj.num_conds; //this variable is being changed in the code
    var unit_temperature = inputObj.unit_temperature; var unit_force = inputObj.unit_force;

    var flow_dir = plugESWSObj.flow_dir; var plug_type = plugESWSObj.plug_type; var seat_leak = plugESWSObj.seat_leak; var dia_seatContact = plugESWSObj.dia_seatContact;
    var dia_plugStep = plugESWSObj.dia_plugStep; var dia_plugSeal = plugESWSObj.dia_plugSeal; var dia_stem = plugESWSObj.dia_stem; var seal_CoF = plugESWSObj.seal_CoF;
    var seal_len = plugESWSObj.seal_len; var pkg_CoF = plugESWSObj.pkg_CoF; var pkg_len = plugESWSObj.pkg_len; var weight_plug = plugESWSObj.weight_plug;
    var seal_type = plugESWSObj.seal_type; var pilotSeat_area = plugESWSObj.pilotSeat_area; var pilotBore_mm = plugESWSObj.pilotBore_mm; var pilotSealDia_mm = plugESWSObj.pilotSealDia_mm;
    var seatSealID_mm = plugESWSObj.seatSealID_mm; var seatSealOD_mm = plugESWSObj.seatSealOD_mm; var retainerHoleDia = plugESWSObj.retainerHoleDia; var retainerHoleQty = plugESWSObj.retainerHoleQty;

    var desIn_press = desObj.despressin_steam; var desOut_press = desObj.despressout_steam; var desIn_temp = desObj.destempin_steam;

    //------Set PLI ------
    var PLI_plugseatDia = 0;
    var pli = 300;
    PLI_plugseatDia = unitconvert("length", dia_seatContact, 33, 34);			// plug seat dia in inches
    var seatSealID_in = unitconvert("length", seatSealID_mm, 33, 34);			// seat sealing ID in inches
    var plugFriction = unitconvert("force", 5 * seatSealID_mm, 19, 20);
    var shutoffthrust = Math.PI * PLI_plugseatDia * pli							// shutoff thrust in lbs

    //----DETERMINE MAX REQUIRED LOADS-----

    var plugseatarea = (Math.PI / 4) * Math.pow(dia_seatContact, 2); var plugsealarea = (Math.PI / 4) * Math.pow(dia_plugSeal, 2);
    var stemarea = (Math.PI / 4) * Math.pow(dia_stem, 2); var plugsteparea = (Math.PI / 4) * Math.pow(dia_plugStep, 2);
    var seatsealarea = (Math.PI / 4) * Math.pow(seatSealID_mm, 2); var pilotborearea = (Math.PI / 4) * Math.pow(pilotBore_mm, 2);
    var pilotsealarea = (Math.PI / 4) * Math.pow(pilotSealDia_mm, 2); var seatsealidarea = (Math.PI / 4) * Math.pow(seatSealID_mm, 2);
    var seatsealodarea = (Math.PI / 4) * Math.pow(seatSealOD_mm, 2);

    plugseatarea = unitconvert("area", plugseatarea, 2, 3); plugsealarea = unitconvert("area", plugsealarea, 2, 3);
    stemarea = unitconvert("area", stemarea, 2, 3); plugsteparea = unitconvert("area", plugsteparea, 2, 3);
    seatsealarea = unitconvert("area", seatsealarea, 2, 3); pilotborearea = unitconvert("area", pilotborearea, 2, 3);
    pilotsealarea = unitconvert("area", pilotsealarea, 2, 3); seatsealidarea = unitconvert("area", seatsealidarea, 2, 3);
    seatsealodarea = unitconvert("area", seatsealodarea, 2, 3);

    var array_press_in = []; var array_press_out = []; var dp_max = 0;
    var seal_friction_load = []; var pack_friction_load = []; var hydforceseat = []; var hydforcerun = [];
    var closeonseat = []; var liftoffseat = []; var runningopen = []; var runningclose = [];
    var press_above_plug = []; var hydraulic_shutoff = []; var hydforceseatpilotopen = []; var hydforceseatplugopen = [];
    var closeonseat_mainplug = []; var array_cagePress = []; var p1_cagepress = []; var pilotopenforce = [];
    var minactopenforcemainplug = [];

    //----Sizing based on Operating Conditions
    // Note: Positive force acting to close plug on seat, Negative force acting to lift plug off seat

    var ftlrunning = -1000000									// force to lift running in lbs
    var ftlseat = -1000000										// force to lift off seat in lbs
    var ftcrunning = -1000000									// force to close running in lbs
    var ftcseat = -1000000										// force to close on seat in lbs
    var ftcseatpilotopen = -1000000								// force to close on seat in lbs
    var ftcseatplugopen = -1000000								// force to close on seat in lbs
    var thrusttoseat = 0										// thrust to close and shutoff in lbs
    var plugfricmax = 0											// maximum plug seal friction in lbs
    var packfricmax = 0											// maximum packing friction in lbs
    var hydrunmax = -10000000									// highest positive hydraulic running force in lbs
    var hydshutmin = -1000000
    var ftc_mainPlug = 10000000										// ESWS Fluid force on main plug - closed
    weight_plug = weight_plug * 2.204 							// convert weight to lbs

    var Da = dia_stem + 6.5 * 2 	// packing OD for SiRA packing calcs
    var b = Da - dia_stem			// variable for SiRA packing calcs
    var u = 0.13					// variable for SiRA packing calcs
    var K = 0.8						// variable for SiRA packign calcs
    var p = 10						// variable for SiRA packing calcs, units are N/mm2
    var FB = (Math.pow(Da, 2) - Math.pow(dia_stem, 2)) * Math.PI / 4 * p

    var press_up_temp = 0;
    var press_down_temp = 0;
    var temp_up_temp = 0;

    if (actsizingOp == "Design Pressure" || actsizingOp == "Shutoff Pressure") { num_conds = 1 }

    for (var i = 0; i < num_conds; i++) {
        if (actsizingOp == "Operating Pressure") {
            if (applyReq == "Apply Requirements") {
                if (resultObj[i].condcheck == 1) {
                    press_up_temp = unitconvert("pressure", resultObj[i].steam_p1, unit_pressure, 51);
                    //			press_down_temp = unitconvert("pressure",resultObj[i].steam_p2,unit_pressure,51);
                    if (technology == "BTG") {
                        press_down_temp = unitconvert("pressure", array_BTG_p2[i], unit_pressure, 51);
                    } else if (technology == "Sulzer") {
                        press_down_temp = unitconvert("pressure", array_NBSE_p2[i], unit_pressure, 51);
                    } else if (technology == "B&R") {
                        press_down_temp = unitconvert("pressure", array_SiRA_p2[i], unit_pressure, 51);
                    } else if (technology == "DRAG") {
                        press_down_temp = unitconvert("pressure", array_DRAG_p2[i], unit_pressure, 51);
                    }
                    temp_up_temp = unitconvert("temperature", resultObj[i].steam_t1, unit_temperature, 83);
                    if (plug_type == "Pressurized") {
                        if (technology != "DRAG") {
                            press_above_plug[i] = PSplug_balance(press_up_temp, press_down_temp, temp_up_temp, technology, plugESWSJSON, plugBTGJSON, plugNBSEJSON)
                        } else {
                            press_above_plug[i] = array_DRAG_pap[i];
                        }
                        press_above_plug[i] = unitconvert("pressure", press_above_plug[i], 51, 53);
                    } else if (plug_type == "Balanced") {
                        if (flow_dir == "Flow to Close (OTP)") {
                            //					press_above_plug[i] = unitconvert("pressure",resultObj[i].steam_p2,unit_pressure,53);
                            if (technology == "BTG") {
                                press_above_plug[i] = unitconvert("pressure", array_BTG_p2[i], unit_pressure, 53);
                            } else if (technology == "Sulzer") {
                                press_above_plug[i] = unitconvert("pressure", array_NBSE_p2[i], unit_pressure, 53);
                            } else if (technology == "B&R") {
                                press_above_plug[i] = unitconvert("pressure", array_SiRA_p2[i], unit_pressure, 53);
                            } else if (technology == "DRAG") {
                                press_above_plug[i] = unitconvert("pressure", array_DRAG_p2[i], unit_pressure, 53);
                            }
                        } else {
                            press_above_plug[i] = unitconvert("pressure", resultObj[i].steam_p1, unit_pressure, 53);
                        }
                    } else if (plug_type == "Unbalanced") {
                        press_above_plug[i] = unitconvert("pressure", resultObj[i].steam_p1, unit_pressure, 53);
                    }
                    array_press_in[i] = unitconvert("pressure", resultObj[i].steam_p1, unit_pressure, 53);							// pressure in psiA			
                    //			array_press_out[i] = unitconvert("pressure",resultObj[i].steam_p2,unit_pressure,53);				// pressure in psiA
                    if (technology == "BTG") {
                        array_press_out[i] = unitconvert("pressure", array_BTG_p2[i], unit_pressure, 53);
                        array_cagePress[i] = unitconvert("pressure", array_BTG_pCage[i], unit_pressure, 53);
                    } else if (technology == "Sulzer") {
                        array_press_out[i] = unitconvert("pressure", array_NBSE_p2[i], unit_pressure, 53);
                        array_cagePress[i] = unitconvert("pressure", array_NBSE_pCage[i], unit_pressure, 53);
                    } else if (technology == "B&R") {
                        array_press_out[i] = unitconvert("pressure", array_SiRA_p2[i], unit_pressure, 53);
                        array_cagePress[i] = unitconvert("pressure", array_SiRA_pCage[i], unit_pressure, 53);
                    } else if (technology == "DRAG") {
                        array_press_out[i] = unitconvert("pressure", array_DRAG_p2[i], unit_pressure, 53);
                        array_cagePress[i] = unitconvert("pressure", array_DRAG_pCage[i], unit_pressure, 53);
                    }

                    if (array_press_in[i] - array_press_out[i] > dp_max) { dp_max = array_press_in[i] - array_press_out[i] }
                } else {
                    press_above_plug[i] = 14.7;
                    array_press_in[i] = 14.7;
                    array_press_out[i] = 14.7;
                    dp_max = 0;
                }
            } else {
                press_above_plug[i] = 14.7;
                array_press_in[i] = 14.7;
                array_press_out[i] = 14.7;
                dp_max = 0;
            }
        } else if (actsizingOp == "Design Pressure") {
            press_up_temp = unitconvert("pressure", desIn_press, unit_press_des, 51);
            press_down_temp = unitconvert("pressure", desOut_press, unit_press_des, 51);
            temp_up_temp = unitconvert("temperature", desIn_temp, unit_temperature, 83);
            if (plug_type == "Pressurized") {
                press_above_plug[0] = PSplug_balance(press_up_temp, press_down_temp, temp_up_temp, technology, plugESWSJSON, plugBTGJSON, plugNBSEJSON)
                press_above_plug[0] = unitconvert("pressure", press_above_plug[0], 51, 53);
            } else if (plug_type == "Balanced") {
                if (flow_dir == "Flow to Close (OTP)") {
                    press_above_plug[0] = unitconvert("pressure", desOut_press, unit_press_des, 53);
                } else {
                    press_above_plug[0] = unitconvert("pressure", desIn_press, unit_press_des, 53);
                }
            } else if (plug_type == "Unbalanced") {
                press_above_plug[0] = unitconvert("pressure", desIn_press, unit_press_des, 53);
            }
            array_press_in[0] = unitconvert("pressure", desIn_press, unit_press_des, 53);							// pressure in psiA			
            array_press_out[0] = unitconvert("pressure", desOut_press, unit_press_des, 53);						// pressure in psiA	

        } else if (actsizingOp == "Shutoff Pressure") {
            press_up_temp = unitconvert("pressure", shutoff_press, unit_press_des, 51);
            press_down_temp = unitconvert("pressure", outlet_press, unit_press_des, 51);
            temp_up_temp = unitconvert("temperature", desIn_temp, unit_temperature, 83);
            if (plug_type == "Pressurized") {
                press_above_plug[0] = PSplug_balance(press_up_temp, press_down_temp, temp_up_temp, technology, plugBTGJSON, plugNBSEJSON)
                press_above_plug[0] = unitconvert("pressure", press_above_plug[0], 51, 53);
            } else if (plug_type == "Balanced") {
                if (flow_dir == "Flow to Close (OTP)") {
                    press_above_plug[0] = 1
                } else {
                    press_above_plug[0] = unitconvert("pressure", shutoff_press, unit_press_des, 53);
                }
            } else if (plug_type == "Unbalanced") {
                press_above_plug[0] = unitconvert("pressure", shutoff_press, unit_press_des, 53);
            }
            array_press_in[0] = unitconvert("pressure", shutoff_press, unit_press_des, 53);						// pressure in psiA			
            //array_press_out[0] = 0 //[ma, 2023-10-12]: why 0? new line below									// pressure in psiA	
            array_press_out[0] = unitconvert("pressure", outlet_press, unit_press_des, 53);						// pressure in psiA	
        }

        //---Plug Seal Friction Load-----
        if (seal_type == "No Seal") { seal_friction_load[i] = 0 }
        else if (seal_type == "Graphite") { seal_friction_load[i] = 1.3 * Math.PI * (dia_plugSeal / 25.4) * seal_CoF * (seal_len / 25.4) * (4000 / 2) }
        else if (seal_type == "Piston Ring") { seal_friction_load[i] = 1.3 * Math.PI * (dia_plugSeal / 25.4) * seal_CoF * (seal_len / 25.4) * Math.abs((array_press_in[i] - array_press_out[i]) / 2) }

        //---Packing Friction Load-------
        if (technology == "B&R") {
            pack_friction_load[i] = FB / 2 * (1 - Math.exp(-2 * u * K * pkg_len / b)) * 0.2248
        } else {
            pack_friction_load[i] = Math.max(100, 1.3 * Math.PI * (dia_stem / 25.4) * pkg_CoF * (pkg_len / 25.4) * (2250 + Math.max(0, press_above_plug[i] - 2250) * 750 / 1750));
        }

        //---Hydraulic Force Seated------
        if (flow_dir == "Flow to Close (OTP)") {
            if (plug_type == "Balanced") { hydforceseat[i] = (array_press_in[i] - array_press_out[i]) * (plugseatarea - plugsealarea) - (array_press_out[i] - 14.7) * stemarea }
            else if (plug_type == "Pressurized") { hydforceseat[i] = (array_press_in[i] - array_press_out[i]) * (plugseatarea - plugsealarea) + (press_above_plug[i] - array_press_out[i]) * (plugseatarea - stemarea) - (array_press_out[i] - 14.7) * stemarea }
            else { hydforceseat[i] = (array_press_in[i] - 14.7) * (plugseatarea - stemarea) - (array_press_out[i] - 14.7) * plugseatarea }
        } else if (flow_dir == "Flow to Open (UTP)") {
            hydforceseat[i] = (array_press_out[i] - array_press_in[i]) * (plugseatarea - plugsealarea) - (array_press_in[i] - 14.7) * stemarea;
        } else { hydforceseat[i] = 0 };

        //---Hydraulic Force Running------
        if (flow_dir == "Flow to Close (OTP)") {
            if (plug_type == "Balanced") { hydforcerun[i] = (array_press_in[i] - array_press_out[i]) * (plugsteparea - plugsealarea) - (array_press_out[i] - 14.7) * stemarea }
            else if (plug_type == "Pressurized") { hydforcerun[i] = (array_press_in[i] - array_press_out[i]) * (plugsteparea - plugsealarea) + (press_above_plug[i] - array_press_out[i]) * (plugsealarea - stemarea) - (array_press_out[i] - 14.7) * stemarea }
            else { hydforcerun[i] = (array_press_in[i] - 14.7) * (plugsteparea - stemarea) - (array_press_out[i] - 14.7) * stemarea }
        } else if (flow_dir == "Flow to Open (UTP)") {
            hydforcerun[i] = (array_press_in[i] - array_press_out[i]) * plugsealarea + (array_press_out[i] - array_press_in[i]) * plugsteparea - (array_press_in[i] - 14.7) * stemarea
        } else { hydforcerun[i] = 0 };

        //---Hydraulic Shutoff force-----
        if (flow_dir == "Flow to Close (OTP)") {
            if (plug_type == "Balanced") { hydraulic_shutoff[i] = (array_press_in[i] - array_press_out[i]) * (plugseatarea - plugsealarea) - (array_press_out[i] - 14.7) * stemarea }
            else if (plug_type == "Pressurized") { hydraulic_shutoff[i] = (array_press_in[i] - array_press_out[i]) * plugseatarea - (array_press_out[i] - 14.7) * stemarea }
            else { hydraulic_shutoff[i] = (array_press_in[i] - array_press_out[i]) * plugsealarea - (array_press_out[i] - 14.7) * stemarea }
        } else if (flow_dir == "Flow to Open (UTP)") {
            hydraulic_shutoff[i] = (array_press_out[i] - array_press_in[i]) * (plugsteparea - plugsealarea) - (array_press_in[i] - 14.7) * stemarea;
        } else { hydraulic_shutoff[i] = 0 };


        //---Hydraulic Force Seated When Pilot Plug Open & Main Plug Open------
        p1_cagepress[i] = array_press_in[i] / array_cagePress[i]
        hydforceseatpilotopen[i] = (array_press_in[i]) * (seatsealarea - plugsealarea) + (array_press_out[i]) * (plugsealarea - pilotborearea) - (array_press_out[i]) * (seatsealarea - pilotborearea)
        hydforceseatplugopen[i] = (array_press_in[i]) * (plugsteparea - plugsealarea) + (array_press_in[i] / p1_cagepress[i]) * (plugsealarea - pilotborearea) - ((array_press_in[i] / p1_cagepress[i]) * (plugsteparea - pilotborearea)) - plugFriction
        pilotopenforce[i] = (pilotsealarea - stemarea) * array_press_in[i] - pilotsealarea * array_press_out[i] + pack_friction_load[i]
        minactopenforcemainplug[i] = (((seatsealodarea - plugsealarea) * array_press_in[i] + (plugsealarea - stemarea) * (press_above_plug[i]) - seatsealidarea * array_press_out[i]) * 1.1) + pack_friction_load[i] + plugFriction


        //------DETERMINE ESWS SEAT CONTACT STRESS (FLAT SEAT) & PLI (BUD SEAT)------
        closeonseat_mainplug[i] = ((seatsealarea - stemarea) * array_press_in[i]) - (seatsealarea * array_press_out[i])




        //---Required Actuator Forces---- 
        closeonseat[i] = seal_friction_load[i] + pack_friction_load[i] - weight_plug - hydforceseat[i]
        runningclose[i] = seal_friction_load[i] + pack_friction_load[i] - weight_plug - hydforcerun[i]
        liftoffseat[i] = seal_friction_load[i] + pack_friction_load[i] + weight_plug + hydforceseat[i]
        runningopen[i] = seal_friction_load[i] + pack_friction_load[i] + weight_plug + hydforcerun[i]

        if (closeonseat[i] > ftcseat) { ftcseat = closeonseat[i] }
        if (runningclose[i] > ftcrunning) { ftcrunning = runningclose[i] }
        if (liftoffseat[i] > ftlseat) { ftlseat = liftoffseat[i] }
        if (runningopen[i] > ftlrunning) { ftlrunning = runningopen[i] }
        if (seal_friction_load[i] > plugfricmax) { plugfricmax = seal_friction_load[i] }
        if (pack_friction_load[i] > packfricmax) { packfricmax = pack_friction_load[i] }
        if (hydforcerun[i] > hydrunmax) { hydrunmax = hydforcerun[i] }
        if (hydraulic_shutoff[i] > hydshutmin) { hydshutmin = hydraulic_shutoff[i] }
        if (hydforceseatpilotopen[i] > ftcseatpilotopen) { ftcseatpilotopen = hydforceseatpilotopen[i] }
        if (hydforceseatplugopen[i] > ftcseatplugopen) { ftcseatplugopen = hydforceseatplugopen[i] }
        if (closeonseat_mainplug[i] < ftc_mainPlug) { ftc_mainPlug = closeonseat_mainplug[i] }

        array_press_in[i] = Math.round(unitconvert("pressure", array_press_in[i], 53, unit_pressure) * 10) / 10;
        array_press_out[i] = Math.round(unitconvert("pressure", array_press_out[i], 53, unit_pressure) * 10) / 10;
        press_above_plug[i] = Math.round(unitconvert("pressure", press_above_plug[i], 53, unit_pressure) * 10) / 10;
        array_cagePress[i] = Math.round(unitconvert("pressure", array_cagePress[i], 53, unit_pressure) * 10) / 10;
        seal_friction_load[i] = Math.round(unitconvert("force", seal_friction_load[i], 20, unit_force) * 10) / 10;
        pack_friction_load[i] = Math.round(unitconvert("force", pack_friction_load[i], 20, unit_force) * 10) / 10;
        hydforceseat[i] = Math.round(unitconvert("force", hydforceseat[i], 20, unit_force) * 10) / 10;
        hydforcerun[i] = Math.round(unitconvert("force", hydforcerun[i], 20, unit_force) * 10) / 10;
        closeonseat[i] = Math.round(unitconvert("force", closeonseat[i], 20, unit_force) * 10) / 10;
        runningclose[i] = Math.round(unitconvert("force", runningclose[i], 20, unit_force) * 10) / 10;
        liftoffseat[i] = Math.round(unitconvert("force", liftoffseat[i], 20, unit_force) * 10) / 10;
        runningopen[i] = Math.round(unitconvert("force", runningopen[i], 20, unit_force) * 10) / 10;
        hydforceseatpilotopen[i] = Math.round(unitconvert("force", hydforceseatpilotopen[i], 20, unit_force) * 10) / 10;
        hydforceseatplugopen[i] = Math.round(unitconvert("force", hydforceseatplugopen[i], 20, unit_force) * 10) / 10;
        closeonseat_mainplug[i] = Math.round(unitconvert("force", closeonseat_mainplug[i], 20, unit_force) * 10) / 10;
        pilotopenforce[i] = Math.round(unitconvert("force", pilotopenforce[i], 20, unit_force) * 10) / 10;
        minactopenforcemainplug[i] = Math.round(unitconvert("force", minactopenforcemainplug[i], 20, unit_force) * 10) / 10;
    }

    shutoffthrust = Math.round(unitconvert("force", shutoffthrust, 20, unit_force) * 10) / 10;
    ftcseat = Math.round(unitconvert("force", ftcseat, 20, unit_force) * 10) / 10;
    ftcseatlbf = Math.round(ftcseat * 10) / 10;
    ftcrunning = Math.round(unitconvert("force", ftcrunning, 20, unit_force) * 10) / 10;
    ftlseat = Math.round(unitconvert("force", ftlseat, 20, unit_force) * 10) / 10;
    ftlrunning = Math.round(unitconvert("force", ftlrunning, 20, unit_force) * 10) / 10;
    ftcseatpilotopen = Math.round(unitconvert("force", ftcseatpilotopen, 20, unit_force) * 10) / 10;
    ftcseatplugopen = Math.round(unitconvert("force", ftcseatplugopen, 20, unit_force) * 10) / 10;
    ftc_mainPlug = Math.round(unitconvert("force", ftc_mainPlug, 20, unit_force) * 10) / 10;
    plugfricmax = Math.round(unitconvert("force", plugfricmax, 20, unit_force) * 10) / 10;
    packfricmax = Math.round(unitconvert("force", packfricmax, 20, unit_force) * 10) / 10;
    hydrunmax = Math.round(unitconvert("force", hydrunmax, 20, unit_force) * 10) / 10;
    hydshutmin = Math.round(unitconvert("force", hydshutmin, 20, unit_force) * 10) / 10;
    weight_plug = Math.round(weight_plug * 10) / 10

    thrusttoseat = Math.max(0, shutoffthrust - hydshutmin)

    //----CREATE JSON OUTPUT-----
    // Initialize an empty array to store the step objects
    let plugforcesObj = [];

    // Populate plugforcesObj with step objects
    for (let i = 0; i < num_conds; i++) {
        let step = {
            arraypressin: array_press_in[i],
            arraypressout: array_press_out[i],
            pressaboveplug: press_above_plug[i],
            sealfrictionload: seal_friction_load[i],
            packfrictionload: pack_friction_load[i],
            hydforceseat: hydforceseat[i],
            hydforcerun: hydforcerun[i],
            weight_plug: weight_plug,
            closeonseat: closeonseat[i],
            liftoffseat: liftoffseat[i],
            runningopen: runningopen[i],
            runningclose: runningclose[i],
            hydforceseatpilotopen: hydforceseatpilotopen[i],
            hydforceseatplugopen: hydforceseatplugopen[i],
            pilotopenforce: pilotopenforce[i],
            minactopenforcemainplug: minactopenforcemainplug[i],
            closeonseat_mainplug: closeonseat_mainplug[i],
            p1_cagepress: p1_cagepress[i],
            array_cagePress: array_cagePress[i],
        };
        plugforcesObj.push(step);
    }

    // Create the final JSON object
    let plugforcesNestedObj = {
        pli: pli,
        shutoffthrust: shutoffthrust,
        ftlrunning: ftlrunning,
        ftlseat: ftlseat,
        ftcrunning: ftcrunning,
        ftcseat: ftcseat,
        ftcseatlbf: ftcseatlbf,
        ftcseatpilotopen: ftcseatpilotopen,
        ftcseatplugopen: ftcseatplugopen,
        ftc_mainPlug: ftc_mainPlug,
        thrusttoseat: thrusttoseat,
        plugfricmax: plugfricmax,
        packfricmax: packfricmax,
        hydrunmax: hydrunmax,
        hydshutmin: hydshutmin,
        plugFriction: plugFriction,
        Conds: plugforcesObj
    };

    // Convert the object to a JSON string
    let plugforcesoutJSON = JSON.stringify(plugforcesNestedObj);

    return plugforcesoutJSON;

}



//---EXTRACT ALL PLUG FORCES------------------------------------

function plugForce_ftcseat(JSONoutput) { ; var Obj = JSON.parse(JSONoutput); var result = Obj.ftcseat; return result }
function plugForce_ftcseatlbf(JSONoutput) { ; var Obj = JSON.parse(JSONoutput); var result = Obj.ftcseatlbf; return result }
function plugForce_ftcrunning(JSONoutput) { ; var Obj = JSON.parse(JSONoutput); var result = Obj.ftcrunning; return result }
function plugForce_ftlseat(JSONoutput) { ; var Obj = JSON.parse(JSONoutput); var result = Obj.ftlseat; return result }
function plugForce_ftlrunning(JSONoutput) { ; var Obj = JSON.parse(JSONoutput); var result = Obj.ftlrunning; return result }
function plugForce_ftcseatpilotopen(JSONoutput) { ; var Obj = JSON.parse(JSONoutput); var result = Obj.ftcseatpilotopen; return result }
function plugForce_ftcseatplugopen(JSONoutput) { ; var Obj = JSON.parse(JSONoutput); var result = Obj.ftcseatplugopen; return result }
function plugForce_thrusttoseat(JSONoutput) { ; var Obj = JSON.parse(JSONoutput); var result = Obj.thrusttoseat; return result }
function plugForce_hydrunmax(JSONoutput) { ; var Obj = JSON.parse(JSONoutput); var result = Obj.hydrunmax; return result }
function plugForce_plugfricmax(JSONoutput) { ; var Obj = JSON.parse(JSONoutput); var result = Obj.plugfricmax; return result }
function plugForce_packfricmax(JSONoutput) { ; var Obj = JSON.parse(JSONoutput); var result = Obj.packfricmax; return result }
function plugForce_ftcmainplug(JSONoutput) { ; var Obj = JSON.parse(JSONoutput); var result = Obj.ftc_mainPlug; return result }
function plugForce_stemarea(JSONoutput) { ; var Obj = JSON.parse(JSONoutput); var result = Obj.stemarea; return result }
function plugForce_plugFriction(JSONoutput) { ; var Obj = JSON.parse(JSONoutput); var result = Obj.plugFriction; return result }


//---SPRING FORCES----------------------------------------------

function act_forceSpringLoadOpen(springDirection, springLoadInstalled_N, valveStroke_mm, springRate_Nmm, unitForceNameDisp) {
    let direction = springDirection.toLowerCase()

    if (direction.includes("no spring")) {
        return 0
    } else {
        let output

        if (direction.includes("close")) {
            output = springLoadInstalled_N + valveStroke_mm * springRate_Nmm
        } else if (direction.includes("open")) {
            output = (-1) * springLoadInstalled_N
        }

        if (unitForceNameDisp == "N") {
            return Math.round(output)
        } else {
            return Math.round(unitconvert("force", output, 19, 20))
        }
    }
}

function act_forceSpringLoadSeated(springDirection, springLoadInstalled_N, valveStroke_mm, springRate_Nmm, unitForceNameDisp) {
    let direction = springDirection.toLowerCase()

    if (direction.includes("no spring")) {
        return 0
    } else {
        let output

        if (direction.includes("close")) {
            output = springLoadInstalled_N
        } else if (direction.includes("open")) {
            output = (-1) * springLoadInstalled_N - valveStroke_mm * springRate_Nmm
        }

        if (unitForceNameDisp == "N") {
            return Math.round(output)
        } else {
            return Math.round(unitconvert("force", output, 19, unitForceNameDisp))
        }
    }
}



//--------------------------------------------------------------
//---PRE-SELECT BASED ON MIN. REQ. AREA-------------------------

function act_minReqArea_in2(safetyMargin_percent, plugForcesJSON, actPressureMin, actPressureMax, unitActPressure, unitForce) {
    try {
        let plugForces = JSON.parse(plugForcesJSON)

        let { shutoffthrust, ftlrunning, ftlseat, ftcrunning, ftcseat } = plugForces

        let shutoffthrust_abs = Math.abs(shutoffthrust)
        let ftlrunning_abs = Math.abs(ftlrunning)
        let ftlseat_abs = Math.abs(ftlseat)
        let ftcrunning_abs = Math.abs(ftcrunning)
        let ftcseat_abs = Math.abs(ftcseat)

        let actPressureMin_psiG = unitconvert("pressure", actPressureMin, unitActPressure, 54) //psiG
        let actPressureMax_psiG = unitconvert("pressure", actPressureMax, unitActPressure, 54) //psiG 
        let convF = unitconvert("force", 1, unitForce, 20) //lbf

        let maxForceRunning = Math.max(ftlrunning_abs, ftlseat_abs, ftcrunning_abs, ftcseat_abs)
        let maxForceShutOff = Math.max(shutoffthrust_abs)

        let safetyFactor = (100 + safetyMargin_percent) / 100
        let minReqArea_in2 = 0.75 * convF * safetyFactor * Math.max(maxForceRunning / (0.8 * actPressureMin_psiG), maxForceShutOff / actPressureMax_psiG)

        //Linked attribute type is integer
        return Math.ceil(minReqArea_in2)

    } catch (error) {
        errorAlert(error)
        return 0
    }

}

function act_selectSize() {
    return "400"
}

function act_maxForce(plugForcesJSON) {

    const plugForces = JSON.parse(plugForcesJSON)
    let maxForce = Math.max(Math.abs(plugForces.ftlrunning), Math.abs(plugForces.ftlseat), Math.abs(plugForces.ftcrunning), Math.abs(plugForces.ftcseat), Math.abs(plugForces.thrusttoseat))

    return maxForce

}

