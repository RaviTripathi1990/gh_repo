/// <reference path="../global_references.js" />
// @ts-nocheck
//---Automated Selection Fields-------------------------------
function APS_trimType(APS_JSON) { var Obj = JSON.parse(APS_JSON); var output = Obj.trimType; return output }
function APS_model(APS_JSON) { var Obj = JSON.parse(APS_JSON); var output = Obj.model; return output }
function APS_flowDir(APS_JSON) { var Obj = JSON.parse(APS_JSON); var output = Obj.flowdir; return output }
function APS_bodyConfig(APS_JSON) { var Obj = JSON.parse(APS_JSON); var output = Obj.bdyConfig; return output }
function APS_char(APS_JSON) { var Obj = JSON.parse(APS_JSON); var output = Obj.char; return output }

//---Automated Logic that preselects product model------------

//---Auto selection is based on the following key drivers:
// - Application
// - Fluid
// - Body Configuration
// - Flow Direction
// - Characteristic
// - Pressure Drop
// - Temperature
// - Max, Min Capacity Requirements
// - Required Rangeability
// - Cavitation Index (Liquid)
// - Noise Requirement (Gas, Vapor)

function aps_cv(inputJSON, servcondinJSON, servcondoutJSON, pipingJSON, custreqJSON, aps_body, aps_flow, aps_char) {

    var inputfields = JSON.parse(inputJSON)
    var servcondin = JSON.parse(servcondinJSON)
    var servcondout = JSON.parse(servcondoutJSON)
    var piping = JSON.parse(pipingJSON)
    var custreq = JSON.parse(custreqJSON)

    //---EXTRACT ALL VARIABLES FROM JSON STRINGS & CONVERT ALL UNCONVERTED VALUES-----
    // mass flow 		= kg/s
    // pressure			= barA
    // temperature		= degC
    // density			= kg/m3
    // viscosity			= cp
    // length/dia		= m
    // capacity			= Kv

    var applyReqs = inputfields.applyreqs;
    var srvcType = inputfields.srvTyp; var dual = inputfields.dual; var fluidgroup = inputfields.fluidgroup;
    var fluidtype_1 = inputfields.fluidtype1; var fluid_1 = inputfields.fluid1; var Pcrit_def_1 = inputfields.pcritd1;
    var Tcrit_def_1 = inputfields.tcritd1; var Pcrit_user_1 = inputfields.pcritu1; var Tcrit_user_1 = inputfields.tcritu1;
    var MW_def_1 = inputfields.mwdef1; var sonic_vel_def_1 = inputfields.sonicd1; var antoines_a_1 = inputfields.anta1;
    var antoines_b_1 = inputfields.antb1; var antoines_c_1 = inputfields.antc1; var gfb_const_1 = inputfields.gfb1;
    var tb_const_1 = inputfields.tb1; var ratio_SH_def_1 = inputfields.rshd1; var option_flow_1 = inputfields.optionflow1;
    var option_den_gas_1 = inputfields.optiondengas1; var option_den_liq_1 = inputfields.optiondenliq1; var option_comp_1 = inputfields.optioncomp1;
    var option_visc_1 = inputfields.optionvisc1; var fluidtype_2 = inputfields.fluidtype2; var fluid_2 = inputfields.fluid2;
    var Pcrit_def_2 = inputfields.pcritd2; var Tcrit_def_2 = inputfields.tcritd2; var Pcrit_user_2 = inputfields.pcritu2;
    var Tcrit_user_2 = inputfields.tcritu2; var MW_def_2 = inputfields.mwdef2; var sonic_vel_def_2 = inputfields.sonicd2;
    var antoines_a_2 = inputfields.anta2; var antoines_b_2 = inputfields.antb2; var antoines_c_2 = inputfields.antc2;
    var gfb_const_2 = inputfields.gfb2; var tb_const_2 = inputfields.tb2; var ratio_SH_def_2 = inputfields.rshd2;
    var option_flow_2 = inputfields.optionflow2; var option_den_gas_2 = inputfields.optiondengas2; var option_den_liq_2 = inputfields.optiondenliq2;
    var option_comp_2 = inputfields.optioncomp2; var option_visc_2 = inputfields.optionvisc2;

    var unit_massflow = inputfields.unitmass; var unit_volflowliq = inputfields.unitvolliq; var unit_volflowgas = inputfields.unitvolgas;
    var unit_pressserv = inputfields.unitpressserv; var unit_temp = inputfields.unittemp; var unit_density = inputfields.unitden;
    var unit_viscosity = inputfields.unitvisc; var unit_length = inputfields.unitlength; var unit_capacity = inputfields.unitcap;
    var unit_kinetic_energy = inputfields.unitKE; var unit_velocity = inputfields.unitvelocity; var unit_press_diff = inputfields.unitpressdif;
    var unit_press_act = inputfields.unitpressact; var unit_enthalpy = inputfields.unitenthalpy; var unit_specific_vol = inputfields.unitspecvol;
    var unit_distance = inputfields.unitdistance; var unit_area = inputfields.unitarea; var unit_force = inputfields.unitforce;
    var unit_spring_rate = inputfields.unitspringrate; var unit_volume = inputfields.unitvolume; var unit_pressvapor = inputfields.unitpressvapor;

    var number_conditions = inputfields.numcond; var pipe_in_ID = piping.pipe_in_ID; var pipe_out_ID = piping.pipe_out_ID;
    var pipe_out_OD = piping.pipe_out_OD;

    var caplimitoption = custreq.caplimitoption; var reqovercap = custreq.reqovercap; var maxstroke = custreq.maxstroke;
    var minstroke = custreq.minstroke; var maxnoiselimit = custreq.maxnoiselimit; var noisetolband = custreq.noisetolband;
    var minnoisecutoff = custreq.minnoisecutoff; var lagging = custreq.lagging; var noisemeasloc = custreq.noisemeasloc;
    var noisemeasdist = custreq.noisemeasdist;

    var array_multiphase = []; var array_flow1 = []; var array_flow2 = [];
    var array_quality = []; var array_press_in = []; var array_press_out = [];
    var array_temp = []; var array_MW_user_1 = []; var array_den_in_user_1 = [];
    var array_SG_in_user_1 = []; var array_ratio_SH_user_1 = []; var array_compress_user_1 = [];
    var array_press_vap_user_1 = []; var array_visc_user_1 = []; var array_den_in_user_2 = [];
    var array_SG_in_user_2 = []; var array_press_vap_user_2 = []; var array_visc_user_2 = [];

    var array_condcheck = []; var array_results_compress = []; var array_results_temp_in = [];
    var array_results_temp_out = []; var array_results_density_in_1 = []; var array_results_density_out_1 = [];
    var array_results_density_in_2 = []; var array_results_density_out_2 = []; var array_results_enthalpy = [];
    var array_results_pressvap_1 = []; var array_results_pressvap_2 = []; var array_results_massflow_1 = [];
    var array_results_massflow_2 = []; var array_results_cav_index_1 = []; var array_results_cav_index_2 = [];
    var array_results_fluidstate_1 = []; var array_results_fluidstate_2 = []; var array_results_capacity = [];
    var array_results_maxTrimVelMMT = []; var array_results_cavMarginMMT = []; var array_results_cavIndexMMT = [];
    var array_results_gapCvMMT = [];

    var maxCapReq = 0; var bdyConfig = ""; var flowdir = ""; var char = ""; var bdyConfig_index = 0;
    var trimType = ""; var bodyCap = 0; var holeDia = 0; var plugSize = ""; var flow_index = 0;
    var trimCap = 0; var fluidType = ""; var lastStageCap = 0; var lastStageBP = 0; var DP = 0;

    var MWgas = 0; var kgas = 1.4; var Zgas = 0; var Fk = 1; var x = 0; var Y = 1;
    var estNoise = 0; var estMaxNoise = 0; var sonicout = 0; var capTemp = 0; var lastStageDen = 0;
    var noiseCheck = "No"; var model = ""; var reqstage = 0; var maxCavInd = 0; var maxdP = 0;
    var Aeta = 0; var Stp = 0; var Fl = 0; var xT = 0;

    for (var i = 0; i < number_conditions; i++) {
        if (isNaN(servcondin[i].flow1) == true) { array_flow1[i] = 0.0 } else { array_flow1[i] = servcondin[i].flow1 };
        if (isNaN(servcondin[i].flow2) == true) { array_flow2[i] = 0.0 } else { array_flow2[i] = servcondin[i].flow2 };
        if (isNaN(servcondin[i].MWuser1) == true) { array_MW_user_1[i] = 0.0 } else { array_MW_user_1[i] = servcondin[i].MWuser1 };
        if (isNaN(servcondin[i].deninuser1) == true) { array_den_in_user_1[i] = 0.0 } else { array_den_in_user_1[i] = servcondin[i].deninuser1 };
        if (isNaN(servcondin[i].SGinuser) == true) { array_SG_in_user_1[i] = 0.0 } else { array_SG_in_user_1[i] = servcondin[i].SGinuser };
        if (isNaN(servcondin[i].ratioSHuser1) == true) { array_ratio_SH_user_1[i] = 0.0 } else { array_ratio_SH_user_1[i] = servcondin[i].ratioSHuser1 };
        if (isNaN(servcondin[i].compressuser1) == true) { array_compress_user_1[i] = 0.0 } else { array_compress_user_1[i] = servcondin[i].compressuser1 };
        if (isNaN(servcondin[i].pressvapuser1) == true) { array_press_vap_user_1[i] = 0.0 } else { array_press_vap_user_1[i] = servcondin[i].pressvapuser1 };
        if (isNaN(servcondin[i].viscuser1) == true) { array_visc_user_1[i] = 0.0 } else { array_visc_user_1[i] = servcondin[i].viscuser1 };
        if (isNaN(servcondin[i].deninuser2) == true) { array_den_in_user_2[i] = 0.0 } else { array_den_in_user_2[i] = servcondin[i].deninuser2 };
        if (isNaN(servcondin[i].SGinuser2) == true) { array_SG_in_user_2[i] = 0.0 } else { array_SG_in_user_2[i] = servcondin[i].SGinuser2 };
        if (isNaN(servcondin[i].pressvapuser2) == true) { array_press_vap_user_2[i] = 0.0 } else { array_press_vap_user_2[i] = servcondin[i].pressvapuser2 };
        if (isNaN(servcondin[i].viscuser2) == true) { array_visc_user_2[i] = 0.0 } else { array_visc_user_2[i] = servcondin[i].viscuser2 };
        array_multiphase[i] = servcondin[i].multiphase;
        array_quality[i] = servcondin[i].quality;
        array_press_in[i] = servcondin[i].pressin;
        array_press_out[i] = servcondin[i].pressout;
        array_temp[i] = servcondin[i].temp;
        array_condcheck[i] = servcondout[i].condcheck;
        array_results_compress[i] = servcondout[i].compress;
        array_results_temp_in[i] = servcondout[i].temp_in;
        array_results_temp_out[i] = servcondout[i].temp_out;
        array_results_density_in_1[i] = servcondout[i].density_in_1;
        array_results_density_out_1[i] = servcondout[i].density_out_1;
        array_results_density_in_2[i] = servcondout[i].density_in_2;
        array_results_density_out_2[i] = servcondout[i].density_out_2;
        array_results_enthalpy[i] = servcondout[i].enthalpy;
        array_results_pressvap_1[i] = servcondout[i].pressvap_1;
        array_results_pressvap_2[i] = servcondout[i].pressvap_2;
        array_results_massflow_1[i] = servcondout[i].massflow_1;
        array_results_massflow_2[i] = servcondout[i].massflow_2;
        array_results_cav_index_1[i] = servcondout[i].cav_index_1;
        array_results_cav_index_2[i] = servcondout[i].cav_index_2;
        array_results_fluidstate_1[i] = servcondout[i].fluidstate_1;
        array_results_fluidstate_2[i] = servcondout[i].fluidstate_2;
        array_results_capacity[i] = servcondout[i].capacity;
        array_press_in[i] = unitconvert("pressure", array_press_in[i], unit_pressserv, 51);
        array_press_out[i] = unitconvert("pressure", array_press_out[i], unit_pressserv, 51);
        array_temp[i] = unitconvert("temperature", array_temp[i], unit_temp, 83);
        array_den_in_user_1[i] = unitconvert("density", array_den_in_user_1[i], unit_density, 7);
        array_press_vap_user_1[i] = unitconvert("pressure", array_press_vap_user_1[i], unit_pressvapor, 51);
        array_visc_user_1[i] = unitconvert("dynamic viscosity", array_visc_user_1[i], unit_viscosity, 10);
        array_den_in_user_2[i] = unitconvert("density", array_den_in_user_2[i], unit_density, 7);
        array_press_vap_user_2[i] = unitconvert("pressure", array_press_vap_user_2[i], unit_pressvapor, 51);
        array_visc_user_2[i] = unitconvert("dynamic viscosity", array_visc_user_2[i], unit_viscosity, 10);

        if (array_results_capacity[i] > maxCapReq) { maxCapReq = array_results_capacity[i] }
        if (array_results_cav_index_1[i] > maxCavInd && array_results_fluidstate_1[i] != 4) { maxCavInd = array_results_cav_index_1[i] }
        if (array_press_in[i] - array_press_out[i] > maxdP && array_results_fluidstate_1[i] != 4) { maxdP = array_press_in[i] - array_press_out[i] }
    }
    Pcrit_user_1 = unitconvert("pressure", Pcrit_user_1, unit_pressserv, 51)
    Pcrit_user_2 = unitconvert("pressure", Pcrit_user_2, unit_pressserv, 51)
    Tcrit_user_1 = unitconvert("temperature", Tcrit_user_1, unit_temp, 83)
    Tcrit_user_2 = unitconvert("temperature", Tcrit_user_2, unit_temp, 83)
    Tcrit_def_1 = unitconvert("temperature", Tcrit_def_1, 85, 83)
    Tcrit_def_2 = unitconvert("temperature", Tcrit_def_2, 85, 83)
    pipe_in_ID = unitconvert("length", pipe_in_ID, unit_length, 33) / 1000
    pipe_out_ID = unitconvert("length", pipe_out_ID, unit_length, 33) / 1000
    pipe_out_OD = unitconvert("length", pipe_out_OD, unit_length, 33) / 1000
    noisemeasdist = unitconvert("distance", noisemeasdist, unit_distance, 31)
    maxCapReq = maxCapReq * 1.155 / 0.9    // 90% of Rated Cv is considered for control of Max Cv

    if (aps_flow == "No Preference") {
        if (dual == "No") {
            if (fluidtype_1 == "Water(Liquid)" || fluidtype_1 == "Liquid(Defined)" || fluidtype_1 == "Liquid(Custom)") {
                fluidType = "Liquid"; flowdir = "Flow to Close (OTP)";
            }
            if (fluidtype_1 == "Steam(Vapor)" || fluidtype_1 == "Gas(Defined)" || fluidtype_1 == "Gas(Custom)") {
                fluidType = "Gas"; flowdir = "Flow to Open (UTP)";
            }
        } else {
            flowdir = "Flow to Close (OTP)"
        }
    } else {
        flowdir = aps_flow;
    }
    if (aps_body == "No Preference") { bdyConfig = "Globe" } else { bdyConfig = aps_body }
    if (bdyConfig == "Angle") { bdyConfig_index = 2 } else { bdyConfig_index = 1 }

    if (aps_char == "No Preference") { char = "Linear" } else { char = aps_char };
    if (flowdir == "Flow to Close (OTP)") { flow_index = 0 } else { flow_index = 1 };

    //---AUTOSELECTION FOR LIQUID/WATER
    if (fluidtype_1 == "Water(Liquid)" || fluidtype_1 == "Liquid(Defined)" || fluidtype_1 == "Liquid(Custom)") {

        if (((maxdP <= 30 && maxCavInd <= 0.8) || maxdP <= 5.5) && maxCapReq <= 0.08) { trimType = "V-Notch" }
        else if (((maxdP <= 30 && maxCavInd <= 0.8) || maxdP <= 5.5) && (maxCapReq > 0.08 && maxCapReq <= 0.2)) { trimType = "Micro Plug" }
        else if (((maxdP <= 30 && maxCavInd <= 0.8) || maxdP <= 5.5) && (maxCapReq > 0.2 && maxCapReq <= 260)) { trimType = "Contoured" }
        else if (((maxdP <= 30 && maxCavInd <= 0.8) || maxdP <= 5.5) && maxCapReq > 260) { trimType = "Window" }
        else if (((maxdP <= 70 && maxCavInd <= 0.9) || maxdP <= 10) && (maxCapReq > 0.2 && maxCapReq <= 9)) { trimType = "Multi-Step" }
        else if (((maxdP <= 70 && maxCavInd <= 0.9) || maxdP <= 10) && maxCapReq > 9) { trimType = "Anti-Cav (1-stage)" }
        else if (((maxdP <= 100 && maxCavInd <= 0.97) || maxdP <= 40) && maxCapReq > 0.8) { trimType = "Anti-Cav (2-stage)" }
        else if (((maxdP <= 150 && maxCavInd <= 0.99) || maxdP <= 70) && maxCapReq > 0.8) { trimType = "Anti-Cav (3-stage)" }
        //if(maxdP <= 51.71068 && maxCapReq <= 0.08 && maxCavInd <= 0.8){trimType = "V-Notch"}
        //else if(maxdP <= 51.71068 && (maxCapReq > 0.08 && maxCapReq <= 0.2) && maxCavInd <= 0.8){trimType = "Micro Plug"}
        //else if(maxdP <= 51.71068 && (maxCapReq > 0.2 && maxCapReq <= 260) && maxCavInd <= 0.8){trimType = "Contoured"}
        //else if(maxdP <= 51.71068 && (maxCapReq > 260) && maxCavInd <= 0.8){trimType = "Ported Cage"}
        //else if(maxdP <= 103.4214 && (maxCapReq > 0.2 && maxCapReq <= 9) && maxCavInd <= 0.9){trimType = "Multi-Step"}	
        //else if(maxdP <= 103.4214 && maxCapReq > 9 && maxCavInd <= 0.9){trimType = "Anti-Cav (1-stage)"}
        //else if(maxdP <= 155.132 && maxCapReq > 9 && maxCavInd <= 0.97){trimType = "Anti-Cav (2-stage)"}
        //else if(maxdP <= 206.8427 && maxCapReq > 9 && maxCavInd <= 0.99){trimType = "Anti-Cav (3-stage)"}
        else { trimType = "3D-Stack" }

        if (array_results_fluidstate_1.includes(4) && ["V-Notch", "Micro Plug", "Contoured", "Window", "Multi-Step"].includes(trimType)) { trimType = "Anti-Cav (1-stage)" }
    }

    //---AUTOSELECTION FOR GAS/VAPOR
    if (fluidtype_1 == "Steam(Vapor)" || fluidtype_1 == "Gas(Defined)" || fluidtype_1 == "Gas(Custom)") {
        //		Try 0 Stage options
        for (var i = 0; i < aps_0sc_values.length; i++) {
            if (char == aps_0sc_values[i][0] && maxCapReq < aps_0sc_values[i][bdyConfig_index]) {
                trimType = aps_0sc_values[i][6];
                bodyCap = aps_0sc_values[i][3 + bdyConfig_index];
                holeDia = aps_0sc_values[i][7] / 1000;
                plugSize = aps_0sc_values[i][3];
            }
        }
        for (var i = 0; i < aps_valve_indicies.length; i++) {
            if (trimType == aps_valve_indicies[i][0]) {
                Aeta = aps_valve_indicies[i][7 + flow_index];
                Stp = aps_valve_indicies[i][9];
                Fl = aps_valve_indicies[i][2];
                xT = aps_valve_indicies[i][1];
            }
        }
        if (bodyCap > maxCapReq) { trimCap = 1 / (Math.pow((1 / Math.pow(maxCapReq, 2)) - (1 / Math.pow(bodyCap, 2)), 0.5)) }
        trimCap = Math.round(trimCap)

        for (var i = 0; i < number_conditions; i++) {
            if (fluidtype_1 == "Gas(Defined)" || fluidtype_1 == "Steam(Vapor)") { MWgas = MW_def_1 }
            else if (fluidtype_1 == "Gas(Custom)") {
                if (option_den_gas_1 == "Molecular Weight") { MWgas = array_MW_user_1[i] }
                else if (option_den_gas_1 == "Density") { MWgas = array_results_density_in_1[i] * (0.083143 * array_results_compress[i] * (array_temp[i] + 273.15)) / array_press_in[i] }
                else if (option_den_gas_1 == "Specific Gravity") { MWgas = array_SG_in_user_1[i] * 1.225 * (0.083143 * array_results_compress[i] * (array_temp[i] + 273.15)) / array_press_in[i] }
            }
            if (fluidtype_1 == "Gas(Custom)") { kgas = array_ratio_SH_user_1[i] } else { kgas = ratio_SH_def_1 }
            Zgas = array_results_compress[i];
            sonicout = Math.pow(Math.pow(10, 5) * array_press_out[i] * kgas / array_results_density_out_1[i], 0.5)
            estNoise = aps_noise_est(array_results_massflow_1[i], array_press_in[i], array_press_out[i], array_temp[i], array_results_density_out_1[i], sonicout, MWgas, kgas, Zgas, Fl, xT, Aeta, Stp, holeDia, pipe_out_ID, pipe_out_OD, noisemeasdist, noisetolband, lagging)
            if (estNoise > estMaxNoise) { estMaxNoise = estNoise }
        }
        if (estMaxNoise < maxnoiselimit) { noiseCheck = "Yes" }


        alert("******trimType:"+trimType)
        alert("******noiseCheck:"+noiseCheck)
        alert("******estMaxNoise:"+estMaxNoise)
        alert("******maxnoiselimit:"+maxnoiselimit)
        alert("******bdyConfig_index:"+bdyConfig_index)



        // 		Try 1 Stage

        if (noiseCheck == "No") {

            alert("******INSIDE -1STAGE")
            reqstage = 1;
            estMaxNoise = 0;
            for (var i = 0; i < aps_1sc_values.length; i++) {
                if (char == aps_1sc_values[i][0] && maxCapReq < aps_1sc_values[i][bdyConfig_index]) {
                    trimType = "Low Noise (1-stage)";
                    bodyCap = aps_1sc_values[i][3 + bdyConfig_index];
                    plugSize = aps_1sc_values[i][3];
                    holeDia = aps_1sc_values[i][6] / 1000;
                }
            }
            for (var i = 0; i < aps_valve_indicies.length; i++) {
                if (trimType == aps_valve_indicies[i][0]) {
                    Aeta = aps_valve_indicies[i][7 + flow_index];
                    Stp = aps_valve_indicies[i][9];
                    Fl = aps_valve_indicies[i][2];
                    xT = aps_valve_indicies[i][1];
                }
            }

            if (bodyCap > maxCapReq) { trimCap = 1 / (Math.pow((1 / Math.pow(maxCapReq, 2)) - (1 / Math.pow(bodyCap, 2)), 0.5)) }
            trimCap = Math.round(trimCap)

            for (var i = 0; i < number_conditions; i++) {
                if (fluidtype_1 == "Gas(Defined)" || fluidtype_1 == "Steam(Vapor)") { MWgas = MW_def_1 }
                else if (fluidtype_1 == "Gas(Custom)") {
                    if (option_den_gas_1 == "Molecular Weight") { MWgas = array_MW_user_1[i] }
                    else if (option_den_gas_1 == "Density") { MWgas = array_results_density_in_1[i] * (0.083143 * array_results_compress[i] * (array_temp[i] + 273.15)) / array_press_in[i] }
                    else if (option_den_gas_1 == "Specific Gravity") { MWgas = array_SG_in_user_1[i] * 1.225 * (0.083143 * array_results_compress[i] * (array_temp[i] + 273.15)) / array_press_in[i] }
                }
                if (fluidtype_1 == "Gas(Custom)") { kgas = array_ratio_SH_user_1[i] } else { kgas = ratio_SH_def_1 }
                Zgas = array_results_compress[i];
                sonicout = Math.pow(Math.pow(10, 5) * array_press_out[i] * kgas / array_results_density_out_1[i], 0.5)
                estNoise = aps_noise_est(array_results_massflow_1[i], array_press_in[i], array_press_out[i], array_temp[i], array_results_density_out_1[i], sonicout, MWgas, kgas, Zgas, Fl, xT, Aeta, Stp, holeDia, pipe_out_ID, pipe_out_OD, noisemeasdist, noisetolband, lagging)
                if (estNoise > estMaxNoise) { estMaxNoise = estNoise }
            }
            if (estMaxNoise < maxnoiselimit) { noiseCheck = "Yes" }
        }

        alert("******trimType-After1-stage:"+trimType)
        alert("******estMaxNoise-After1-stage:"+estMaxNoise)

        // 		Try 2 Stage

        if (noiseCheck == "No") {
            reqstage = 2;
            estMaxNoise = 0;
            for (var i = 0; i < aps_2sc_values.length; i++) {
                if (char == aps_2sc_values[i][0] && maxCapReq < aps_2sc_values[i][bdyConfig_index]) {
                    trimType = "Low Noise (2-stage)";
                    bodyCap = aps_2sc_values[i][3 + bdyConfig_index];
                    plugSize = aps_2sc_values[i][3];
                    holeDia = aps_2sc_values[i][6] / 1000;
                }
            }
            for (var i = 0; i < aps_valve_indicies.length; i++) {
                if (trimType == aps_valve_indicies[i][0]) {
                    Aeta = aps_valve_indicies[i][7 + flow_index];
                    Stp = aps_valve_indicies[i][9];
                    Fl = aps_valve_indicies[i][2];
                    xT = aps_valve_indicies[i][1];
                }
            }
            if (bodyCap > maxCapReq) { trimCap = 1 / (Math.pow((1 / Math.pow(maxCapReq, 2)) - (1 / Math.pow(bodyCap, 2)), 0.5)) }
            trimCap = Math.round(trimCap);
            lastStageCap = 1.52 * trimCap;

            for (var i = 0; i < number_conditions; i++) {
                if (fluidtype_1 == "Gas(Defined)" || fluidtype_1 == "Steam(Vapor)") { MWgas = MW_def_1 }
                else if (fluidtype_1 == "Gas(Custom)") {
                    if (option_den_gas_1 == "Molecular Weight") { MWgas = array_MW_user_1[i] }
                    else if (option_den_gas_1 == "Density") { MWgas = array_results_density_in_1[i] * (0.083143 * array_results_compress[i] * (array_temp[i] + 273.15)) / array_press_in[i] }
                    else if (option_den_gas_1 == "Specific Gravity") { MWgas = array_SG_in_user_1[i] * 1.225 * (0.083143 * array_results_compress[i] * (array_temp[i] + 273.15)) / array_press_in[i] }
                }
                if (fluidtype_1 == "Gas(Custom)") { kgas = array_ratio_SH_user_1[i] } else { kgas = ratio_SH_def_1 }
                Zgas = array_results_compress[i];
                sonicout = Math.pow(Math.pow(10, 5) * array_press_out[i] * kgas / array_results_density_out_1[i], 0.5)

                lastStageBP = array_press_in[i];
                DP = (lastStageBP - array_press_out[i]) / 2

                //---Iterate to find actual back pressure based on last stage capacity-------
                for (var j = 0; j < 20; j++) {
                    Fk = kgas / 1.4
                    x = Math.min(Fk * xT, (lastStageBP - array_press_out[i]) / lastStageBP)
                    Y = 1 - x / (3 * Fk * xT)
                    lastStageDen = array_results_density_in_1[i] * lastStageBP / array_press_in[i]
                    capTemp = array_results_massflow_1[i] * 3600 / (31.6 * Y * Math.pow(lastStageBP * x * lastStageDen, 0.5))
                    if (capTemp < lastStageCap) { lastStageBP = lastStageBP - DP } else { lastStageBP = lastStageBP + DP }
                    DP = DP / 2
                }

                estNoise = aps_noise_est(array_results_massflow_1[i], lastStageBP, array_press_out[i], array_temp[i], array_results_density_out_1[i], sonicout, MWgas, kgas, Zgas, Fl, xT, Aeta, Stp, holeDia, pipe_out_ID, pipe_out_OD, noisemeasdist, noisetolband, lagging)
                if (estNoise > estMaxNoise) { estMaxNoise = estNoise }
            }
            if (estMaxNoise < maxnoiselimit) { noiseCheck = "Yes" }
        }

        alert("******trimType-After2-stage:"+trimType)

        //---	Default to DRAG
        if (noiseCheck == "No") {
            for (var i = 0; i < aps_1sc_values.length; i++) {
                if (char == aps_1sc_values[i][0] && maxCapReq < aps_1sc_values[i][bdyConfig_index]) {
                    trimType = "3D-Stack";
                    bodyCap = aps_1sc_values[i][3 + bdyConfig_index];
                    plugSize = aps_1sc_values[i][3];
                    holeDia = aps_1sc_values[i][6] / 1000;
                }
            }
            for (var i = 0; i < aps_valve_indicies.length; i++) {
                if (trimType == aps_valve_indicies[i][0]) {
                    Aeta = aps_valve_indicies[i][7 + flow_index];
                    Stp = aps_valve_indicies[i][9];
                    Fl = aps_valve_indicies[i][2];
                    xT = aps_valve_indicies[i][1];
                }
            }
        }
    }

     alert("******trimType-PreLast:"+trimType)

    for (var i = 0; i < aps_trim_model.length; i++) {
        if (trimType == aps_trim_model[i][0] && bdyConfig == aps_trim_model[i][1]) { model = aps_trim_model[i][2] }
    }

    alert("******trimType-Last:"+trimType)

    var outputObj = {
        model: model, maxCapReq: maxCapReq, bdyConfig: bdyConfig, flowdir: flowdir, char: char, bdyConfig_index: bdyConfig_index,
        trimType: trimType, bodyCap: bodyCap, holeDia: holeDia, plugSize: plugSize, trimCap: trimCap,
        fluidType: fluidType, flow_index: flow_index, Aeta: Aeta, Stp: Stp, Fl: Fl,
        xT: xT, MWgas: MWgas, kgas: kgas, Zgas: Zgas, estMaxNoise: estMaxNoise,
        noiseCheck: noiseCheck, lastStageCap: lastStageCap, reqstage: reqstage, maxCavInd: maxCavInd,
        maxdP: maxdP,maxnoiselimit:maxnoiselimit,
    }
    var outputJSON = "";
    outputJSON = JSON.stringify(outputObj);
    return outputJSON;
}

var aps_trim_model = [
    //[trim,					bodyconf,		model]
    ["V-Notch", "Angle", "860G"],
    ["V-Notch", "Globe", "840G"],
    ["Micro Plug", "Angle", "860G"],
    ["Micro Plug", "Globe", "840G"],
    ["Multi-Step", "Angle", "860G"],
    ["Multi-Step", "Globe", "840G"],
    ["Contoured", "Angle", "860G"],
    ["Contoured", "Globe", "840G"],
    ["Window", "Angle", "860G"],
    ["Window", "Globe", "840G"],
    ["Anti-Cav (1-stage)", "Angle", "860H"],
    ["Anti-Cav (1-stage)", "Globe", "840H"],
    ["Anti-Cav (2-stage)", "Angle", "860H"],
    ["Anti-Cav (2-stage)", "Globe", "840H"],
    ["Anti-Cav (3-stage)", "Angle", "860H"],
    ["Anti-Cav (3-stage)", "Globe", "840H"],
    ["Low Noise (1-stage)", "Angle", "860H"],
    ["Low Noise (1-stage)", "Globe", "840H"],
    ["Low Noise (2-stage)", "Angle", "860H"],
    ["Low Noise (2-stage)", "Globe", "840H"],
    ["3D-Stack", "Angle", "860-3D"],
    ["3D-Stack", "Globe", "840-3D"]]

var aps_valve_indicies = [
    //[trim,					xT,		Fl, 	Cd, 		fd, 	cav,	Kcm,	Aeta_OTP,	Aeta_UTP,	Stp]
    ["V-Notch", 0.72, 0.9, 0.0171, 0.09, 0.8, 0.65, -4.2, -4.2, 0.19],
    ["Micro Plug", 0.72, 0.9, 0.0171, 0.09, 0.8, 0.65, -4.2, -4.2, 0.2],
    ["Multi-Step", 0.85, 0.97, 0.0155, 0.09, 0.9, 0.95, -4.2, -4.2, 0.2],
    ["Contoured", 0.72, 0.9, 0.0171, 0.09, 0.8, 0.65, -4.2, -4.2, 0.2],
    ["Window", 0.75, 0.9, 0.0186, 0.27, 0.8, 0.65, -3.05, -3.05, 0.2],
    ["Anti-Cav (1-stage)", 0.75, 0.97, 0.0155, 0.09, 0.9, 0.95, -4.2, -4.8, 0.2],
    ["Anti-Cav (2-stage)", 0.90, 0.98, 0.0124, 0.09, 0.97, 1, -4.8, -4.8, 0.2],
    ["Anti-Cav (3-stage)", 0.95, 0.99, 0.0124, 0.09, 0.97, 1, -4.8, -4.8, 0.2],
    ["Low Noise (1-stage)", 0.75, 0.97, 0.0155, 0.09, 0.9, 0.95, -4.2, -4.8, 0.2],
    ["Low Noise (2-stage)", 0.9, 0.98, 0.0124, 0.09, 0.97, 1, -4.8, -4.8, 0.2],
    ["3D-Stack", 1.0, 1.0, 0.0124, 0.09, 1.0, 1, -4.8, -4.8, 0.2]]

var aps_0sc_values = [
    //[Characteristic,	MaxCapGlb(Cv), 	MaxCapAng(Cv),	PlugSize,	bdyCapGlb(Cv), 	bdyCapAng(Cv),		trimType,		holedia]
    ["Equal Percentage", 5200, 5700, "22-in", 7983, 10264, "Window", 25],
    ["Equal Percentage", 4700, 5406, "20-in", 6597, 8482, "Window", 25],
    ["Equal Percentage", 4200, 4831, "18-in", 5344, 6871, "Window", 25],
    ["Equal Percentage", 2900, 3215, "16-in", 4222, 5429, "Window", 25],
    ["Equal Percentage", 2230, 2475, "14-in", 3233, 4156, "Window", 25],
    ["Equal Percentage", 1450, 1570, "12-in", 2375, 3053, "Window", 25],
    ["Equal Percentage", 1100, 1212, "10-in", 1649, 2120, "Window", 25],
    ["Equal Percentage", 670, 731, "8-in", 1056, 1357, "Window", 20],
    ["Equal Percentage", 400, 442, "6-in", 593.8, 763.4, "Window", 18],
    ["Linear", 5600, 6239, "22-in", 7983, 10263, "Window", 25],
    ["Linear", 5000, 5945, "20-in", 6597, 8482, "Window", 25],
    ["Linear", 4600, 5470, "18-in", 5343, 6871, "Window", 25],
    ["Linear", 2900, 3215, "16-in", 4222, 5428, "Window", 25],
    ["Linear", 2000, 2171, "14-in", 3233, 4156, "Window", 25],
    ["Linear", 1550, 1700, "12-in", 2375, 3053, "Window", 25],
    ["Linear", 1050, 1146, "10-in", 1649, 2121, "Window", 25],
    ["Linear", 710, 783, "8-in", 1056, 1357, "Window", 20],
    ["Linear", 400, 442, "6-in", 593.7, 763.4, "Window", 18],
    ["Equal Percentage", 290, 323.3, "5-in", 412.3, 530.1, "Contoured", 16],
    ["Equal Percentage", 190, 213.1, "4-in", 263.9, 339.3, "Contoured", 14],
    ["Equal Percentage", 110, 124.3, "3-in", 148.4, 190.8, "Contoured", 12],
    ["Equal Percentage", 70, 77.41, "2.5-in", 103.1, 132.5, "Contoured", 10],
    ["Equal Percentage", 50, 56.87, "2-in", 65.97, 84.82, "Contoured", 9],
    ["Equal Percentage", 33, 39.8, "1.5-in", 37.11, 47.71, "Contoured", 8],
    ["Equal Percentage", 24, 29.6, "1.25-in", 25.77, 33.13, "Contoured", 8],
    ["Equal Percentage", 16, 20.19, "1-in", 16.49, 21.21, "Contoured", 8],
    ["Linear", 290, 323.3, "5-in", 412.3, 530.1, "Contoured", 16],
    ["Linear", 190, 213.1, "4-in", 263.9, 339.3, "Contoured", 14],
    ["Linear", 110, 124.3, "3-in", 148.4, 190.9, "Contoured", 12],
    ["Linear", 70, 77.41, "2.5-in", 103.1, 132.5, "Contoured", 10],
    ["Linear", 50, 56.87, "2-in", 65.97, 84.82, "Contoured", 9],
    ["Linear", 33, 39.8, "1.5-in", 37.11, 47.71, "Contoured", 8],
    ["Linear", 24, 29.6, "1.25-in", 25.77, 33.13, "Contoured", 8],
    ["Linear", 16, 20.19, "1-in", 16.49, 21.21, "Contoured", 8],
    //["Equal Percentage", 7.575, 			8.825, 			"3/4-in", 	9.28, 			11.93, 				"Multi-Step", 	6],
    //["Equal Percentage", 5.684, 			6.831, 			"5/8-in", 	6.443, 			8.283, 				"Multi-Step", 	6],
    //["Equal Percentage", 2.28, 			2.9, 			"3/8-in", 	2.319, 			2.982, 				"Multi-Step", 	6],
    //["Linear", 			7.575, 			8.825, 			"3/4-in", 	9.28, 			11.93, 				"Multi-Step", 	6],
    //["Linear", 			5.684, 			6.831, 			"5/8-in", 	6.443, 			8.283, 				"Multi-Step", 	6],
    //["Linear", 			2.28, 			2.9, 			"3/8-in", 	2.319, 			2.982,	 			"Multi-Step", 	6],
    ["Linear", 0.2, 0.2015, "1/4-in", 1.031, 1.325, "Micro Plug", 6],
    ["Linear", 0.08, 0.0801, "1/4-in", 1.031, 1.325, "V-Notch", 6]]

var aps_1sc_values = [
    //[Characteristic,	MaxCapGlb(Cv), 	MaxCapAng(Cv),	PlugSize,	bdyCapGlb(Cv), 	bdyCapAng(Cv), holeDia]
    ["Linear", 4800, 5185, "22-in", 7983, 10264, 4],
    ["Linear", 3800, 4247.9, "18-in", 5344, 6871, 4],
    ["Linear", 3800, 4076.5, "20-in", 6597, 8482, 4],
    ["Linear", 2800, 3080.3, "16-in", 4222, 5429, 4],
    ["Linear", 2050, 2235.2, "14-in", 3233, 4156, 4],
    ["Linear", 1400, 1507.3, "12-in", 2375, 3054, 4],
    ["Linear", 970, 1043.9, "10-in", 1649, 2121, 4],
    ["Linear", 640, 692.2, "8-in", 1056, 1357, 4],
    ["Linear", 410, 455.1, "6-in", 594, 763, 3],
    ["Linear", 275, 302.9, "5-in", 412, 530, 3],
    ["Linear", 165, 179.4, "4-in", 264, 339, 3],
    ["Linear", 100, 110.4, "3-in", 148, 191, 3],
    ["Linear", 72, 80.1, "2.5-in", 103, 133, 3],
    ["Linear", 46, 51.2, "2-in", 66, 84.8, 2],
    ["Linear", 24, 26.3, "1.5-in", 37.1, 47.7, 2],
    ["Linear", 11.5, 12.8, "1-in", 16.5, 21.2, 2],
    ["Linear", 6.5, 7.2, "3/4-in", 9.3, 11.9, 2],
    ["Linear", 4.5, 5, "5/8-in", 6.4, 8.3, 2],
    ["Linear", 2.9, 3.2, "1/2-in", 4.1, 5.3, 2],
    ["Linear", 1.6, 1.8, "3/8-in", 2.3, 3, 2],
    ["Equal Percentage", 3700, 3867.8, "22-in", 7983, 10264, 4],
    ["Equal Percentage", 3300, 3430.6, "20-in", 6597, 8482, 4],
    ["Equal Percentage", 3000, 3206.2, "18-in", 5344, 6871, 4],
    ["Equal Percentage", 2200, 2328.4, "16-in", 4222, 5429, 4],
    ["Equal Percentage", 1600, 1683.5, "14-in", 3233, 4156, 4],
    ["Equal Percentage", 1100, 1149.8, "12-in", 2375, 3054, 4],
    ["Equal Percentage", 810, 851.6, "10-in", 1649, 2121, 4],
    ["Equal Percentage", 510, 535.3, "8-in", 1056, 1357, 4],
    ["Equal Percentage", 350, 376.8, "6-in", 594, 763, 3],
    ["Equal Percentage", 220, 233.5, "5-in", 412, 530, 3],
    ["Equal Percentage", 135, 142.6, "4-in", 264, 339, 3],
    ["Equal Percentage", 75, 79.1, "3-in", 148, 191, 3],
    ["Equal Percentage", 62, 67, "2.5-in", 103, 133, 3],
    ["Equal Percentage", 40, 43.3, "2-in", 66, 84.8, 3],
    ["Equal Percentage", 20, 21.3, "1.5-in", 37.1, 47.7, 2],
    ["Equal Percentage", 10, 10.8, "1-in", 16.5, 21.2, 2],
    ["Equal Percentage", 6.5, 7.2, "3/4-in", 9.3, 11.9, 2],
    ["Equal Percentage", 4.5, 5, "5/8-in", 6.4, 8.3, 2],
    ["Equal Percentage", 2.8, 3.1, "1/2-in", 4.1, 5.3, 2],
    ["Equal Percentage", 1.6, 1.8, "3/8-in", 2.3, 3, 2]]

var aps_2sc_values = [
    //[Characteristic,	MaxCapGlb(Cv), 	MaxCapAng(Cv),	PlugSize,	bdyCapGlb(Cv), 	bdyCapAng(Cv), 	holeDia]
    ["Linear", 1500, 1568, "14-in", 3233, 4156, 4],
    ["Linear", 1050, 1093, "12-in", 2375, 3054, 4],
    ["Linear", 820, 863, "10-in", 1649, 2121, 4],
    ["Linear", 450, 467, "8-in", 1056, 1357, 4],
    ["Linear", 300, 316, "6-in", 594, 763, 3],
    ["Linear", 225, 240, "5-in", 412, 530, 3],
    ["Linear", 170, 186, "4-in", 264, 339, 3],
    ["Linear", 100, 110, "3-in", 148, 191, 3],
    ["Linear", 65, 70.8, "2.5-in", 103, 133, 3],
    ["Linear", 36, 38.3, "2-in", 66, 84.8, 3],
    ["Linear", 23, 25, "1.5-in", 37.1, 47.7, 2],
    ["Linear", 10, 10.8, "1-in", 16.5, 21.2, 2],
    ["Linear", 6.5, 7.2, "3/4-in", 9.3, 11.9, 2],
    ["Linear", 4.4, 4.9, "5/8-in", 6.4, 8.3, 2],
    ["Equal Percentage", 1100, 1126, "14-in", 3233, 4156, 4],
    ["Equal Percentage", 790, 808, "12-in", 2375, 3054, 4],
    ["Equal Percentage", 600, 616, "10-in", 1649, 2121, 4],
    ["Equal Percentage", 340, 347, "8-in", 1056, 1357, 4],
    ["Equal Percentage", 220, 226, "6-in", 594, 763, 3],
    ["Equal Percentage", 170, 176, "5-in", 412, 530, 3],
    ["Equal Percentage", 135, 143, "4-in", 264, 339, 3],
    ["Equal Percentage", 79, 83.8, "3-in", 148, 191, 3],
    ["Equal Percentage", 47, 49.1, "2.5-in", 103, 133, 3],
    ["Equal Percentage", 28, 29.1, "2-in", 66, 84.8, 3],
    ["Equal Percentage", 18, 18.9, "1.5-in", 37.1, 47.7, 2],
    ["Equal Percentage", 8, 8.4, "1-in", 16.5, 21.2, 2],
    ["Equal Percentage", 5.8, 6.3, "3/4-in", 9.3, 11.9, 2]]


