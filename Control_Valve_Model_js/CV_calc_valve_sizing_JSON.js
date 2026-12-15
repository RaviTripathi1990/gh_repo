// last update: 2026-07-09
// updated by: CIK

//---------------------------------------------------------------------------------
function valvesizeinputJSON(bff, flowdir, bodyrunIn, bodyrunOut, body_unit_length, plug_dia, plug_unit_length, bodyCv_dia, Stroke, pceType, seattype, char, Ec, num_points, cap_min, cap_p1, cap_p2, cap_p3, cap_p4, cap_p5, cap_p6, cap_p7, cap_p8, cap_max, dia_p1, dia_p2, dia_p3, dia_p4, dia_p5, dia_p6, dia_p7, dia_p8, dia_max, stg_min, stg_p1, stg_p2, stg_p3, stg_p4, stg_p5, stg_p6, stg_p7, stg_p8, stg_max, stk_min, stk_p1, stk_p2, stk_p3, stk_p4, stk_p5, stk_p6, stk_p7, stk_p8, pce_unit_cap, pce_unit_length, plgSiz, pceArtno, toleranceClassMMT, model, bdySty, HighCapBdy, endConnIN, customTrimValues_JSON, cap_min_R3D, stk_min_R3D
) {
  try {
    const /** @type {CustomTrimValuesResult} */ customTrimValues = JSON.parse(customTrimValues_JSON);
    let cap_p9 = 0
    let cap_p10 = 0
    let dia_p9 = dia_max
    let dia_p10 = dia_max
    let stg_p9 = 0
    let stg_p10 = 0
    let stk_p9 = 0
    let stk_p10 = 0
    if (customTrimValues.isOk) {
      CustomBodyCv_dia = customTrimValues.bodycap;
      Ec = customTrimValues.Ec;
      num_points = customTrimValues.num_points;
      cap_min = customTrimValues.cap_min;
      cap_p1 = customTrimValues.cap_p1;
      cap_p2 = customTrimValues.cap_p2;
      cap_p3 = customTrimValues.cap_p3;
      cap_p4 = customTrimValues.cap_p4;
      cap_p5 = customTrimValues.cap_p5;
      cap_p6 = customTrimValues.cap_p6;
      cap_p7 = customTrimValues.cap_p7;
      cap_p8 = customTrimValues.cap_p8;
      cap_p9 = customTrimValues.cap_p9;
      cap_p10 = customTrimValues.cap_p10;
      cap_max = customTrimValues.cap_max;
      dia_p1 = customTrimValues.dia_p1;
      dia_p2 = customTrimValues.dia_p2;
      dia_p3 = customTrimValues.dia_p3;
      dia_p4 = customTrimValues.dia_p4;
      dia_p5 = customTrimValues.dia_p5;
      dia_p6 = customTrimValues.dia_p6;
      dia_p7 = customTrimValues.dia_p7;
      dia_p8 = customTrimValues.dia_p8;
      dia_p9 = customTrimValues.dia_p9;
      dia_p10 = customTrimValues.dia_p10;
      dia_max = customTrimValues.dia_max;
      stg_min = customTrimValues.stg_min;
      stg_p1 = customTrimValues.stg_p1;
      stg_p2 = customTrimValues.stg_p2;
      stg_p3 = customTrimValues.stg_p3;
      stg_p4 = customTrimValues.stg_p4;
      stg_p5 = customTrimValues.stg_p5;
      stg_p6 = customTrimValues.stg_p6;
      stg_p7 = customTrimValues.stg_p7;
      stg_p8 = customTrimValues.stg_p8;
      stg_p9 = customTrimValues.stg_p9;
      stg_p10 = customTrimValues.stg_p10;
      stg_max = customTrimValues.stg_max;
      stk_min = customTrimValues.stk_min;
      stk_p1 = customTrimValues.stk_p1;
      stk_p2 = customTrimValues.stk_p2;
      stk_p3 = customTrimValues.stk_p3;
      stk_p4 = customTrimValues.stk_p4;
      stk_p5 = customTrimValues.stk_p5;
      stk_p6 = customTrimValues.stk_p6;
      stk_p7 = customTrimValues.stk_p7;
      stk_p8 = customTrimValues.stk_p8;
      stk_p9 = customTrimValues.stk_p9;
      stk_p10 = customTrimValues.stk_p10;
    }
    if (num_points == 0) {
      num_points = 8
      stk_min = 1; stk_p1 = 11; stk_p2 = 22; stk_p3 = 33; stk_p4 = 44; stk_p5 = 55; stk_p6 = 66; stk_p7 = 77; stk_p8 = 88;
      cap_p1 = cap_max * std_stk_cap(char, stk_p1 - stk_min) / 100 + cap_min;
      cap_p2 = cap_max * std_stk_cap(char, stk_p2 - stk_min) / 100 + cap_min;
      cap_p3 = cap_max * std_stk_cap(char, stk_p3 - stk_min) / 100 + cap_min;
      cap_p4 = cap_max * std_stk_cap(char, stk_p4 - stk_min) / 100 + cap_min;
      cap_p5 = cap_max * std_stk_cap(char, stk_p5 - stk_min) / 100 + cap_min;
      cap_p6 = cap_max * std_stk_cap(char, stk_p6 - stk_min) / 100 + cap_min;
      cap_p7 = cap_max * std_stk_cap(char, stk_p7 - stk_min) / 100 + cap_min;
      cap_p8 = cap_max * std_stk_cap(char, stk_p8 - stk_min) / 100 + cap_min;
      dia_p1 = dia_max; dia_p2 = dia_max; dia_p3 = dia_max; dia_p4 = dia_max; dia_p5 = dia_max; dia_p6 = dia_max; dia_p7 = dia_max; dia_p8 = dia_max;
      stg_min = stg_max; stg_p1 = stg_max; stg_p2 = stg_max; stg_p3 = stg_max; stg_p4 = stg_max; stg_p5 = stg_max; stg_p6 = stg_max; stg_p7 = stg_max; stg_p8 = stg_max;
    }
  
    var range = 1
    var plugdia = 0
    var plugunitindex = 33
    var pceunitindex = 6
    var bodycap = 0
    var cap_min_range = 1
    var cap_max_range = 1
    var cap_total = 1
  
    if (pce_unit_cap == "Kv") { pceunitindex = 5 }

    cap_min_range = unitconvert("capacity", cap_p1, pceunitindex, 6);
    cap_max_range = unitconvert("capacity", cap_max, pceunitindex, 6);

    if (plug_unit_length == "in") { plugunitindex = 34 } else if (plug_unit_length == "cm") { plugunitindex = 36 }

    plugdia = unitconvert("length", plug_dia, plugunitindex, 34)
    bodycap = (customTrimValues.isOk) ? CustomBodyCv_dia : Math.PI / 4 * Math.pow(bodyCv_dia, 2) * bff

    if (pce_unit_cap == "Kv") { bodycap = unitconvert("capacity", bodycap, 5, 6) }

    cap_total = 1 / Math.pow(1 / (Math.pow(bodycap, 2) + 0.00001) + 1 / (Math.pow(cap_max_range, 2) + 0.00001), 0.5)

    range = Math.round(cap_total / cap_min_range)
  
    /** @type {ValveSizingInput} */
    const vsinputObject = {
      bff,
      bodyrunIn, bodyrunOut, body_unit_length,
      Stroke, plug_dia, plug_unit_length, bodyCv_dia,
      pceType, pce_unit_cap, pce_unit_length,
      flowdir, seattype, bodycap, num_points,
      char, Ec, cap_min, cap_p1,
      cap_p2, cap_p3, cap_p4, cap_p5,
      cap_p6, cap_p7, cap_p8, cap_p9, cap_p10, cap_max,
      dia_p1, dia_p2, dia_p3, dia_p4,
      dia_p5, dia_p6, dia_p7, dia_p8, dia_p9, dia_p10,
      dia_max, stg_min, stg_p1, stg_p2,
      stg_p3, stg_p4, stg_p5, stg_p6,
      stg_p7, stg_p8, stg_p9, stg_p10, stg_max, stk_min,
      stk_p1, stk_p2, stk_p3, stk_p4,
      stk_p5, stk_p6, stk_p7, stk_p8, stk_p9, stk_p10,
      range,
      plgSiz,
      pceArtno,
      model,
      toleranceClassMMT,
      bodyStyle: bdySty,
      isHfg: HighCapBdy === "Yes",
      bodyConnType: endConnIN,
	  cap_min_R3D, stk_min_R3D
    };
    
    return JSON.stringify(vsinputObject);
  } catch (error) {
    errorAlert(error);
  }
}


//------------------------------------------------------------------------------------------

/**
 * @param {string} inputJSON 
 * @param {string} servcondinJSON 
 * @param {string} servcondoutJSON 
 * @param {string} pipingOutputJSON 
 * @param {string} custreqJSON 
 * @param {string} valveinputJSON 
 * @returns {string}
 */
function primaryvalvesizing(inputJSON, servcondinJSON, servcondoutJSON, pipingOutputJSON, custreqJSON, valveinputJSON) {

  let num_conds
  try {
    const inputfields = /** @type {InputFields} */ (JSON.parse(inputJSON));
    const servcondin = /** @type {ServiceConditionsInput}*/ (JSON.parse(servcondinJSON));
    const servcondout = /** @type {ServiceConditionsOutput}*/ (JSON.parse(servcondoutJSON));
    const piping = /** @type {PipingOutput}*/ (JSON.parse(pipingOutputJSON));
    const custreq = /** @type {CustomerRequirements}*/ (JSON.parse(custreqJSON));
    const valveinput = /** @type {ValveSizingInput}*/ (JSON.parse(valveinputJSON));

    //---EXTRACT ALL VARIABLES FROM JSON STRINGS & CONVERT ALL UNCONVERTED VALUES-----
    // mass flow 			= kg/s
    // pressure			= barA
    // temperature		= degC
    // density			= kg/m3
    // viscosity			= cp
    // length/dia			= m
    // capacity			= Kv

    const { applyreqs, numcond: number_conditions, srvTyp: srvcType, dual, fluidgroup, fluidtype1: fluidtype_1, mwdef1: MW_def_1, sonicd1: sonic_vel_def_1, rshd1: ratio_SH_def_1, optiondengas1: option_den_gas_1, fluidtype2: fluidtype_2 } = inputfields;
    const { sonicd2: sonic_vel_def_2, unitpressserv: unit_pressserv, unittemp: unit_temp, unitden: unit_density, unitvisc: unit_viscosity, unitlength: unit_length, unitcap: unit_capacity, unitKE: unit_kinetic_energy, unitvelocity: unit_velocity, unitdistance: unit_distance, unitpressvapor: unit_pressvapor } = inputfields;
    let { pcritd1: Pcrit_def_1, tcritd1: Tcrit_def_1, pcritu1: Pcrit_user_1, tcritu1: Tcrit_user_1, pcritd2: Pcrit_def_2, tcritd2: Tcrit_def_2, pcritu2: Pcrit_user_2, tcritu2: Tcrit_user_2 } = inputfields;
    
    num_conds = number_conditions;

    let { pipe_in_ID, pipe_out_ID, pipe_out_OD } = piping;

    const { caplimitoption, reqovercap, noisetolband, lagging } = custreq;
    let { noisemeasdist } = custreq;
    
    const {flowdir, bff,   body_unit_length, plug_unit_length, pceType, char} = valveinput;
    const {plgSiz, pceArtno, model, toleranceClassMMT, isHfg, bodyStyle, bodyConnType, pce_unit_cap, pce_unit_length} = valveinput;
    
    let { bodyrunIn, bodyrunOut, plug_dia, Ec, num_points } = valveinput;
    let { cap_min, cap_p1, cap_p2, cap_p3, cap_p4, cap_p5, cap_p6, cap_p7, cap_p8, cap_p9, cap_p10, cap_max, dia_p1, dia_p2, dia_p3, dia_p4, dia_p5, dia_p6, dia_p7, dia_p8, dia_p9, dia_p10, dia_max } = valveinput;
    let { stg_p1, stg_p2, stg_p3, stg_p4, stg_p5, stg_p6, stg_p7, stg_p8, stg_p9, stg_p10, stg_max, stk_min, stk_p1, stk_p2, stk_p3, stk_p4, stk_p5, stk_p6, stk_p7, stk_p8, stk_p9, stk_p10 } = valveinput;
    let { cap_min_R3D, stk_min_R3D } = valveinput;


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

    /** `mm` (33) / `in` (34) */
    let unit_length_body = 33; 
    /** `mm` (33) / `in` (34) */
    let unit_length_plug = 33; 
    /** `mm` (33) / `in` (34) */
    let unit_length_pce = 33;
    /** `Kv` (5) / `Cv` (6)  */
    let unit_capacity_pce = 5;

    if (body_unit_length == "in") { unit_length_body = 34 }
    if (plug_unit_length == "in") { unit_length_plug = 34 }
    if (pce_unit_length == "in") { unit_length_pce = 34 }
    if (pce_unit_cap == "Cv") { unit_capacity_pce = 6 }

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
      array_press_in[i] = servcondout[i].pressin;
      array_press_out[i] = servcondout[i].pressout;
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
      //array_press_in[i] = unitconvert("pressure", array_press_in[i], unit_pressserv, 51);	Done by Aravind to fix  INC0299089
      //array_press_out[i] = unitconvert("pressure", array_press_out[i], unit_pressserv, 51);
      array_temp[i] = unitconvert("temperature", array_temp[i], unit_temp, 83);
      array_den_in_user_1[i] = unitconvert("density", array_den_in_user_1[i], unit_density, 7);
      array_press_vap_user_1[i] = unitconvert("pressure", array_press_vap_user_1[i], unit_pressvapor, 51);
      array_visc_user_1[i] = unitconvert("dynamic viscosity", array_visc_user_1[i], unit_viscosity, 10);
      array_den_in_user_2[i] = unitconvert("density", array_den_in_user_2[i], unit_density, 7);
      array_press_vap_user_2[i] = unitconvert("pressure", array_press_vap_user_2[i], unit_pressvapor, 51);
      array_visc_user_2[i] = unitconvert("dynamic viscosity", array_visc_user_2[i], unit_viscosity, 10);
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
    bodyrunIn = unitconvert("length", bodyrunIn, unit_length_body, 33) / 1000
    bodyrunOut = unitconvert("length", bodyrunOut, unit_length_body, 33) / 1000
    plug_dia = unitconvert("length", plug_dia, unit_length_plug, 33) / 1000
	cap_min_R3D = unitconvert("capacity", cap_min_R3D, unit_capacity_pce, 5)
    cap_min = unitconvert("capacity", cap_min, unit_capacity_pce, 5)
    cap_p1 = unitconvert("capacity", cap_p1, unit_capacity_pce, 5)
    cap_p2 = unitconvert("capacity", cap_p2, unit_capacity_pce, 5)
    cap_p3 = unitconvert("capacity", cap_p3, unit_capacity_pce, 5)
    cap_p4 = unitconvert("capacity", cap_p4, unit_capacity_pce, 5)
    cap_p5 = unitconvert("capacity", cap_p5, unit_capacity_pce, 5)
    cap_p6 = unitconvert("capacity", cap_p6, unit_capacity_pce, 5)
    cap_p7 = unitconvert("capacity", cap_p7, unit_capacity_pce, 5)
    cap_p8 = unitconvert("capacity", cap_p8, unit_capacity_pce, 5)
    cap_p9 = unitconvert("capacity", cap_p9, unit_capacity_pce, 5)
    cap_p10 = unitconvert("capacity", cap_p10, unit_capacity_pce, 5)
    cap_max = unitconvert("capacity", cap_max, unit_capacity_pce, 5)
    dia_p1 = unitconvert("length", dia_p1, unit_length_pce, 33) / 1000
    dia_p2 = unitconvert("length", dia_p2, unit_length_pce, 33) / 1000
    dia_p3 = unitconvert("length", dia_p3, unit_length_pce, 33) / 1000
    dia_p4 = unitconvert("length", dia_p4, unit_length_pce, 33) / 1000
    dia_p5 = unitconvert("length", dia_p5, unit_length_pce, 33) / 1000
    dia_p6 = unitconvert("length", dia_p6, unit_length_pce, 33) / 1000
    dia_p7 = unitconvert("length", dia_p7, unit_length_pce, 33) / 1000
    dia_p8 = unitconvert("length", dia_p8, unit_length_pce, 33) / 1000
    dia_p9 = unitconvert("length", dia_p9, unit_length_pce, 33) / 1000
    dia_p10 = unitconvert("length", dia_p10, unit_length_pce, 33) / 1000
    dia_max = unitconvert("length", dia_max, unit_length_pce, 33) / 1000


    var pceGroup = ""
    if (pceType == "Disk Stack" || pceType == "Disk Stack (AN)" || pceType == "Disk Stack (Hybrid)" || pceType == "3D-Stack") { pceGroup = "multiStage_DRAG" }
    else if (pceType == "Anti-Cav (2-stage)" || pceType == "Anti-Cav (3-stage)" || pceType == "LLN-II (2-stage)" || pceType == "LN-II (2-stage)" || pceType == "Low Noise (2-stage)" || pceType == "Pintle" || pceType == "Anti-Cav (2-stage)-LST") { pceGroup = "multiStage_cage" }
    else if (pceType == "1-stage DHC" || pceType == "Anti-Cav (1-stage)" || pceType == "Flared-Hole Cage" || pceType == "HCv (1-stage)" || pceType == "LN-I (1-stage)" || pceType == "Low Noise (1-stage)" || pceType == "USH" || pceType == "BSH" || pceType == "BDH" || pceType == "CB9" || pceType == "TADH" || pceType == "Anti-Cav (1-stage)-LST") { pceGroup = "singleStage_multihole" }
    else if (pceType == "Cascade" || pceType == "Micro Plug" || pceType == "Multi-Stage" || pceType == "Multi-Step" || pceType == "Ported Cage" || pceType == "370F-SCAS" || pceType == "V-Notch" || pceType == "Window" || pceType == "Contoured" || pceType == "Contoured (40)" || pceType == "GT" || pceType == "CAS" || pceType == "USP" || pceType == "USV" || pceType == "BSV" || pceType == "BDV" || pceType == "MCAS" || pceType == "SEP" || pceType == "SCAS" || pceType == "TADV") { pceGroup = "singleStage_default" }
    else if (pceType == "MMT (6-stage)" || pceType == "MMT (10-stage)" || pceType == "MMT (13-stage)") { pceGroup = "cascade" }


    //-------EXTRACT APPROPRIATE VALVE INDICIES--------------------

    var pceoption = pceType

    var xT = valve_index(pceoption, "xT")
    var Fl = valve_index(pceoption, "Fl")
    var Cd = valve_index(pceoption, "Cd")
    var Fd = valve_index(pceoption, "fd")
    var cav = valve_index(pceoption, "cav")

    // ---DETERMINE FLUID STATE-----------------------------
    // ---Cavitation Potential is based selected pce
    // ---Defines fluidstate index
    // --- Index 0 = ""
    // --- Index 1 = "Liquid"
    // --- Index 2 = "Gas"
    // --- Index 3 = "Cavitating"
    // --- Index 4 = "Flashing"
    // --- Index 5 = "Superheated Steam"
    // --- Index 6 = "Saturated Steam"
    // --- Table from KDS-2001 to check APD and MAPD when cavitating. (// KDS-2001, Appendix B)
    var APD_table = [
      { trimtype_check: 'Contoured', APD: 5.5, MAPD: 30 },
      { trimtype_check: 'Micro Plug', APD: 5.5, MAPD: 30 },
      { trimtype_check: 'V-Notch', APD: 5.5, MAPD: 30 },
      { trimtype_check: 'Window', APD: 5.5, MAPD: 30 },
      { trimtype_check: 'Multi-Step', APD: 10, MAPD: 70 },
      { trimtype_check: 'Anti-Cav (1-stage)', APD: 10, MAPD: 70 },
      { trimtype_check: 'Anti-Cav (2-stage)', APD: 40, MAPD: 100 },
      { trimtype_check: 'Anti-Cav (3-stage)', APD: 70, MAPD: 150 },
      { trimtype_check: 'Anti-Cav (1-stage)-LST', APD: 10, MAPD: 70 },
      { trimtype_check: 'Anti-Cav (2-stage)-LST', APD: 40, MAPD: 100 },
      { trimtype_check: 'Ported Cage', APD: 5.5, MAPD: 30 },
      { trimtype_check: '1-stage DHC', APD: 10, MAPD: 70 },
      { trimtype_check: 'Flared-Hole Cage', APD: 10, MAPD: 70 },
      { trimtype_check: 'Cascade', APD: 30, MAPD: 80 }
    ]
    var APD_val = 0
    var MAPD_val = 0

    for (let x = 0; x < APD_table.length; x++) {
      if (APD_table[x].trimtype_check == pceType) { APD_val = APD_table[x].APD; MAPD_val = APD_table[x].MAPD }
    }

    if (dual == "No") {
      for (var i = 0; i < number_conditions; i++) {
        if (array_condcheck[i] == 1) {
          if (fluidtype_1 == "Water(Liquid)" || fluidtype_1 == "Liquid(Defined)" || fluidtype_1 == "Liquid(Custom)") {
            if (array_press_out[i] > array_results_pressvap_1[i] && array_results_cav_index_1[i] < cav) {
              array_results_fluidstate_1[i] = 1
            } else if (array_press_out[i] > array_results_pressvap_1[i] && array_results_cav_index_1[i] > cav) {
              array_results_fluidstate_1[i] = 3
            } else if (array_press_out[i] <= array_results_pressvap_1[i]) {
              array_results_fluidstate_1[i] = 4
            } else if (array_press_in[i] > array_results_pressvap_1[i]) {
              array_results_fluidstate_1[i] = 5
            }
          } else if (fluidtype_1 == "Steam(Vapor)") {
            if (array_press_in[i] < array_results_pressvap_1[i] || array_temp[i] > Tcrit_def_1) {
              array_results_fluidstate_1[i] = 5
            } else if (array_press_in[i] > array_results_pressvap_1[i]) {
              array_results_fluidstate_1[i] = 1
            } else if (array_press_in[i] == array_results_pressvap_1[i]) {
              array_results_fluidstate_1[i] = 6
            }
          } else if (fluidtype_1 == "Gas(Defined)") {
            if (array_temp[i] < Tcrit_def_1 && array_press_in[i] > array_results_pressvap_1[i]) {
              array_results_fluidstate_1[i] = 1
            } else {
              array_results_fluidstate_1[i] = 2
            }
          } else if (fluidtype_1 == "Gas(Custom)") {
            array_results_fluidstate_1[i] = 2
          }
          if (array_results_fluidstate_1[i] == 3 && APD_val != 0) {
            if (APD_val >= (array_press_in[i] - array_press_out[i])) { array_results_fluidstate_1[i] = 1 }
          }
          if (array_results_fluidstate_1[i] == 1 && MAPD_val != 0) {
            if (MAPD_val <= (array_press_in[i] - array_press_out[i])) { array_results_fluidstate_1[i] = 3 }
          }
        }
      }
    } else {
      for (var i = 0; i < number_conditions; i++) {
        if (array_condcheck[i] == 1) {
          if (fluidgroup == "Water/Steam") {
            if (array_multiphase[i] == 0) {
              array_results_fluidstate_1[i] = 6
            } else if (array_multiphase[i] == 1) {
              if (array_press_out[i] > array_results_pressvap_1[i] && array_results_cav_index_1[i] < cav) {
                array_results_fluidstate_1[i] = 1
              } else if (array_press_out[i] > array_results_pressvap_1[i] && array_results_cav_index_1[i] > cav) {
                array_results_fluidstate_1[i] = 3
              } else if (array_press_out[i] <= array_results_pressvap_1[i]) {
                array_results_fluidstate_1[i] = 4
              } else if (array_press_in[i] > array_results_pressvap_1[i]) {
                array_results_fluidstate_1[i] = 5
              }
            } else if (array_multiphase[i] == 2) {
              if (array_press_in[i] < array_results_pressvap_1[i] || array_temp[i] > Tcrit_def_1) {
                array_results_fluidstate_1[i] = 5
              } else if (array_press_in[i] > array_results_pressvap_1[i]) {
                array_results_fluidstate_1[i] = 1
              } else if (array_press_in[i] == array_results_pressvap_1[i]) {
                array_results_fluidstate_1[i] = 6
              }
            }
          } else {
            if (array_multiphase[i] == 0) {
              if (fluidtype_1 == "Gas(Defined)") {
                if (array_temp[i] < Tcrit_def_1 && array_press_in[i] > array_results_pressvap_1[i]) {
                  array_results_fluidstate_1[i] = 1
                } else {
                  array_results_fluidstate_1[i] = 2
                }
              } else if (fluidtype_1 == "Gas(Custom)") {
                array_results_fluidstate_1[i] = 2
              }
              if (array_press_out[i] > array_results_pressvap_2[i] && array_results_cav_index_2[i] < cav) {
                array_results_fluidstate_2[i] = 1
              } else if (array_press_out[i] > array_results_pressvap_2[i] && array_results_cav_index_2[i] > cav) {
                array_results_fluidstate_2[i] = 3
              } else if (array_press_out[i] <= array_results_pressvap_2[i]) {
                array_results_fluidstate_2[i] = 4
              } else if (array_press_in[i] > array_results_pressvap_2[i]) {
                array_results_fluidstate_2[i] = 5
              }
            } else if (array_multiphase[i] == 2) {
              if (fluidtype_1 == "Gas(Defined)") {
                if (array_temp[i] < Tcrit_def_1 && array_press_in[i] > array_results_pressvap_1[i]) {
                  array_results_fluidstate_1[i] = 1
                } else {
                  array_results_fluidstate_1[i] = 2
                }
              } else if (fluidtype_1 == "Gas(Custom)") {
                array_results_fluidstate_1[i] = 2
              }
            } else if (array_multiphase[i] == 1) {
              if (array_press_out[i] > array_results_pressvap_2[i] && array_results_cav_index_2[i] < cav) {
                array_results_fluidstate_2[i] = 1
              } else if (array_press_out[i] > array_results_pressvap_2[i] && array_results_cav_index_2[i] > cav) {
                array_results_fluidstate_2[i] = 3
              } else if (array_press_out[i] <= array_results_pressvap_2[i]) {
                array_results_fluidstate_2[i] = 4
              } else if (array_press_in[i] > array_results_pressvap_2[i]) {
                array_results_fluidstate_2[i] = 5
              }
            }
          }
        }
      }
    }

    //---------DETERMINE PIPING CORRECTION FACTORS---------

    var dv1 = bodyrunIn
    var D1 = pipe_in_ID
    var dv2 = bodyrunOut
    var D2 = pipe_out_ID
    var K1 = 1
    var KB1 = 1
    var K2 = 1
    var KB2 = 1
    var fp = 1
    var Flp = 1
    var Xtp = 1

    if (dv1 < D1) {
      K1 = 0.5 * Math.pow((1 - Math.pow((dv1 / (D1 + 0.0001)), 2)), 2)
      KB1 = 1 - Math.pow((dv1 / (D1 + 0.0001)), 4)
    } else {
      K1 = 1 * Math.pow((1 - Math.pow((D1 / (dv1 + 0.0001)), 2)), 2)
      KB1 = Math.max(0, 1 - Math.pow((dv1 / (D1 + 0.0001)), 4))
    }
    if (dv2 < D2) {
      K2 = 1 * Math.pow((1 - Math.pow((dv2 / (D2 + 0.0001)), 2)), 2)
      KB2 = 1 - Math.pow((dv2 / (D2 + 0.0001)), 4)
    } else {
      K2 = 0.5 * Math.pow((1 - Math.pow((D2 / (dv2 + 0.0001)), 2)), 2)
      KB2 = Math.max(0, 1 - Math.pow((dv2 / (D2 + 0.0001)), 4))
    }

    fp = Math.pow((((K1 + KB1 + K2 - KB2) * Math.pow(Cd, 2)) / 0.00214 + 1), -0.5)
    Flp = Fl * Math.pow((((K1 + KB1) * Math.pow(Fl, 2) * Math.pow(Cd, 2)) / 0.00214 + 1), -0.5)
    Xtp = xT / Math.pow(fp, 2) * (1 / (xT * (K1 + KB1) * Math.pow(Cd, 2) / 0.00241 + 1))

    //-----------DETERMINE REQUIRED CAPACITY-----------

    var Ff = 0
    var Rho_l = 0
    var Rho_g = 0
    var dP_l = 0
    var dP_g = 0
    var k = 0
    var Fk = 1
    var x = 0
    var Y = 0
    var Po = 0
    var MFR = 0
    var chi = 0
    var Qf = 0
    var N = 0
    var Re = 0
    var Fr = 0
    var CapMax = 0
    var CapMin = 1000000

    for (var i = 0; i < number_conditions; i++) {
      if (array_condcheck[i] == 1) {
        if (dual == "No") {

          // ---CAPACITY FOR SINGLE PHASE - LIQUID WATER---

          if (fluidtype_1 == "Water(Liquid)") {
            Ff = 0.96 - 0.28 * Math.pow(array_results_pressvap_1[i] / 220.64, 0.5)
            if ((array_press_in[i] - array_press_out[i]) < (Fl * Fl * (array_press_in[i] - Ff * array_results_pressvap_1[i]))) {
              Po = array_press_out[i]
              array_results_capacity[i] = 3600 * array_results_massflow_1[i] / (31.6 * fp * Math.pow((array_press_in[i] - Po) * array_results_density_in_1[i], 0.5))
            } else {
              Po = Ff * array_results_pressvap_1[i]
              array_results_capacity[i] = 3600 * array_results_massflow_1[i] / (31.6 * Flp * Math.pow((array_press_in[i] - Po) * array_results_density_in_1[i], 0.5))
            }

            // ---CAPACITY FOR SINGLE PHASE - VAPOR STEAM---

          } else if (fluidtype_1 == "Steam(Vapor)") {
            k = wtrPTG(array_press_in[i], array_results_temp_in[i], 51, 83)
            Fk = k / 1.4
            x = Math.min(Fk * Xtp, (array_press_in[i] - array_press_out[i]) / array_press_in[i])
            Y = 1 - x / (3 * Fk * xT)
            array_results_capacity[i] = 3600 * array_results_massflow_1[i] / (31.6 * fp * Y * Math.pow(array_press_in[i] * x * array_results_density_in_1[i], 0.5))

            // ---CAPACITY FOR SINGLE PHASE - LIQUID DEFINED---

          } else if (fluidtype_1 == "Liquid(Defined)") {
            if (Pcrit_def_1 <= array_results_pressvap_1[i]) { Ff = 0.68 } else { Ff = 0.96 - 0.28 * Math.pow(array_results_pressvap_1[i] / Pcrit_def_1, 0.5) }
            Qf = 3600 * array_results_massflow_1[i] / array_results_density_in_1[i]
            if (Cd > 0.016) { N = 0.00214 / Math.pow(Cd, 2) } else { N = 1 + 127 * Math.pow(Cd, 2 / 3) }
            if (array_visc_user_1[i] == 0) {
              Re = 10001
            } else {
              Re = 70.7 * Fd * Qf / ((array_visc_user_1[i] / array_results_density_in_1[i]) * Math.pow(Qf * Math.pow(array_results_density_in_1[i] / (1000 * (array_press_in[i] - array_press_out[i])), 0.5) * Fl, 0.5)) * Math.pow(Fl * Fl * Cd * Cd / 0.00214 + 1, 0.25)
            }
            if (Re < 10) {
              Fr = 0.026 / Fl * Math.pow((N * Re), 0.5)
            } else {
              Fr = Math.min(1 + (0.33 * Math.pow(Fl, 0.5) / Math.pow(N, 0.25)) * (Math.log(Re / 10000) / Math.LN10), 0.026 / Fl * Math.pow(N * Re, 0.5))
            }
            Fr = Math.min(1, Fr)
            if ((array_press_in[i] - array_press_out[i]) < Math.pow((Flp / fp), 2) * (array_press_in[i] - Ff * array_results_pressvap_1[i])) {
              array_results_capacity[i] = Qf / (1 * fp * Fr + 0.00001) * Math.pow((array_results_density_in_1[i] / (1000 * (array_press_in[i] - array_press_out[i]) + 0.000001)), 0.5)
            } else {
              array_results_capacity[i] = Qf / (1 * Flp * Fr + 0.00001) * Math.pow((array_results_density_in_1[i] / (1000 * (array_press_in[i] - Ff * array_results_pressvap_1[i]) + 0.00001)), 0.5)
            }

            // ---CAPACITY FOR SINGLE PHASE - LIQUID CUSTOM---

          } else if (fluidtype_1 == "Liquid(Custom)") {
            if (Pcrit_user_1 == 0) { Pcrit_user_1 = 220 }
            Ff = 0.96 - 0.28 * Math.pow(array_results_pressvap_1[i] / Pcrit_user_1, 0.5)
            Qf = 3600 * array_results_massflow_1[i] / array_results_density_in_1[i]
            if (Cd > 0.016) { N = 0.00214 / Math.pow(Cd, 2) } else { N = 1 + 127 * Math.pow(Cd, 2 / 3) }
            if (array_visc_user_1[i] == 0) {
              Re = 10001
            } else {
              Re = 70.7 * Fd * Qf / ((array_visc_user_1[i] / array_results_density_in_1[i]) * Math.pow(Qf * Math.pow(array_results_density_in_1[i] / (1000 * (array_press_in[i] - array_press_out[i])), 0.5) * Fl, 0.5)) * Math.pow(Fl * Fl * Cd * Cd / 0.00214 + 1, 0.25)
            }
            if (Re < 10) {
              Fr = 0.026 / Fl * Math.pow((N * Re), 0.5)
            } else {
              Fr = Math.min(1 + (0.33 * Math.pow(Fl, 0.5) / Math.pow(N, 0.25)) * (Math.log(Re / 10000) / Math.LN10), 0.026 / Fl * Math.pow(N * Re, 0.5))
            }
            Fr = Math.min(1, Fr)
            if ((array_press_in[i] - array_press_out[i]) < Math.pow((Flp / fp), 2) * (array_press_in[i] - Ff * array_results_pressvap_1[i])) {
              array_results_capacity[i] = Qf / (1 * fp * Fr + 0.00001) * Math.pow((array_results_density_in_1[i] / (1000 * (array_press_in[i] - array_press_out[i]) + 0.000001)), 0.5)
            } else {
              array_results_capacity[i] = Qf / (1 * Flp * Fr + 0.00001) * Math.pow((array_results_density_in_1[i] / (1000 * (array_press_in[i] - Ff * array_results_pressvap_1[i]) + 0.00001)), 0.5)
            }

            // ---CAPACITY FOR SINGLE PHASE - GAS---

          } else if (fluidtype_1 == "Gas(Defined)" || fluidtype_1 == "Gas(Custom)") {
            Fk = array_ratio_SH_user_1[i] / 1.4
            x = Math.min(Fk * Xtp, (array_press_in[i] - array_press_out[i]) / array_press_in[i])
            Y = 1 - x / (3 * Fk * xT)
            array_results_capacity[i] = 3600 * array_results_massflow_1[i] / (31.6 * fp * Y * Math.pow(x * array_press_in[i] * array_results_density_in_1[i], 0.5))
          }

        } else {

          // ---CAPACITY FOR DUAL PHASE - WATER/STEAM - MIXTURE---

          if (fluidgroup == "Water/Steam") {
            if (array_multiphase[i] == 0) {
              if (array_quality[i] > 99.9) {
                array_quality[i] = 99.9
              } else if (array_quality[i] < 0.1) {
                array_quality[i] = 0.1
              }
              Ff = 0.96 - 0.28 * Math.pow(array_press_in[i] / 220.64, 0.5)
              Rho_l = wtrPQD(array_press_in[i], 0, 51, 7)
              Rho_l = Rho_l / ((100 - array_quality[i]) / 100)
              if ((array_press_in[i] - array_press_out[i]) < (Fl * Fl * (array_press_in[i] - Ff * array_press_in[i]))) {
                dP_l = array_press_in[i] - array_press_out[i]
              } else {
                dP_l = Fl * Fl * (array_press_in[i] - Ff * array_press_in[i])
              }
              k = wtrPQG(array_press_in[i], 1, 51)
              Fk = k / 1.4
              x = Math.min(Fk * Xtp, (array_press_in[i] - array_press_out[i]) / array_press_in[i])
              Y = 1 - x / (3 * Fk * xT)
              Rho_g = wtrPQD(array_press_in[i], 1, 51, 7)
              if (array_quality[i] == 0) {
                Rho_g = 0
              } else {
                Rho_g = Rho_g * Y * Y / (array_quality[i] / 100)
              }
              if ((array_press_in[i] - array_press_out[i]) < (array_press_in[i] * Fk * Xtp)) {
                dP_g = array_press_in[i] - array_press_out[i]
              } else {
                dP_g = array_press_in[i] * Fk * Xtp
              }
              array_results_capacity[i] = 3600 * array_results_massflow_1[i] * Math.pow((1 / (Rho_l * dP_l) + 1 / (Rho_g * dP_g)), 0.5) / 31.6

              //---- ---CAPACITY FOR DUAL PHASE - WATER/STEAM - WATER ONLY---

            } else if (array_multiphase[i] == 1) {
              Ff = 0.96 - 0.28 * Math.pow(array_results_pressvap_1[i] / 220.64, 0.5)
              if ((array_press_in[i] - array_press_out[i]) < (Fl * Fl * (array_press_in[i] - Ff * array_results_pressvap_1[i]))) {
                Po = array_press_out[i]
              } else {
                Po = Ff * array_results_pressvap_1[i]
              }
              array_results_capacity[i] = 3600 * array_results_massflow_1[i] / (31.6 * Flp * Math.pow((array_press_in[i] - Po) * array_results_density_in_1[i], 0.5))

              //---- ---CAPACITY FOR DUAL PHASE - WATER/STEAM - STEAM ONLY---

            } else if (array_multiphase[i] == 2) {
              k = wtrPTG(array_press_in[i], array_results_temp_in[i], 51, 83)
              Fk = k / 1.4
              x = Math.min(Fk * Xtp, (array_press_in[i] - array_press_out[i]) / array_press_in[i])
              Y = 1 - x / (3 * Fk * xT)
              array_results_capacity[i] = 3600 * array_results_massflow_1[i] / (31.6 * Y * Math.pow(array_press_in[i] * x * array_results_density_in_1[i], 0.5))
            }

            // ---CAPACITY FOR DUAL PHASE - LIQUID/GAS - MIXTURE---

          } else if (fluidgroup == "Liquid/Gas") {
            if (array_multiphase[i] == 0) {
              if (fluidtype_2 == "Liquid(Defined)") {
                Ff = 0.96 - 0.28 * Math.pow(array_results_pressvap_2[i] / Pcrit_def_2, 0.5)
              } else {
                if (Pcrit_user_2 == 0) { Pcrit_user_2 = 220 }
                Ff = 0.96 - 0.28 * Math.pow(array_results_pressvap_2[i] / Pcrit_user_2, 0.5)
              }
              dP_l = Math.min(array_press_in[i] - array_press_out[i], (Flp / fp) * (Flp / fp) * (array_press_in[i] - Ff * array_results_pressvap_2[i]))
              Fk = array_ratio_SH_user_1[i] / 1.4
              dP_g = Math.min(array_press_in[i] - array_press_out[i], Fk * Xtp * array_press_in[i])
              Y = 1 - dP_g / array_press_in[i] / (3 * Fk * xT)
              MFR = 3600 * (array_results_massflow_1[i] + array_results_massflow_2[i])
              chi = (3600 * array_results_massflow_1[i]) / MFR
              array_results_capacity[i] = MFR / 31.585 * Math.pow((chi / (Y * Y * dP_g * array_results_density_in_1[i])) + ((1 - chi) / (dP_l * array_results_density_in_2[i])), 0.5)

              // ---CAPACITY FOR DUAL PHASE - LIQUID/GAS - LIQUID ONLY---

            } else if (array_multiphase[i] == 1) {
              if (fluidtype_2 == "Liquid(Defined)") {
                if (Pcrit_def_2 <= array_results_pressvap_2[i]) { Ff = 0.68 } else { Ff = 0.96 - 0.28 * Math.pow(array_results_pressvap_2[i] / Pcrit_def_2, 0.5) }
              } else {
                if (Pcrit_user_2 == 0) { Pcrit_user_2 = 220 }
                Ff = 0.96 - 0.28 * Math.pow(array_results_pressvap_2[i] / Pcrit_user_2, 0.5)
              }
              Qf = 3600 * array_results_massflow_2[i] / array_results_density_in_2[i]
              if (Cd > 0.016) { N = 0.00214 / Math.pow(Cd, 2) } else { N = 1 + 127 * Math.pow(Cd, 2 / 3) }
              if (array_visc_user_2[i] == 0) {
                Re = 10001
              } else {
                Re = 70.7 * Fd * Qf / ((array_visc_user_2[i] / array_results_density_in_2[i]) * Math.pow(Qf * Math.pow(array_results_density_in_2[i] / (1000 * (array_press_in[i] - array_press_out[i])), 0.5) * Fl, 0.5)) * Math.pow(Fl * Fl * Cd * Cd / 0.00214 + 1, 0.25)
              }
              if (Re < 10) {
                Fr = 0.026 / Fl * Math.pow((N * Re), 0.5)
              } else {
                Fr = Math.min(1 + (0.33 * Math.pow(Fl, 0.5) / Math.pow(N, 0.25)) * (Math.log(Re / 10000) / Math.LN10), 0.026 / Fl * Math.pow(N * Re, 0.5))
              }
              Fr = Math.min(1, Fr)
              if ((array_press_in[i] - array_press_out[i]) < Math.pow((Fl / 1), 2) * (array_press_in[i] - Ff * array_results_pressvap_2[i])) {
                array_results_capacity[i] = Qf / (1 * fp * Fr + 0.00001) * Math.pow((array_results_density_in_2[i] / (1000 * (array_press_in[i] - array_press_out[i]) + 0.000001)), 0.5)
              } else {
                array_results_capacity[i] = Qf / (1 * Flp * Fr + 0.00001) * Math.pow((array_results_density_in_2[i] / (1000 * (array_press_in[i] - Ff * array_results_pressvap_2[i]) + 0.00001)), 0.5)
              }

              // ---CAPACITY FOR DUAL PHASE - LIQUID/GAS - GAS ONLY---

            } else if (array_multiphase[i] == 2) {
              Fk = array_ratio_SH_user_1[i] / 1.4
              x = Math.min(Fk * Xtp, (array_press_in[i] - array_press_out[i]) / array_press_in[i])
              Y = 1 - x / (3 * Fk * xT)
              array_results_capacity[i] = 3600 * array_results_massflow_1[i] / (31.6 * fp * Y * Math.pow(x * array_press_in[i] * array_results_density_in_1[i], 0.5))
            }
          }
        }
        if (array_results_capacity[i] > CapMax) { CapMax = array_results_capacity[i] }
        if (array_results_capacity[i] < CapMin) { CapMin = array_results_capacity[i] }
      }
    }

    if (caplimitoption == "Define over capacity %") { CapMax = CapMax * (100 + reqovercap) / 100 }

    //---DETERMINE RATED HARDWARE CAPACITY----

    var bodyCvDia = Math.sqrt(valveinput.bodycap * 4 / Math.PI / valveinput.bff)
    var plugdiain = unitconvert("length", plug_dia * 1000, 33, 34)
    var plugareain2 = (Math.PI / 4) * Math.pow(bodyCvDia, 2)
    var bodycap = plugareain2 * bff
    var maxtrimcap = cap_max
    var maxtrimcap = unitconvert("capacity", maxtrimcap, 5, 6)
    var ratedcap = 1 / Math.pow(1 / (Math.pow(bodycap, 2) + 0.00001) + 1 / (Math.pow(maxtrimcap, 2) + 0.00001), 0.5)
    var mincontcap = cap_p1 
    mincontcap = roundDyn(unitconvert("capacity", mincontcap, 5, unit_capacity))
    ratedcap = roundDyn(unitconvert("capacity", ratedcap, 6, unit_capacity))

    let maxPermissibleOversizedRatedCap = ratedcap

    const trimGeometryDataMMT = model === "100MMT-SV" ? getTrimGeometryDataMMT(pceArtno, plgSiz, toleranceClassMMT) : getNullTrimGeometryDataMMT();
    
    const curvePointsMMT = createEmptyValveCharCurvePointsMMT();

    if (model === "100MMT-SV") {
            try {
                const { bodyCapCombined_Cv } = getBodyCapacitiesMMT(plgSiz, bodyStyle, isHfg, bodyConnType !== "Buttweld");

                // identical with test suite and yield data equivalent to Sales Toolkit
                let p1_barA = 220;
                let p2_barA = 2;
                let rho1_kgPm3 = 978;
                let visc_Pas = 0.000339;

                if (applyreqs === "Apply Requirements") {
                    const i = array_results_capacity.indexOf(Math.max.apply(null, array_results_capacity));
                    const barA = 51;
                    const kgPm3 = 7;
                    const Pas = 137;
                    p1_barA = unitconvert("pressure", servcondout[i].pressin, unit_pressserv, barA);
                    p2_barA = unitconvert("pressure", servcondout[i].pressout, unit_pressserv, barA);
                    rho1_kgPm3 = unitconvert("density", servcondout[i].density_in_1, unit_density, kgPm3);
                    visc_Pas = unitconvert("density", array_visc_user_1[i], unit_viscosity, Pas);
                }

                const { gapCv: gapCap_Cv } = getGapFlowDataMMT(p1_barA, p2_barA, rho1_kgPm3, visc_Pas, trimGeometryDataMMT);

                const valveCapacityCurveMMT = createValveCapacityCurveMMT(trimGeometryDataMMT, bodyCapCombined_Cv, gapCap_Cv);

                const { stk_pct, cap_Cv, cap_pct, totalCurvePoints } = curvePointsMMT;
                const relToPercent = 100
                for (let i = 0; i < totalCurvePoints; i++) {
                    stk_pct[i] = valveCapacityCurveMMT[i][1] * relToPercent;
                    cap_Cv[i] = valveCapacityCurveMMT[i][2];
                    cap_pct[i] = valveCapacityCurveMMT[i][3] * relToPercent;
                }

                const { valveRatedCap_Cv, minControllableCap_Cv, unitIndex_Cv } = getRatedCapAndMinControllableCapacitiesMMT(trimGeometryDataMMT, bodyCapCombined_Cv, gapCap_Cv);

                bodycap = bodyCapCombined_Cv;
                ratedcap = roundNumber(unitconvert("capacity", valveRatedCap_Cv, unitIndex_Cv, unit_capacity), 2);
                mincontcap = roundDyn(unitconvert("capacity", minControllableCap_Cv, unitIndex_Cv, unit_capacity));
            } catch (error) {
                errorAlert(error);
                mincontcap = 0;
                ratedcap = 0;
            }
        }

    const valveDataBEU = model === "BEU"
      ? getTrimDataFromCatalogueBEU(/** @type {PCEArtnoStandardBEU}*/(pceArtno))
      : null;

    const charCurveBEU = model === "BEU"
      ? getCharCurveBEU(valveDataBEU.char)
      : null;

    const Kv = 5;
    const Cv = 6;
    if (model === "BEU") {
      bodycap = 0;
      ratedcap = roundNumber(unitconvert("capacity", valveDataBEU.ratedCap_Kv, Kv, Cv), 2);
      mincontcap = roundDyn(unitconvert("capacity", valveDataBEU.minCap_Kv, Kv, Cv));
      maxPermissibleOversizedRatedCap = roundDyn(unitconvert("capacity", valveDataBEU.maxCap2_Kv * 2, Kv, unit_capacity));
    };

	  if (model === "VS") {
		  // Note : in pce class capacity unit is Cv-->6
		  // However, all the units are converted to Kv initially
		  ratedcap = roundNumber(roundDyn(unitconvert("capacity", cap_max, Kv, unit_capacity)), 2);
		  mincontcap = roundDyn(unitconvert("capacity", cap_min, Kv, Cv));
	  }

    //---DETERMINE MIN REQUIRED PLUG SIZE-----

    var capmax = unitconvert("capacity", CapMax, Kv, Cv)
    var capbody = 1 / Math.pow(1 / (2 * Math.pow(capmax, 2) + 0.001), 0.5)
    var reqplugin = roundDyn(Math.pow(capbody * 4 / (bff * Math.PI + 0.001), 0.5))
    var reqplugmm = roundDyn(Math.pow(capbody * 4 / (bff * Math.PI + 0.001), 0.5) * 25.4)

    if (model === "BEU") {
            const minPlugDia_mm = getMinRequiredTrimFromCatalogueBEU(CapMax,/** @type {pceCharBEU_nd}*/(char))
            reqplugmm = minPlugDia_mm;
            reqplugin = roundDyn(minPlugDia_mm / 25.4);
        }

        if (model === "VS") {
            let VS_minPlugSiz_mm = getVS_MinReqPlugSiz(unitconvert("capacity", cap_max, Kv, Cv)) //getVS_MinReqPlugSiz(capmax)
            reqplugmm = VS_minPlugSiz_mm;
            reqplugin = roundDyn(VS_minPlugSiz_mm / 25.4);
        }

    //---ESTIMATES STROKE, STAGES, HOLE DIA FOR EACH CONDITION--------ALSO CREATE SUB-TRIM MATRIX FOR SEGMENTED NOISE CALCULATIONS------------

    var actualbodycap = unitconvert("capacity", (Math.PI / 4) * Math.pow(bodyCvDia, 2) * bff, 6, 5)
    var reqtrimcap = []
    var trimcapmax = 0
    var trimcap_percent = []
    var stroke = []
    var stages = []
    var holedia = []


    // Create a 2D array with 100 rows and 12 columns of zeros
    var trimRangeMassflow = Array.from({ length: 100 }, () => Array(12).fill(0));

    var trimRangeStage = [];
    var trimRangeDia = [];

    trimRangeStage[0] = 0; trimRangeStage[1] = stg_p1; trimRangeStage[2] = stg_p2; trimRangeStage[3] = stg_p3; trimRangeStage[4] = stg_p4; trimRangeStage[5] = stg_p5; trimRangeStage[6] = stg_p6; trimRangeStage[7] = stg_p7; trimRangeStage[8] = stg_p8; trimRangeStage[9] = stg_p9; trimRangeStage[10] = stg_p10; trimRangeStage[11] = stg_max;
    trimRangeDia[0] = 0; trimRangeDia[1] = dia_p1; trimRangeDia[2] = dia_p2; trimRangeDia[3] = dia_p3; trimRangeDia[4] = dia_p4; trimRangeDia[5] = dia_p5; trimRangeDia[6] = dia_p6; trimRangeDia[7] = dia_p7; trimRangeDia[8] = dia_p8; trimRangeDia[9] = dia_p9; trimRangeDia[10] = dia_p10; trimRangeDia[11] = dia_max;

    //    for (var k = 0; k < 10; k++) {
    //		if(pce_unit_length == "mm"){trimRangeDia[k] = trimRangeDia[k]/1000}
    //		else {trimRangeDia[k] = trimRangeDia[k]*25.4/1000}
    //	  }


    for (var i = 0; i < number_conditions; i++) {
      if (array_condcheck[i] == 1) {
        if (applyreqs == "Apply Requirements") {                    
          if (array_results_capacity[i] < actualbodycap) {
            reqtrimcap[i] = 1 / Math.pow(1 / Math.pow(array_results_capacity[i], 2) - 1 / Math.pow(actualbodycap, 2) + 0.000000001, 0.5)
          } else { reqtrimcap[i] = 100000 }          
          trimcap_percent[i] = reqtrimcap[i] / (cap_max + 0.0001) * 100
          if (reqtrimcap[i] < cap_min) {
            stages[i] = 0; holedia[i] = dia_p1;
			if(pceType == "3D-Stack") {
				if (reqtrimcap[i] < cap_min_R3D) {stroke[i] = stk_min_R3D}
				else {stroke[i] = (reqtrimcap[i] - cap_min_R3D) / (cap_min - cap_min_R3D + 0.000001) * (stk_min - stk_min_R3D) + stk_min_R3D}
			} else {stroke[i] = stk_min;}
          } else if (reqtrimcap[i] > cap_max) {
            stroke[i] = 100; stages[i] = stg_max; holedia[i] = dia_max; trimRangeMassflow[i][0] = array_results_massflow_1[i]
          } else if (num_points == 0) {
            if (char == "Linear") { stroke[i] = trimcap_percent[i] } else if (char == "Equal Percentage") { stroke[i] = 100 * (Math.pow(1 - Math.pow(1 - trimcap_percent / 100, 2), 0.5)) }; stages[i] = stg_max; holedia[i] = dia_max;
            trimRangeMassflow[i][0] = array_results_massflow_1[i]

          } else if (num_points == 1) {
            if (reqtrimcap[i] <= cap_p1) {
              stroke[i] = (reqtrimcap[i] - cap_min) / (cap_p1 - cap_min + 0.001) * (stk_p1 - stk_min) + stk_min;
              stages[i] = stg_p1; holedia[i] = dia_p1
              trimRangeMassflow[i][1] = array_results_massflow_1[i]
            } else {
              stroke[i] = (reqtrimcap[i] - cap_p1) / (cap_max - cap_p1 + 0.001) * (100 - stk_p1) + stk_p1;
              stages[i] = stg_max; holedia[i] = dia_max
              trimRangeMassflow[i][9] = (stroke[i] - stk_p1) / (100 - stk_p1) * (cap_max - cap_p1) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][1] = array_results_massflow_1[i] - trimRangeMassflow[i][9];
            }

          } else if (num_points == 2) {
            if (reqtrimcap[i] <= cap_p1) {
              stroke[i] = (reqtrimcap[i] - cap_min) / (cap_p1 - cap_min + 0.001) * (stk_p1 - stk_min) + stk_min;
              stages[i] = stg_p1; holedia[i] = dia_p1;
              trimRangeMassflow[i][1] = array_results_massflow_1[i]
            } else if (reqtrimcap[i] > cap_p1 && reqtrimcap[i] <= cap_p2) {
              stroke[i] = (reqtrimcap[i] - cap_p1) / (cap_p2 - cap_p1 + 0.001) * (stk_p2 - stk_p1) + stk_p1;
              stages[i] = stg_p2; holedia[i] = dia_p2;
              trimRangeMassflow[i][2] = (stroke[i] - stk_p1) / (stk_p2 - stk_p1) * (cap_p2 - cap_p1) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][1] = cap_p1 / reqtrimcap[i] * array_results_massflow_1[i];
            } else {
              stroke[i] = (reqtrimcap[i] - cap_p2) / (cap_max - cap_p2 + 0.001) * (100 - stk_p2) + stk_p2;
              stages[i] = stg_max; holedia[i] = dia_max;
              trimRangeMassflow[i][9] = (stroke[i] - stk_p2) / (100 - stk_p2) * (cap_max - cap_p2) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][2] = (cap_p2 - cap_p1) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][1] = cap_p1 / reqtrimcap[i] * array_results_massflow_1[i];
            }

          } else if (num_points == 3) {
            if (reqtrimcap[i] <= cap_p1) {
              stroke[i] = (reqtrimcap[i] - cap_min) / (cap_p1 - cap_min + 0.001) * (stk_p1 - stk_min) + stk_min;
              stages[i] = stg_p1; holedia[i] = dia_p1;
              trimRangeMassflow[i][1] = array_results_massflow_1[i]
            } else if (reqtrimcap[i] > cap_p1 && reqtrimcap[i] <= cap_p2) {
              stroke[i] = (reqtrimcap[i] - cap_p1) / (cap_p2 - cap_p1 + 0.001) * (stk_p2 - stk_p1) + stk_p1;
              stages[i] = stg_p2; holedia[i] = dia_p2;
              trimRangeMassflow[i][2] = (stroke[i] - stk_p1) / (stk_p2 - stk_p1) * (cap_p2 - cap_p1) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][1] = cap_p1 / reqtrimcap[i] * array_results_massflow_1[i];
            } else if (reqtrimcap[i] > cap_p2 && reqtrimcap[i] <= cap_p3) {
              stroke[i] = (reqtrimcap[i] - cap_p2) / (cap_p3 - cap_p2 + 0.001) * (stk_p3 - stk_p2) + stk_p2;
              stages[i] = stg_p3; holedia[i] = dia_p3;
              trimRangeMassflow[i][3] = (stroke[i] - stk_p2) / (stk_p3 - stk_p2) * (cap_p3 - cap_p2) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][2] = (cap_p2 - cap_p1) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][1] = cap_p1 / reqtrimcap[i] * array_results_massflow_1[i];
            } else {
              stroke[i] = (reqtrimcap[i] - cap_p3) / (cap_max - cap_p3 + 0.001) * (100 - stk_p3) + stk_p3;
              stages[i] = stg_max; holedia[i] = dia_max;
              trimRangeMassflow[i][9] = (stroke[i] - stk_p3) / (100 - stk_p3) * (cap_max - cap_p3) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][3] = (cap_p3 - cap_p2) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][2] = (cap_p2 - cap_p1) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][1] = cap_p1 / reqtrimcap[i] * array_results_massflow_1[i];
            }

          } else if (num_points == 4) {
            if (reqtrimcap[i] <= cap_p1) {
              stroke[i] = (reqtrimcap[i] - cap_min) / (cap_p1 - cap_min + 0.001) * (stk_p1 - stk_min) + stk_min;
              stages[i] = stg_p1; holedia[i] = dia_p1;
              trimRangeMassflow[i][1] = array_results_massflow_1[i]
            } else if (reqtrimcap[i] > cap_p1 && reqtrimcap[i] <= cap_p2) {
              stroke[i] = (reqtrimcap[i] - cap_p1) / (cap_p2 - cap_p1 + 0.001) * (stk_p2 - stk_p1) + stk_p1;
              stages[i] = stg_p2; holedia[i] = dia_p2;
              trimRangeMassflow[i][2] = (stroke[i] - stk_p1) / (stk_p2 - stk_p1) * (cap_p2 - cap_p1) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][1] = cap_p1 / reqtrimcap[i] * array_results_massflow_1[i];
            } else if (reqtrimcap[i] > cap_p2 && reqtrimcap[i] <= cap_p3) {
              stroke[i] = (reqtrimcap[i] - cap_p2) / (cap_p3 - cap_p2 + 0.001) * (stk_p3 - stk_p2) + stk_p2;
              stages[i] = stg_p3; holedia[i] = dia_p3;
              trimRangeMassflow[i][3] = (stroke[i] - stk_p2) / (stk_p3 - stk_p2) * (cap_p3 - cap_p2) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][2] = (cap_p2 - cap_p1) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][1] = cap_p1 / reqtrimcap[i] * array_results_massflow_1[i];
            } else if (reqtrimcap[i] > cap_p3 && reqtrimcap[i] <= cap_p4) {
              stroke[i] = (reqtrimcap[i] - cap_p3) / (cap_p4 - cap_p3 + 0.001) * (stk_p4 - stk_p3) + stk_p3;
              stages[i] = stg_p4; holedia[i] = dia_p4;
              trimRangeMassflow[i][4] = (stroke[i] - stk_p3) / (stk_p4 - stk_p3) * (cap_p4 - cap_p3) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][3] = (cap_p3 - cap_p2) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][2] = (cap_p2 - cap_p1) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][1] = cap_p1 / reqtrimcap[i] * array_results_massflow_1[i];
            } else {
              stroke[i] = (reqtrimcap[i] - cap_p4) / (cap_max - cap_p4 + 0.001) * (100 - stk_p4) + stk_p4;
              stages[i] = stg_max; holedia[i] = dia_max;
              trimRangeMassflow[i][9] = (stroke[i] - stk_p4) / (100 - stk_p4) * (cap_max - cap_p4) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][4] = (cap_p4 - cap_p3) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][3] = (cap_p3 - cap_p2) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][2] = (cap_p2 - cap_p1) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][1] = cap_p1 / reqtrimcap[i] * array_results_massflow_1[i];
            }

          } else if (num_points == 5) {
            if (reqtrimcap[i] <= cap_p1) {
              stroke[i] = (reqtrimcap[i] - cap_min) / (cap_p1 - cap_min + 0.001) * (stk_p1 - stk_min) + stk_min;
              stages[i] = stg_p1; holedia[i] = dia_p1;
              trimRangeMassflow[i][1] = array_results_massflow_1[i]
            } else if (reqtrimcap[i] > cap_p1 && reqtrimcap[i] <= cap_p2) {
              stroke[i] = (reqtrimcap[i] - cap_p1) / (cap_p2 - cap_p1 + 0.001) * (stk_p2 - stk_p1) + stk_p1;
              stages[i] = stg_p2; holedia[i] = dia_p2;
              trimRangeMassflow[i][2] = (stroke[i] - stk_p1) / (stk_p2 - stk_p1) * (cap_p2 - cap_p1) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][1] = cap_p1 / reqtrimcap[i] * array_results_massflow_1[i];
            } else if (reqtrimcap[i] > cap_p2 && reqtrimcap[i] <= cap_p3) {
              stroke[i] = (reqtrimcap[i] - cap_p2) / (cap_p3 - cap_p2 + 0.001) * (stk_p3 - stk_p2) + stk_p2;
              stages[i] = stg_p3; holedia[i] = dia_p3;
              trimRangeMassflow[i][3] = (stroke[i] - stk_p2) / (stk_p3 - stk_p2) * (cap_p3 - cap_p2) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][2] = (cap_p2 - cap_p1) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][1] = cap_p1 / reqtrimcap[i] * array_results_massflow_1[i];
            } else if (reqtrimcap[i] > cap_p3 && reqtrimcap[i] <= cap_p4) {
              stroke[i] = (reqtrimcap[i] - cap_p3) / (cap_p4 - cap_p3 + 0.001) * (stk_p4 - stk_p3) + stk_p3;
              stages[i] = stg_p4; holedia[i] = dia_p4;
              trimRangeMassflow[i][4] = (stroke[i] - stk_p3) / (stk_p4 - stk_p3) * (cap_p4 - cap_p3) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][3] = (cap_p3 - cap_p2) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][2] = (cap_p2 - cap_p1) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][1] = cap_p1 / reqtrimcap[i] * array_results_massflow_1[i];
            } else if (reqtrimcap[i] > cap_p4 && reqtrimcap[i] <= cap_p5) {
              stroke[i] = (reqtrimcap[i] - cap_p4) / (cap_p5 - cap_p4 + 0.001) * (stk_p5 - stk_p4) + stk_p4;
              stages[i] = stg_p5; holedia[i] = dia_p5;
              trimRangeMassflow[i][5] = (stroke[i] - stk_p4) / (stk_p5 - stk_p4) * (cap_p5 - cap_p4) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][4] = (cap_p4 - cap_p3) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][3] = (cap_p3 - cap_p2) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][2] = (cap_p2 - cap_p1) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][1] = cap_p1 / reqtrimcap[i] * array_results_massflow_1[i];
            } else {
              stroke[i] = (reqtrimcap[i] - cap_p5) / (cap_max - cap_p5 + 0.001) * (100 - stk_p5) + stk_p5;
              stages[i] = stg_max; holedia[i] = dia_max;
              trimRangeMassflow[i][9] = (stroke[i] - stk_p5) / (100 - stk_p5) * (cap_max - cap_p5) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][5] = (cap_p5 - cap_p4) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][4] = (cap_p4 - cap_p3) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][3] = (cap_p3 - cap_p2) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][2] = (cap_p2 - cap_p1) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][1] = cap_p1 / reqtrimcap[i] * array_results_massflow_1[i];
            }

          } else if (num_points == 6) {
            if (reqtrimcap[i] <= cap_p1) {
              stroke[i] = (reqtrimcap[i] - cap_min) / (cap_p1 - cap_min + 0.001) * (stk_p1 - stk_min) + stk_min;
              stages[i] = stg_p1; holedia[i] = dia_p1;
              trimRangeMassflow[i][1] = array_results_massflow_1[i]
            } else if (reqtrimcap[i] > cap_p1 && reqtrimcap[i] <= cap_p2) {
              stroke[i] = (reqtrimcap[i] - cap_p1) / (cap_p2 - cap_p1 + 0.001) * (stk_p2 - stk_p1) + stk_p1;
              stages[i] = stg_p2; holedia[i] = dia_p2;
              trimRangeMassflow[i][2] = (stroke[i] - stk_p1) / (stk_p2 - stk_p1) * (cap_p2 - cap_p1) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][1] = cap_p1 / reqtrimcap[i] * array_results_massflow_1[i];
            } else if (reqtrimcap[i] > cap_p2 && reqtrimcap[i] <= cap_p3) {
              stroke[i] = (reqtrimcap[i] - cap_p2) / (cap_p3 - cap_p2 + 0.001) * (stk_p3 - stk_p2) + stk_p2;
              stages[i] = stg_p3; holedia[i] = dia_p3;
              trimRangeMassflow[i][3] = (stroke[i] - stk_p2) / (stk_p3 - stk_p2) * (cap_p3 - cap_p2) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][2] = (cap_p2 - cap_p1) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][1] = cap_p1 / reqtrimcap[i] * array_results_massflow_1[i];
            } else if (reqtrimcap[i] > cap_p3 && reqtrimcap[i] <= cap_p4) {
              stroke[i] = (reqtrimcap[i] - cap_p3) / (cap_p4 - cap_p3 + 0.001) * (stk_p4 - stk_p3) + stk_p3;
              stages[i] = stg_p4; holedia[i] = dia_p4;
              trimRangeMassflow[i][4] = (stroke[i] - stk_p3) / (stk_p4 - stk_p3) * (cap_p4 - cap_p3) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][3] = (cap_p3 - cap_p2) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][2] = (cap_p2 - cap_p1) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][1] = cap_p1 / reqtrimcap[i] * array_results_massflow_1[i];
            } else if (reqtrimcap[i] > cap_p4 && reqtrimcap[i] <= cap_p5) {
              stroke[i] = (reqtrimcap[i] - cap_p4) / (cap_p5 - cap_p4 + 0.001) * (stk_p5 - stk_p4) + stk_p4;
              stages[i] = stg_p5; holedia[i] = dia_p5;
              trimRangeMassflow[i][5] = (stroke[i] - stk_p4) / (stk_p5 - stk_p4) * (cap_p5 - cap_p4) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][4] = (cap_p4 - cap_p3) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][3] = (cap_p3 - cap_p2) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][2] = (cap_p2 - cap_p1) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][1] = cap_p1 / reqtrimcap[i] * array_results_massflow_1[i];
            } else if (reqtrimcap[i] > cap_p5 && reqtrimcap[i] <= cap_p6) {
              stroke[i] = (reqtrimcap[i] - cap_p5) / (cap_p6 - cap_p5 + 0.001) * (stk_p6 - stk_p5) + stk_p5;
              stages[i] = stg_p6; holedia[i] = dia_p6;
              trimRangeMassflow[i][6] = (stroke[i] - stk_p5) / (stk_p6 - stk_p5) * (cap_p6 - cap_p5) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][5] = (cap_p5 - cap_p4) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][4] = (cap_p4 - cap_p3) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][3] = (cap_p3 - cap_p2) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][2] = (cap_p2 - cap_p1) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][1] = cap_p1 / reqtrimcap[i] * array_results_massflow_1[i];
            } else {
              stroke[i] = (reqtrimcap[i] - cap_p6) / (cap_max - cap_p6 + 0.001) * (100 - stk_p6) + stk_p6;
              stages[i] = stg_max; holedia[i] = dia_max;
              trimRangeMassflow[i][9] = (stroke[i] - stk_p6) / (100 - stk_p6) * (cap_max - cap_p6) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][6] = (cap_p6 - cap_p5) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][5] = (cap_p5 - cap_p4) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][4] = (cap_p4 - cap_p3) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][3] = (cap_p3 - cap_p2) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][2] = (cap_p2 - cap_p1) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][1] = cap_p1 / reqtrimcap[i] * array_results_massflow_1[i];
            }

          } else if (num_points == 7) {
            if (reqtrimcap[i] <= cap_p1) {
              stroke[i] = (reqtrimcap[i] - cap_min) / (cap_p1 - cap_min + 0.001) * (stk_p1 - stk_min) + stk_min;
              stages[i] = stg_p1; holedia[i] = dia_p1;
              trimRangeMassflow[i][1] = array_results_massflow_1[i]
            } else if (reqtrimcap[i] > cap_p1 && reqtrimcap[i] <= cap_p2) {
              stroke[i] = (reqtrimcap[i] - cap_p1) / (cap_p2 - cap_p1 + 0.001) * (stk_p2 - stk_p1) + stk_p1;
              stages[i] = stg_p2; holedia[i] = dia_p2;
              trimRangeMassflow[i][2] = (stroke[i] - stk_p1) / (stk_p2 - stk_p1) * (cap_p2 - cap_p1) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][1] = cap_p1 / reqtrimcap[i] * array_results_massflow_1[i];
            } else if (reqtrimcap[i] > cap_p2 && reqtrimcap[i] <= cap_p3) {
              stroke[i] = (reqtrimcap[i] - cap_p2) / (cap_p3 - cap_p2 + 0.001) * (stk_p3 - stk_p2) + stk_p2;
              stages[i] = stg_p3; holedia[i] = dia_p3;
              trimRangeMassflow[i][3] = (stroke[i] - stk_p2) / (stk_p3 - stk_p2) * (cap_p3 - cap_p2) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][2] = (cap_p2 - cap_p1) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][1] = cap_p1 / reqtrimcap[i] * array_results_massflow_1[i];
            } else if (reqtrimcap[i] > cap_p3 && reqtrimcap[i] <= cap_p4) {
              stroke[i] = (reqtrimcap[i] - cap_p3) / (cap_p4 - cap_p3 + 0.001) * (stk_p4 - stk_p3) + stk_p3;
              stages[i] = stg_p4; holedia[i] = dia_p4;
              trimRangeMassflow[i][4] = (stroke[i] - stk_p3) / (stk_p4 - stk_p3) * (cap_p4 - cap_p3) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][3] = (cap_p3 - cap_p2) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][2] = (cap_p2 - cap_p1) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][1] = cap_p1 / reqtrimcap[i] * array_results_massflow_1[i];
            } else if (reqtrimcap[i] > cap_p4 && reqtrimcap[i] <= cap_p5) {
              stroke[i] = (reqtrimcap[i] - cap_p4) / (cap_p5 - cap_p4 + 0.001) * (stk_p5 - stk_p4) + stk_p4;
              stages[i] = stg_p5; holedia[i] = dia_p5;
              trimRangeMassflow[i][5] = (stroke[i] - stk_p4) / (stk_p5 - stk_p4) * (cap_p5 - cap_p4) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][4] = (cap_p4 - cap_p3) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][3] = (cap_p3 - cap_p2) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][2] = (cap_p2 - cap_p1) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][1] = cap_p1 / reqtrimcap[i] * array_results_massflow_1[i];
            } else if (reqtrimcap[i] > cap_p5 && reqtrimcap[i] <= cap_p6) {
              stroke[i] = (reqtrimcap[i] - cap_p5) / (cap_p6 - cap_p5 + 0.001) * (stk_p6 - stk_p5) + stk_p5;
              stages[i] = stg_p6; holedia[i] = dia_p6;
              trimRangeMassflow[i][6] = (stroke[i] - stk_p5) / (stk_p6 - stk_p5) * (cap_p6 - cap_p5) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][5] = (cap_p5 - cap_p4) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][4] = (cap_p4 - cap_p3) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][3] = (cap_p3 - cap_p2) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][2] = (cap_p2 - cap_p1) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][1] = cap_p1 / reqtrimcap[i] * array_results_massflow_1[i];
            } else if (reqtrimcap[i] > cap_p6 && reqtrimcap[i] <= cap_p7) {
              stroke[i] = (reqtrimcap[i] - cap_p6) / (cap_p7 - cap_p6 + 0.001) * (stk_p7 - stk_p6) + stk_p6;
              stages[i] = stg_p7; holedia[i] = dia_p7;
              trimRangeMassflow[i][7] = (stroke[i] - stk_p6) / (stk_p7 - stk_p6) * (cap_p7 - cap_p6) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][6] = (cap_p6 - cap_p5) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][5] = (cap_p5 - cap_p4) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][4] = (cap_p4 - cap_p3) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][3] = (cap_p3 - cap_p2) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][2] = (cap_p2 - cap_p1) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][1] = cap_p1 / reqtrimcap[i] * array_results_massflow_1[i];
            } else {
              stroke[i] = (reqtrimcap[i] - cap_p7) / (cap_max - cap_p7 + 0.001) * (100 - stk_p7) + stk_p7;
              stages[i] = stg_p8; holedia[i] = dia_p8;
              trimRangeMassflow[i][9] = (stroke[i] - stk_p7) / (100 - stk_p7) * (cap_max - cap_p7) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][7] = (cap_p7 - cap_p6) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][6] = (cap_p6 - cap_p5) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][5] = (cap_p5 - cap_p4) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][4] = (cap_p4 - cap_p3) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][3] = (cap_p3 - cap_p2) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][2] = (cap_p2 - cap_p1) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][1] = cap_p1 / reqtrimcap[i] * array_results_massflow_1[i];
            }

          } else if (num_points == 8) {
            if (reqtrimcap[i] <= cap_p1) {
              stroke[i] = (reqtrimcap[i] - cap_min) / (cap_p1 - cap_min + 0.001) * (stk_p1 - stk_min) + stk_min;
              stages[i] = stg_p1; holedia[i] = dia_p1;
              trimRangeMassflow[i][1] = array_results_massflow_1[i]              
            } else if (reqtrimcap[i] > cap_p1 && reqtrimcap[i] <= cap_p2) {
              stroke[i] = (reqtrimcap[i] - cap_p1) / (cap_p2 - cap_p1 + 0.001) * (stk_p2 - stk_p1) + stk_p1;
              stages[i] = stg_p2; holedia[i] = dia_p2;
              trimRangeMassflow[i][2] = (stroke[i] - stk_p1) / (stk_p2 - stk_p1) * (cap_p2 - cap_p1) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][1] = cap_p1 / reqtrimcap[i] * array_results_massflow_1[i];
            } else if (reqtrimcap[i] > cap_p2 && reqtrimcap[i] <= cap_p3) {
              stroke[i] = (reqtrimcap[i] - cap_p2) / (cap_p3 - cap_p2 + 0.001) * (stk_p3 - stk_p2) + stk_p2;
              stages[i] = stg_p3; holedia[i] = dia_p3;
              trimRangeMassflow[i][3] = (stroke[i] - stk_p2) / (stk_p3 - stk_p2) * (cap_p3 - cap_p2) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][2] = (cap_p2 - cap_p1) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][1] = cap_p1 / reqtrimcap[i] * array_results_massflow_1[i];
            } else if (reqtrimcap[i] > cap_p3 && reqtrimcap[i] <= cap_p4) {
              stroke[i] = (reqtrimcap[i] - cap_p3) / (cap_p4 - cap_p3 + 0.001) * (stk_p4 - stk_p3) + stk_p3;
              stages[i] = stg_p4; holedia[i] = dia_p4;
              trimRangeMassflow[i][4] = (stroke[i] - stk_p3) / (stk_p4 - stk_p3) * (cap_p4 - cap_p3) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][3] = (cap_p3 - cap_p2) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][2] = (cap_p2 - cap_p1) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][1] = cap_p1 / reqtrimcap[i] * array_results_massflow_1[i];
            } else if (reqtrimcap[i] > cap_p4 && reqtrimcap[i] <= cap_p5) {
              stroke[i] = (reqtrimcap[i] - cap_p4) / (cap_p5 - cap_p4 + 0.001) * (stk_p5 - stk_p4) + stk_p4;
              stages[i] = stg_p5; holedia[i] = dia_p5;
              trimRangeMassflow[i][5] = (stroke[i] - stk_p4) / (stk_p5 - stk_p4) * (cap_p5 - cap_p4) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][4] = (cap_p4 - cap_p3) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][3] = (cap_p3 - cap_p2) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][2] = (cap_p2 - cap_p1) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][1] = cap_p1 / reqtrimcap[i] * array_results_massflow_1[i];
            } else if (reqtrimcap[i] > cap_p5 && reqtrimcap[i] <= cap_p6) {
              stroke[i] = (reqtrimcap[i] - cap_p5) / (cap_p6 - cap_p5 + 0.001) * (stk_p6 - stk_p5) + stk_p5;
              stages[i] = stg_p6; holedia[i] = dia_p6;
              trimRangeMassflow[i][6] = (stroke[i] - stk_p5) / (stk_p6 - stk_p5) * (cap_p6 - cap_p5) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][5] = (cap_p5 - cap_p4) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][4] = (cap_p4 - cap_p3) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][3] = (cap_p3 - cap_p2) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][2] = (cap_p2 - cap_p1) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][1] = cap_p1 / reqtrimcap[i] * array_results_massflow_1[i];
            } else if (reqtrimcap[i] > cap_p6 && reqtrimcap[i] <= cap_p7) {
              stroke[i] = (reqtrimcap[i] - cap_p6) / (cap_p7 - cap_p6 + 0.001) * (stk_p7 - stk_p6) + stk_p6;
              stages[i] = stg_p7; holedia[i] = dia_p7;
              trimRangeMassflow[i][7] = (stroke[i] - stk_p6) / (stk_p7 - stk_p6) * (cap_p7 - cap_p6) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][6] = (cap_p6 - cap_p5) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][5] = (cap_p5 - cap_p4) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][4] = (cap_p4 - cap_p3) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][3] = (cap_p3 - cap_p2) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][2] = (cap_p2 - cap_p1) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][1] = cap_p1 / reqtrimcap[i] * array_results_massflow_1[i];
            } else if (reqtrimcap[i] > cap_p7 && reqtrimcap[i] <= cap_p8) {
              stroke[i] = (reqtrimcap[i] - cap_p7) / (cap_p8 - cap_p7 + 0.001) * (stk_p8 - stk_p7) + stk_p7;
              stages[i] = stg_p8; holedia[i] = dia_p8;
              trimRangeMassflow[i][8] = (stroke[i] - stk_p7) / (stk_p8 - stk_p7) * (cap_p8 - cap_p7) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][7] = (cap_p7 - cap_p6) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][6] = (cap_p6 - cap_p5) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][5] = (cap_p5 - cap_p4) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][4] = (cap_p4 - cap_p3) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][3] = (cap_p3 - cap_p2) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][2] = (cap_p2 - cap_p1) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][1] = cap_p1 / reqtrimcap[i] * array_results_massflow_1[i];
            } else {
              stroke[i] = (reqtrimcap[i] - cap_p8) / (cap_max - cap_p8 + 0.001) * (100 - stk_p8) + stk_p8;
              stages[i] = stg_max; holedia[i] = dia_max;
              trimRangeMassflow[i][9] = (stroke[i] - stk_p8) / (100 - stk_p8) * (cap_max - cap_p8) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][8] = (cap_p8 - cap_p7) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][7] = (cap_p7 - cap_p6) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][6] = (cap_p6 - cap_p5) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][5] = (cap_p5 - cap_p4) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][4] = (cap_p4 - cap_p3) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][3] = (cap_p3 - cap_p2) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][2] = (cap_p2 - cap_p1) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][1] = cap_p1 / reqtrimcap[i] * array_results_massflow_1[i];
            }
          }
          else if (num_points == 9) {
            if (reqtrimcap[i] <= cap_p1) {
              stroke[i] = (reqtrimcap[i] - cap_min) / (cap_p1 - cap_min + 0.001) * (stk_p1 - stk_min) + stk_min;
              stages[i] = stg_p1; holedia[i] = dia_p1;
              trimRangeMassflow[i][1] = array_results_massflow_1[i]
            } else if (reqtrimcap[i] > cap_p1 && reqtrimcap[i] <= cap_p2) {
              stroke[i] = (reqtrimcap[i] - cap_p1) / (cap_p2 - cap_p1 + 0.001) * (stk_p2 - stk_p1) + stk_p1;
              stages[i] = stg_p2; holedia[i] = dia_p2;
              trimRangeMassflow[i][2] = (stroke[i] - stk_p1) / (stk_p2 - stk_p1) * (cap_p2 - cap_p1) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][1] = cap_p1 / reqtrimcap[i] * array_results_massflow_1[i];
            } else if (reqtrimcap[i] > cap_p2 && reqtrimcap[i] <= cap_p3) {
              stroke[i] = (reqtrimcap[i] - cap_p2) / (cap_p3 - cap_p2 + 0.001) * (stk_p3 - stk_p2) + stk_p2;
              stages[i] = stg_p3; holedia[i] = dia_p3;
              trimRangeMassflow[i][3] = (stroke[i] - stk_p2) / (stk_p3 - stk_p2) * (cap_p3 - cap_p2) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][2] = (cap_p2 - cap_p1) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][1] = cap_p1 / reqtrimcap[i] * array_results_massflow_1[i];
            } else if (reqtrimcap[i] > cap_p3 && reqtrimcap[i] <= cap_p4) {
              stroke[i] = (reqtrimcap[i] - cap_p3) / (cap_p4 - cap_p3 + 0.001) * (stk_p4 - stk_p3) + stk_p3;
              stages[i] = stg_p4; holedia[i] = dia_p4;
              trimRangeMassflow[i][4] = (stroke[i] - stk_p3) / (stk_p4 - stk_p3) * (cap_p4 - cap_p3) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][3] = (cap_p3 - cap_p2) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][2] = (cap_p2 - cap_p1) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][1] = cap_p1 / reqtrimcap[i] * array_results_massflow_1[i];
            } else if (reqtrimcap[i] > cap_p4 && reqtrimcap[i] <= cap_p5) {
              stroke[i] = (reqtrimcap[i] - cap_p4) / (cap_p5 - cap_p4 + 0.001) * (stk_p5 - stk_p4) + stk_p4;
              stages[i] = stg_p5; holedia[i] = dia_p5;
              trimRangeMassflow[i][5] = (stroke[i] - stk_p4) / (stk_p5 - stk_p4) * (cap_p5 - cap_p4) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][4] = (cap_p4 - cap_p3) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][3] = (cap_p3 - cap_p2) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][2] = (cap_p2 - cap_p1) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][1] = cap_p1 / reqtrimcap[i] * array_results_massflow_1[i];
            } else if (reqtrimcap[i] > cap_p5 && reqtrimcap[i] <= cap_p6) {
              stroke[i] = (reqtrimcap[i] - cap_p5) / (cap_p6 - cap_p5 + 0.001) * (stk_p6 - stk_p5) + stk_p5;
              stages[i] = stg_p6; holedia[i] = dia_p6;
              trimRangeMassflow[i][6] = (stroke[i] - stk_p5) / (stk_p6 - stk_p5) * (cap_p6 - cap_p5) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][5] = (cap_p5 - cap_p4) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][4] = (cap_p4 - cap_p3) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][3] = (cap_p3 - cap_p2) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][2] = (cap_p2 - cap_p1) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][1] = cap_p1 / reqtrimcap[i] * array_results_massflow_1[i];
            } else if (reqtrimcap[i] > cap_p6 && reqtrimcap[i] <= cap_p7) {
              stroke[i] = (reqtrimcap[i] - cap_p6) / (cap_p7 - cap_p6 + 0.001) * (stk_p7 - stk_p6) + stk_p6;
              stages[i] = stg_p7; holedia[i] = dia_p7;
              trimRangeMassflow[i][7] = (stroke[i] - stk_p6) / (stk_p7 - stk_p6) * (cap_p7 - cap_p6) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][6] = (cap_p6 - cap_p5) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][5] = (cap_p5 - cap_p4) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][4] = (cap_p4 - cap_p3) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][3] = (cap_p3 - cap_p2) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][2] = (cap_p2 - cap_p1) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][1] = cap_p1 / reqtrimcap[i] * array_results_massflow_1[i];
            } else if (reqtrimcap[i] > cap_p7 && reqtrimcap[i] <= cap_p8) {
              stroke[i] = (reqtrimcap[i] - cap_p7) / (cap_p8 - cap_p7 + 0.001) * (stk_p8 - stk_p7) + stk_p7;
              stages[i] = stg_p8; holedia[i] = dia_p8;
              trimRangeMassflow[i][8] = (stroke[i] - stk_p7) / (stk_p8 - stk_p7) * (cap_p8 - cap_p7) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][7] = (cap_p7 - cap_p6) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][6] = (cap_p6 - cap_p5) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][5] = (cap_p5 - cap_p4) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][4] = (cap_p4 - cap_p3) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][3] = (cap_p3 - cap_p2) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][2] = (cap_p2 - cap_p1) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][1] = cap_p1 / reqtrimcap[i] * array_results_massflow_1[i];
            } else if(reqtrimcap[i] > cap_p8 && reqtrimcap[i] <= cap_p9) {
              stroke[i] = (reqtrimcap[i] - cap_p8) / (cap_p9 - cap_p8 + 0.001) * (100 - stk_p8) + stk_p8;
              stages[i] = stg_p9; holedia[i] = dia_p9;
              trimRangeMassflow[i][9] = (stroke[i] - stk_p8) / (100 - stk_p8) * (cap_p9 - cap_p8) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][8] = (cap_p8 - cap_p7) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][7] = (cap_p7 - cap_p6) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][6] = (cap_p6 - cap_p5) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][5] = (cap_p5 - cap_p4) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][4] = (cap_p4 - cap_p3) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][3] = (cap_p3 - cap_p2) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][2] = (cap_p2 - cap_p1) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][1] = cap_p1 / reqtrimcap[i] * array_results_massflow_1[i];
            }
            else {
              stroke[i] = (reqtrimcap[i] - cap_p9) / (cap_p10 - cap_p9 + 0.001) * (100 - stk_p9) + stk_p9;
              stages[i] = stg_p10; holedia[i] = dia_p10;
              trimRangeMassflow[i][10] = (stroke[i] - stk_p9) / (100 - stk_p9) * (cap_p10 - cap_p9) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][9] = (cap_p9 - cap_p8) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][8] = (cap_p8 - cap_p7) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][7] = (cap_p7 - cap_p6) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][6] = (cap_p6 - cap_p5) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][5] = (cap_p5 - cap_p4) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][4] = (cap_p4 - cap_p3) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][3] = (cap_p3 - cap_p2) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][2] = (cap_p2 - cap_p1) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][1] = cap_p1 / reqtrimcap[i] * array_results_massflow_1[i];
            }
          }else if (num_points == 10) {
            if (reqtrimcap[i] <= cap_p1) {
              stroke[i] = (reqtrimcap[i] - cap_min) / (cap_p1 - cap_min + 0.001) * (stk_p1 - stk_min) + stk_min;
              stages[i] = stg_p1; holedia[i] = dia_p1;
              trimRangeMassflow[i][1] = array_results_massflow_1[i]
            } else if (reqtrimcap[i] > cap_p1 && reqtrimcap[i] <= cap_p2) {
              stroke[i] = (reqtrimcap[i] - cap_p1) / (cap_p2 - cap_p1 + 0.001) * (stk_p2 - stk_p1) + stk_p1;
              stages[i] = stg_p2; holedia[i] = dia_p2;
              trimRangeMassflow[i][2] = (stroke[i] - stk_p1) / (stk_p2 - stk_p1) * (cap_p2 - cap_p1) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][1] = cap_p1 / reqtrimcap[i] * array_results_massflow_1[i];
            } else if (reqtrimcap[i] > cap_p2 && reqtrimcap[i] <= cap_p3) {
              stroke[i] = (reqtrimcap[i] - cap_p2) / (cap_p3 - cap_p2 + 0.001) * (stk_p3 - stk_p2) + stk_p2;
              stages[i] = stg_p3; holedia[i] = dia_p3;
              trimRangeMassflow[i][3] = (stroke[i] - stk_p2) / (stk_p3 - stk_p2) * (cap_p3 - cap_p2) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][2] = (cap_p2 - cap_p1) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][1] = cap_p1 / reqtrimcap[i] * array_results_massflow_1[i];
            } else if (reqtrimcap[i] > cap_p3 && reqtrimcap[i] <= cap_p4) {
              stroke[i] = (reqtrimcap[i] - cap_p3) / (cap_p4 - cap_p3 + 0.001) * (stk_p4 - stk_p3) + stk_p3;
              stages[i] = stg_p4; holedia[i] = dia_p4;
              trimRangeMassflow[i][4] = (stroke[i] - stk_p3) / (stk_p4 - stk_p3) * (cap_p4 - cap_p3) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][3] = (cap_p3 - cap_p2) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][2] = (cap_p2 - cap_p1) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][1] = cap_p1 / reqtrimcap[i] * array_results_massflow_1[i];
            } else if (reqtrimcap[i] > cap_p4 && reqtrimcap[i] <= cap_p5) {
              stroke[i] = (reqtrimcap[i] - cap_p4) / (cap_p5 - cap_p4 + 0.001) * (stk_p5 - stk_p4) + stk_p4;
              stages[i] = stg_p5; holedia[i] = dia_p5;
              trimRangeMassflow[i][5] = (stroke[i] - stk_p4) / (stk_p5 - stk_p4) * (cap_p5 - cap_p4) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][4] = (cap_p4 - cap_p3) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][3] = (cap_p3 - cap_p2) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][2] = (cap_p2 - cap_p1) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][1] = cap_p1 / reqtrimcap[i] * array_results_massflow_1[i];
            } else if (reqtrimcap[i] > cap_p5 && reqtrimcap[i] <= cap_p6) {
              stroke[i] = (reqtrimcap[i] - cap_p5) / (cap_p6 - cap_p5 + 0.001) * (stk_p6 - stk_p5) + stk_p5;
              stages[i] = stg_p6; holedia[i] = dia_p6;
              trimRangeMassflow[i][6] = (stroke[i] - stk_p5) / (stk_p6 - stk_p5) * (cap_p6 - cap_p5) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][5] = (cap_p5 - cap_p4) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][4] = (cap_p4 - cap_p3) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][3] = (cap_p3 - cap_p2) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][2] = (cap_p2 - cap_p1) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][1] = cap_p1 / reqtrimcap[i] * array_results_massflow_1[i];
            } else if (reqtrimcap[i] > cap_p6 && reqtrimcap[i] <= cap_p7) {
              stroke[i] = (reqtrimcap[i] - cap_p6) / (cap_p7 - cap_p6 + 0.001) * (stk_p7 - stk_p6) + stk_p6;
              stages[i] = stg_p7; holedia[i] = dia_p7;
              trimRangeMassflow[i][7] = (stroke[i] - stk_p6) / (stk_p7 - stk_p6) * (cap_p7 - cap_p6) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][6] = (cap_p6 - cap_p5) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][5] = (cap_p5 - cap_p4) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][4] = (cap_p4 - cap_p3) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][3] = (cap_p3 - cap_p2) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][2] = (cap_p2 - cap_p1) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][1] = cap_p1 / reqtrimcap[i] * array_results_massflow_1[i];
            } else if (reqtrimcap[i] > cap_p7 && reqtrimcap[i] <= cap_p8) {
              stroke[i] = (reqtrimcap[i] - cap_p7) / (cap_p8 - cap_p7 + 0.001) * (stk_p8 - stk_p7) + stk_p7;
              stages[i] = stg_p8; holedia[i] = dia_p8;
              trimRangeMassflow[i][8] = (stroke[i] - stk_p7) / (stk_p8 - stk_p7) * (cap_p8 - cap_p7) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][7] = (cap_p7 - cap_p6) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][6] = (cap_p6 - cap_p5) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][5] = (cap_p5 - cap_p4) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][4] = (cap_p4 - cap_p3) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][3] = (cap_p3 - cap_p2) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][2] = (cap_p2 - cap_p1) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][1] = cap_p1 / reqtrimcap[i] * array_results_massflow_1[i];
            } else if(reqtrimcap[i] > cap_p8 && reqtrimcap[i] <= cap_p9) {
              stroke[i] = (reqtrimcap[i] - cap_p8) / (cap_p9 - cap_p8 + 0.001) * (100 - stk_p8) + stk_p8;
              stages[i] = stg_p9; holedia[i] = dia_p9;
              trimRangeMassflow[i][9] = (stroke[i] - stk_p8) / (100 - stk_p8) * (cap_p9 - cap_p8) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][8] = (cap_p8 - cap_p7) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][7] = (cap_p7 - cap_p6) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][6] = (cap_p6 - cap_p5) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][5] = (cap_p5 - cap_p4) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][4] = (cap_p4 - cap_p3) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][3] = (cap_p3 - cap_p2) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][2] = (cap_p2 - cap_p1) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][1] = cap_p1 / reqtrimcap[i] * array_results_massflow_1[i];
            }
            else if(reqtrimcap[i] > cap_p9 && reqtrimcap[i] <= cap_max){
              stroke[i] = (reqtrimcap[i] - cap_p9) / (cap_max - cap_p9 + 0.001) * (100 - stk_p9) + stk_p9;
              stages[i] = stg_max; holedia[i] = dia_max;
              trimRangeMassflow[i][10] = (stroke[i] - stk_p9) / (100 - stk_p9) * (cap_max - cap_p9) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][9] = (cap_p9 - cap_p8) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][8] = (cap_p8 - cap_p7) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][7] = (cap_p7 - cap_p6) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][6] = (cap_p6 - cap_p5) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][5] = (cap_p5 - cap_p4) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][4] = (cap_p4 - cap_p3) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][3] = (cap_p3 - cap_p2) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][2] = (cap_p2 - cap_p1) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][1] = cap_p1 / reqtrimcap[i] * array_results_massflow_1[i];
            }
            else {
              stroke[i] = (reqtrimcap[i] - cap_p10) / (cap_max - cap_p10 + 0.001) * (100 - stk_p10) + stk_p10;
              stages[i] = stg_max; holedia[i] = dia_max;
              trimRangeMassflow[i][11] = (stroke[i] - stk_p10) / (100 - stk_p10) * (cap_max - cap_p10) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][10] = (cap_p10 - cap_p9) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][9] = (cap_p9 - cap_p8) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][8] = (cap_p8 - cap_p7) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][7] = (cap_p7 - cap_p6) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][6] = (cap_p6 - cap_p5) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][5] = (cap_p5 - cap_p4) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][4] = (cap_p4 - cap_p3) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][3] = (cap_p3 - cap_p2) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][2] = (cap_p2 - cap_p1) / reqtrimcap[i] * array_results_massflow_1[i];
              trimRangeMassflow[i][1] = cap_p1 / reqtrimcap[i] * array_results_massflow_1[i];
            }
          }
          stroke[i] = roundDyn(stroke[i])
        } else { stroke[i] = 0 }
      } else { stroke[i] = 0 }
    }
    
	
    //alert ("---srvcType-->"+srvcType)
        // if (model === "VS" && applyreqs == "Apply Requirements") {

        //     for (var i = 0; i < number_conditions; i++) {
        //         if (array_condcheck[i] == 1) {
        //             stroke[i] = 100
        //         }
        //     }
        // }

	if (char === "Quick Open") {
		for (var i = 0; i < number_conditions; i++) {
			if (array_condcheck[i] == 1) {stroke[i] = 100}
		}
	}

    // ---RECOMMENDED NUMBER OF STAGES-------
    // ---Liquid based on 100ft/s,  75ft/s for cavitating or flashing liquid
    // ---Gas based on 70psi continuous / 150psi intermittent
    var rec_stages = []
    var P1 = 0; var P2 = 0; var Pv = 0; var rho = 0; var Pc = 0; var ff = 0; var Po = 0;
    var Ko_ = 0; var Ao = 0; var V = 0; var sonic = 0; var effden = 0; var kineng = 0; var KElim = 0;
    var rs_choice = 0; var fs = 0; var cavi = 0; var app_chokeFluid = "Yes";
    var reqTrimCap = 0;
    var Vo = [];

    if (srvcType == "Continuous") { KElim = 4.83 } else { KElim = 10.34 }

    for (var i = 0; i < number_conditions; i++) {
      if (array_condcheck[i] == 1) {

        if (dual == "No" && fluidtype_1 == "Water(Liquid)" && array_results_cav_index_1[i] >= 0.8) { app_chokeFluid = "No" }

        if ((model == "860HPC" || model == "860HPC-HT" || model == "100DPC" || model == "100DPC-MT") && app_chokeFluid == "Yes") {
          rec_stages[i] = Math.ceil((array_press_in[i] - array_press_out[i]) / 100)

        } else if (((dual == "No" && (fluidtype_1 == "Water(Liquid)" || fluidtype_1 == "Liquid(Custom)" || fluidtype_1 == "Liquid(Defined)")) || (dual == "Yes" && fluidgroup == "Liquid/Gas")) && (pceType == "1-stage DHC" || pceType == "Anti-Cav (1-stage)" || pceType == "Anti-Cav (2-stage)" || pceType == "Anti-Cav (3-stage)" || pceType == "Cascade" || pceType == "Contoured" || pceType == "Pintle" || pceType == "Flared-Hole Cage" || pceType == "Micro Plug" || pceType == "Multi-Step" || pceType == "Ported Cage" || pceType == "V-Notch" || pceType == "Window" || pceType == "Anti-Cav (1-stage)-LST" || pceType == "Anti-Cav (2-stage)-LST")) {
          rec_stages[i] = 0
          P1 = array_press_in[i]
          P2 = array_press_out[i]
          if (dual == "Yes" && fluidgroup == "Liquid/Gas") { cavi = array_results_cav_index_2[i] } else { cavi = array_results_cav_index_1[i] }
          if ((P1 - P2 > 150) || (P1 - P2 > 70 && cavi > 0.99)) { rec_stages[i] = 4 }
          else if ((P1 - P2 <= 150 && P1 - P2 > 100 && cavi <= 0.99) || (P1 - P2 <= 100 && P1 - P2 > 70 && cavi > 0.97 && cavi <= 0.99) || (P1 - P2 <= 70 && P1 - P2 > 50 && cavi > 0.97)) { rec_stages[i] = 3 }
          else if ((P1 - P2 <= 100 && P1 - P2 > 70 && cavi <= 0.97) || (P1 - P2 <= 70 && P1 - P2 > 40 && cavi > 0.9 && cavi <= 0.97) || (P1 - P2 <= 40 && P1 - P2 > 10 && cavi > 0.9)) { rec_stages[i] = 2 }
          else if ((P1 - P2 <= 70 && P1 - P2 > 30 && cavi <= 0.9) || (P1 - P2 <= 30 && P1 - P2 > 10 && cavi > 0.8 && cavi <= 0.9) || (P1 - P2 <= 10 && P1 - P2 > 5.5 && cavi > 0.8)) { rec_stages[i] = 1 }
          else if ((P1 - P2 <= 30 && P1 - P2 > 5.5 && cavi <= 0.8) || (P1 - P2 <= 5.5)) { rec_stages[i] = 0 }

        } else {
          rec_stages[i] = 0
          P1 = unitconvert("pressure", array_press_in[i], 51, 53)
          P2 = unitconvert("pressure", array_press_out[i], 51, 53)
          if (dual == "Yes" && fluidgroup == "Liquid/Gas") {
            Pv = unitconvert("pressure", array_results_pressvap_2[i], 51, 53)
            rho = unitconvert("density", array_results_density_in_2[i], 7, 8)
            if (fluidtype_2 == "Liquid(Custom)") { Pc = unitconvert("pressure", Pcrit_user_2, 51, 53) } else { Pc = unitconvert("pressure", Pcrit_def_2, 51, 53) }
            fs = array_results_fluidstate_2[i]
          } else {
            Pv = unitconvert("pressure", array_results_pressvap_1[i], 51, 53)
            rho = unitconvert("density", array_results_density_in_1[i], 7, 8)
            if (fluidtype_1 == "Liquid(Custom)") { Pc = unitconvert("pressure", Pcrit_user_1, 51, 53) } else { Pc = unitconvert("pressure", Pcrit_def_1, 51, 53) }
            fs = array_results_fluidstate_1[i]
          }

          if (dual == "No" && (fluidtype_1 == "Water(Liquid)" || fluidtype_1 == "Liquid(Custom)" || fluidtype_1 == "Liquid(Defined)")) {
            rs_choice = 1
          } else if (dual == "No" && (fluidtype_1 == "Steam(Vapor)" || fluidtype_1 == "Gas(Custom)" || fluidtype_1 == "Gas(Defined)")) {
            rs_choice = 2
          } else if (dual == "Yes" && fluidgroup == "Water/Steam") {
            if (array_multiphase[i] == 0) {
              if (array_quality[i] < 50) { rs_choice = 1 }
              else if (array_quality[i] >= 50) { rs_choice = 2 }
            } else if (array_multiphase[i] == 1) {
              rs_choice = 1
            } else if (array_multiphase[i] == 2) { rs_choice = 2 }
          } else if (dual == "Yes" && fluidgroup == "Liquid/Gas") {
            if (array_multiphase[i] == 0) { rs_choice = 2 }
            else if (array_multiphase[i] == 1) { rs_choice = 1 }
            else if (array_multiphase[i] == 2) { rs_choice = 2 }
          }
          if (rs_choice == 1) {
            if (fs != 4 && fs != 3) {
			  Vo[i] = Math.min(100,Math.max(75,Math.pow((P2-Pv)*9273.6/(1*rho),0.5)))
              if (Ec == 1) {
                rec_stages[i] = Math.ceil(9273.6 * (P1 - P2) / (rho * Math.pow(Vo[i], 2) * 1.32) - 1.5 / 1.32)
              } else {
                rec_stages[i] = Math.ceil(1 / Math.log(Math.pow(Ec, 2)) * Math.log((9273.6 * (P1 - P2) * (Math.pow(Ec, 2) - 1) / (rho * Math.pow(Vo[i], 2) * (1.82 * Math.pow(Ec, 2) - 0.5))) + (0.32 * Math.pow(Ec, 2) + 1) / (1.82 * Math.pow(Ec, 2) - 0.5)))
              }
            } else {
              ff = 0.96 - 0.28 * Math.pow(Pv / Pc, 0.5)
              if (P2 < ff * Pv) { Po = ff * Pv } else { Po = P2 }
              if (Ec == 1) {
                rec_stages[i] = Math.ceil(9273.6 * (P1 - Po) / (rho * Math.pow(100, 2) * 1.32) - 1.5 / 1.32)
              } else {
                rec_stages[i] = Math.ceil(1 / Math.log(Math.pow(Ec, 2)) * Math.log((9273.6 * (P1 - Po) * (Math.pow(Ec, 2) - 1) / (rho * Math.pow(75, 2) * (1.82 * Math.pow(Ec, 2) - 0.5))) + (0.32 * Math.pow(Ec, 2) + 1) / (1.82 * Math.pow(Ec, 2) - 0.5)))
              }
            }
            if (pceGroup == "multiStage_DRAG") { rec_stages[i] = Math.ceil(rec_stages[i] / 2) * 2 }
          } else {
            if (pceGroup == "multiStage_DRAG") {
              stg = -2
              reqTrimCap = 1 / Math.pow((1 / Math.pow(array_results_capacity[i], 2)) - (1 / Math.pow(bodycap, 2)), 0.5)
              do {
                stg = stg + 2
                //array_results_density_out_1[i]=1.576
                if (Ec == 1) { Ko_ = 1.5 + 1.32 * stg } else { Ko_ = 1 + 0.5 * Math.pow(Ec, 2 * stg) + 1.32 * ((Math.pow(Ec, 2 * stg) - 1) / (1 - Math.pow(Ec, -2))) }
                var CvpAo = 37.99 / (Math.pow(0.0254, 2) * Math.pow(Ko_, 0.5)) / (Math.pow((9.80664 * 0.45359237 / 100000), 0.5) / (231 * Math.pow(0.0254, 4) * 60))
                //Ao = 16.98 * array_results_capacity[i] * Math.pow(Ko_, 0.5)
                //					Ao = array_results_capacity[i]/CvpAo
                Ao = reqTrimCap / CvpAo

                V = array_results_massflow_1[i] / (array_results_density_out_1[i] * Ao)
                var v_temp = V
                if (fluidtype_1 == "Steam(Vapor)")
                  sonic = wtrPHW(array_press_out[i], array_results_enthalpy[i], 51, 14, 91)
                else
                  sonic = Math.pow((Math.pow(10, 5) * array_press_out[i] * array_ratio_SH_user_1[i]) / (array_results_density_out_1[i] + 0.000001), 0.5)

                if (V > sonic && sonic != 0) {
                  effden = array_results_density_out_1[i] * V / sonic;
                  V = sonic
                }
                else { effden = array_results_density_out_1[i] }

                kineng = effden * Math.pow(V, 2) / (2 * 100000)
              }
              while (KElim < kineng);
              rec_stages[i] = stg
            }
            else {
              for (var stg = 1; stg < 21; stg++) {
                if (Ec == 1) { Ko_ = 1.5 + 1.32 * stg } else { Ko_ = 0.5 * Math.pow(Ec, 2 * stg) + 1.32 * ((Math.pow(Ec, 2 * stg) - 1) / (1 - Math.pow(Ec, -2))) + 1 }
                Ao = 16.98 * reqtrimcap[i] * Math.pow(Ko_, 0.5) * 1.1561
                V = 1000000 * array_results_massflow_1[i] / (array_results_density_out_1[i] * Ao)
                if (fluidtype_1 == "Steam(Vapor)") {
                  sonic = wtrPHW(array_press_out[i], array_results_enthalpy[i], 51, 14, 91)
                } else if (fluidtype_1 == "Gas(Defined)" || fluidtype_1 == "Gas(Custom)") {
                  sonic = Math.pow((Math.pow(10, 5) * array_press_out[i] * array_ratio_SH_user_1[i]) / (array_results_density_out_1[i] + 0.000001), 0.5)
                }
                if (V > sonic && sonic != 0) { effden = array_results_density_out_1[i] * V / sonic } else { effden = array_results_density_out_1[i] }
                kineng = effden * Math.pow(Math.min(V, sonic), 2) / (2 * 100000)
                if (kineng > KElim) { rec_stages[i] = stg + 1 }
              }
            }
          }
        }
      }
    }

    //---RECOMMENDED NUMBER OF STAGES for conventional trims with compressible fluid---

    for (var i = 0; i < number_conditions; i++) {
      if ((dual == "No" && (fluidtype_1 == "Steam(Vapor)" || fluidtype_1 == "Gas(Defined)" || fluidtype_1 == "Gas(Custom)")) && (pceType == "1-stage DHC" || pceType == "Low Noise (1-stage)" || pceType == "Low Noise (2-stage)" || pceType == "Contoured" || pceType == "Micro Plug" || pceType == "Ported Cage" || pceType == "V-Notch" || pceType == "Window")) {
        rec_stages[i] = "Not Applicable"
      }
    }

    //---VELOCITY, KE, MACH AT ALL POINTS FOR ALL CONDITIONS----

    var sonicin = []	 		// m/s
    var sonicout = []			// m/s
    var pipein_area = (Math.PI / 4) * Math.pow(pipe_in_ID, 2)  		// m2
    var runin_area = (Math.PI / 4) * Math.pow(bodyrunIn, 2)			// m2    
    var seatbore_area = (Math.PI / 4) * Math.pow(plug_dia, 2)		// m2
    var runout_area = (Math.PI / 4) * Math.pow(bodyrunOut, 2)		// m2
    var pipeout_area = (Math.PI / 4) * Math.pow(pipe_out_ID, 2)		// m2
    
    var trimin_area = 0		// m2
    var trimdisch_area = 0	// m2
    var pipein_vel = []		// m/s
    var pipeout_vel = []		// m/s
    var runin_vel = []		// m/s
    var runout_vel = []		// m/s
    var seatbore_vel = []		// m/s
    var trimdisch_vel = []	// m/s
    var pipein_KE = []		// bar
    var pipeout_KE = []		// bar
    var runin_KE = []			// bar
    var runout_KE = []		// bar
    var seatbore_KE = []		// bar
    var trimdisch_KE = []		// bar
    var pipein_M = []			// Mach
    var pipeout_M = []		// Mach
    var runin_M = []			// Mach
    var runout_M = []			// Mach
    var seatbore_M = []		// Mach
    var trimdisch_M = [] 		// Mach
    var Ko = 0
    var CvAi = 0
    var density_temp = 0

    if (model === "100MMT-SV" && applyreqs == "Apply Requirements") {
            try {
                if (dual === "Yes") throw new Error(`Dual phase is not supported.`);

                if (!["Water(Liquid)", "Liquid(Defined)", "Liquid(Custom)"].includes(fluidtype_1)) throw new Error(`MMT supports only liquids, but received '${fluidtype_1}'.`);

                for (let i = 0; i < number_conditions; i++) {
                    if (array_condcheck[i] == 0) continue;

                    const gapFlowData = getGapFlowDataMMT(array_press_in[i], array_press_out[i], array_results_density_in_1[i], array_visc_user_1[i], trimGeometryDataMMT);
                    array_results_gapCvMMT[i] = gapFlowData.gapCv;

                    /** half flow through the channel & the other half in gap clearance between Plug & SCE. */
                    const adjFactor = 0.5;
                    const gapMFR_kgPs = (adjFactor * gapFlowData.gapMFR) / 3600;
                    /** relative stroke as value between 0..1 */

                    const calcCap_Cv = unitconvert("capacity", array_results_capacity[i], Kv, Cv);
                    stroke[i] = interp(curvePointsMMT.cap_Cv, curvePointsMMT.stk_pct, calcCap_Cv, "fix");

                    const pctToRel = 0.01;
                    const strokeRel = stroke[i] * pctToRel;

                    const JSMMTtrimA = MMTAreaExStroke(strokeRel, trimGeometryDataMMT);
                    const JSMMTtrimCv = MMTCvExStroke(strokeRel, trimGeometryDataMMT, bodycap, array_results_gapCvMMT[i]);
                    const MMTCvStage = JSMMTtrimCv.CvStage;

                    const MMTstageA = JSMMTtrimA.stageA.map((x) => x / 1e6);
                    const MMTminA = Math.min.apply(null, MMTstageA);
                    const maxTrimVel = (array_results_massflow_1[i] - gapMFR_kgPs) / array_results_density_in_1[i] / MMTminA;
                    array_results_maxTrimVelMMT[i] = Math.max(maxTrimVel, gapFlowData.gapUmean);

                    const bodypdrop = Math.pow((array_results_massflow_1[i] * 3600) / (bodycap * 0.865), 2) / (1000 * array_results_density_in_1[i]);
                    const MMTpdrop = MMTCvStage.map((x) => Math.pow(((array_results_massflow_1[i] - gapMFR_kgPs) * 3600) / (x * 0.865), 2) / (1000 * array_results_density_in_1[i]));
                    const MMToverallDp = MMTpdrop.reduce((tot, y) => tot + y);
                    const dpAdjFact = (array_press_in[i] - array_press_out[i]) / (bodypdrop + MMToverallDp);

                    /** reduction coefficient for dyn pressure evaluation in cav. margin */
                    const pDynReduc = 0.5;
                    let cavMarginIdxMin = 1e9;
                    let cavMarginAbsMin = 1e9;
                    let MMTpin = array_press_in[i] - (dpAdjFact * bodypdrop) / 2;
                    for (let kk = 0; kk < MMTCvStage.length; kk++) {
                        const MMTstageVel = (array_results_massflow_1[i] - gapMFR_kgPs) / array_results_density_in_1[i] / MMTstageA[kk];
                        const MMTstageKE = (0.5 * array_results_density_in_1[i] * Math.pow(MMTstageVel, 2)) / 1e5;
                        cavMarginAbsMin = Math.min(cavMarginAbsMin, MMTpin - (1 + pDynReduc) * MMTstageKE - array_results_pressvap_1[i]);
                        cavMarginIdxMin = Math.min(cavMarginIdxMin, (MMTpin - (1 + pDynReduc) * MMTstageKE - array_results_pressvap_1[i]) / MMTstageKE);
                        MMTpin -= dpAdjFact * MMTpdrop[kk];
                    }

                    array_results_cavMarginMMT[i] = roundPrecised(cavMarginAbsMin, 5);
                    array_results_cavIndexMMT[i] = roundPrecised(cavMarginIdxMin, 5);
                }
            } catch (error) {
                errorAlert(error);
                for (let i = 0; i < number_conditions; i++) {
                    array_results_maxTrimVelMMT[i] = 0;
                    array_results_cavMarginMMT[i] = 0;
                    array_results_gapCvMMT[i] = 0;
                    array_results_cavIndexMMT[i] = 0;
                }
            }
        } else {
            for (let i = 0; i < number_conditions; i++) {
                array_results_maxTrimVelMMT[i] = 0;
                array_results_cavMarginMMT[i] = 0;
                array_results_gapCvMMT[i] = 0;
                array_results_cavIndexMMT[i] = 0;
            }
        }

        const debugBehavior_MMTStrokeExCv = (() => {
            const { totalCurvePoints } = curvePointsMMT
            const strokeFromCv = /** @type {number[]} */ (new Array(totalCurvePoints)).fill(0)
            for (let i = 1; i < totalCurvePoints; i++) {
                const capIncrement = i / ratedcap
                strokeFromCv[i] = MMTStrokeExCv(capIncrement, trimGeometryDataMMT, bodycap, array_results_gapCvMMT[i])
            }

            return strokeFromCv
        })()

		var ratio_SH_H2O_in = 0;
		var ratio_SH_H2O_out = 0;
		var saturated_temp_out = 0;
		
        for (var i = 0; i < number_conditions; i++) {
            if (array_condcheck[i] == 1) {
                if (Ec == 1) {
                    Ko = 1.5 + 1.32 * stages[i];
                } else {
                    Ko = 0.5 + (1.32 * (1 - Math.pow(Ec, -2 * stages[i]))) / (1 - Math.pow(Ec, -2) + 0.00001) + Math.pow(Ec, -2 * stages[i]);
                }
                CvAi = 37.99 / Math.pow(Ko, 0.5);
                trimin_area = (1.155 * reqtrimcap[i]) / (CvAi + 0.00001);
                trimdisch_area = unitconvert("area", trimin_area * Math.pow(Ec, stages[i]), 3, 0);

                if (model === "100MMT-SV") {
                    const areaAtStrokeData = MMTAreaExStroke(stroke[i] / 100, trimGeometryDataMMT);
                    const mm2 = 2;
                    const m2 = 0;
                    trimdisch_area = unitconvert("area", areaAtStrokeData.dischargeA, mm2, m2);
                }

                if (model === "BEU") {
                    const trimDischAreaAtStroke_cm2 = getValueAtStrokeBEU("trimDischargeArea_cm2", stroke[i], valveDataBEU, charCurveBEU);
                    const cm2 = 4;
                    const m2 = 0;
                    trimdisch_area = unitconvert("area", trimDischAreaAtStroke_cm2, cm2, m2);
                }

                if (model === "VS") {

                    trimdisch_area = seatbore_area;
                }

                if (dual == "No" || (dual == "Yes" && fluidgroup == "Water/Steam")) {
                    if (fluidtype_1 == "Water(Liquid)" || fluidtype_1 == "Steam(Vapor)") {
                        //sonicin[i] = wtrPHW(Math.min(219, array_press_in[i]), array_results_enthalpy[i], 51, 14, 91)
                        //sonicout[i] = wtrPHW(Math.min(219, array_press_out[i]), array_results_enthalpy[i], 51, 14, 91)
						saturated_temp_out = wtrPT(array_press_out[i], 51, 83) + 0.1;
						ratio_SH_H2O_in = wtrPTG(array_press_in[i], array_results_temp_in[i], 51, 83)
						ratio_SH_H2O_out = wtrPTG(array_press_out[i], (array_results_fluidstate_1[i] == 4) ? saturated_temp_out : array_results_temp_out[i], 51, 83)
						sonicin[i] = Math.pow((Math.pow(10, 5) * array_press_in[i] * ratio_SH_H2O_in) / (array_results_density_in_1[i] + 0.000001), 0.5)
						sonicout[i] = Math.pow((Math.pow(10, 5) * array_press_out[i] * ratio_SH_H2O_out) / (array_results_density_out_1[i] + 0.000001), 0.5)

                    } else if (fluidtype_1 == "Liquid(Defined)" || fluidtype_1 == "Liquid(Custom)") {
                        sonicin[i] = sonic_vel_def_1
                        sonicout[i] = sonic_vel_def_1
                    } else if (fluidtype_1 == "Gas(Defined)" || fluidtype_1 == "Gas(Custom)") {
                        sonicin[i] = Math.pow((Math.pow(10, 5) * array_press_in[i] * array_ratio_SH_user_1[i]) / (array_results_density_in_1[i] + 0.000001), 0.5)
                        sonicout[i] = Math.pow((Math.pow(10, 5) * array_press_out[i] * array_ratio_SH_user_1[i]) / (array_results_density_out_1[i] + 0.000001), 0.5)

                    }

                    pipein_vel[i] = array_results_massflow_1[i] / array_results_density_in_1[i] / pipein_area
                    if (pipein_vel[i] > sonicin[i]) { density_temp = array_results_density_in_1[i] * (pipein_vel[i] / (sonicin[i] + 0.00001)); pipein_KE[i] = density_temp * Math.pow(sonicin[i], 2) / (2 * Math.pow(10, 5)) }
                    else { pipein_KE[i] = array_results_density_in_1[i] * Math.pow(pipein_vel[i], 2) / (2 * Math.pow(10, 5)) }
                    pipein_vel[i] = Math.min(sonicin[i], pipein_vel[i])
                    pipein_M[i] = pipein_vel[i] / sonicin[i]

                    pipeout_vel[i] = array_results_massflow_1[i] / array_results_density_out_1[i] / pipeout_area
                    if (pipeout_vel[i] > sonicout[i]) { density_temp = array_results_density_out_1[i] * (pipeout_vel[i] / (sonicout[i] + 0.00001)); pipeout_KE[i] = density_temp * Math.pow(sonicout[i], 2) / (2 * Math.pow(10, 5)) }
                    else { pipeout_KE[i] = array_results_density_out_1[i] * Math.pow(pipeout_vel[i], 2) / (2 * Math.pow(10, 5)) }
                    pipeout_vel[i] = Math.min(sonicout[i], pipeout_vel[i])
                    pipeout_M[i] = pipeout_vel[i] / sonicout[i]

                    runin_vel[i] = array_results_massflow_1[i] / array_results_density_in_1[i] / runin_area
                    
                    if (runin_vel[i] > sonicin[i]) { density_temp = array_results_density_in_1[i] * (runin_vel[i] / (sonicin[i] + 0.00001)); runin_KE[i] = density_temp * Math.pow(sonicin[i], 2) / (2 * Math.pow(10, 5)) }
                    else { runin_KE[i] = array_results_density_in_1[i] * Math.pow(runin_vel[i], 2) / (2 * Math.pow(10, 5)) }
                    runin_vel[i] = Math.min(sonicin[i], runin_vel[i])
                    runin_M[i] = runin_vel[i] / sonicin[i]

                    runout_vel[i] = array_results_massflow_1[i] / array_results_density_out_1[i] / runout_area
                    if (runout_vel[i] > sonicout[i]) { density_temp = array_results_density_out_1[i] * (runout_vel[i] / (sonicout[i] + 0.00001)); runout_KE[i] = density_temp * Math.pow(sonicout[i], 2) / (2 * Math.pow(10, 5)) }
                    else { runout_KE[i] = array_results_density_out_1[i] * Math.pow(runout_vel[i], 2) / (2 * Math.pow(10, 5)) }
                    runout_vel[i] = Math.min(sonicout[i], runout_vel[i])
                    runout_M[i] = runout_vel[i] / sonicout[i]

                    if (model === "VS") {
                        runin_vel[i] = 0;
                        runin_KE[i] = 0;
                        runin_M[i] = 0;

                        runout_vel[i] = 0;
                        runout_KE[i] = 0;
                        runout_M[i] = 0;
                    }

                    if (flowdir == "Flow to Open (UTP)") {
                        seatbore_vel[i] = array_results_massflow_1[i] / array_results_density_in_1[i] / seatbore_area
                        if (seatbore_vel[i] > sonicin[i]) { density_temp = array_results_density_in_1[i] * (seatbore_vel[i] / (sonicin[i] + 0.00001)); seatbore_KE[i] = density_temp * Math.pow(sonicin[i], 2) / (2 * Math.pow(10, 5)) }
                        else { seatbore_KE[i] = array_results_density_in_1[i] * Math.pow(seatbore_vel[i], 2) / (2 * Math.pow(10, 5)) }
                        seatbore_vel[i] = Math.min(sonicin[i], seatbore_vel[i])
                        seatbore_M[i] = seatbore_vel[i] / sonicin[i]
                    } else {
                        seatbore_vel[i] = array_results_massflow_1[i] / array_results_density_out_1[i] / seatbore_area
                        if (seatbore_vel[i] > sonicout[i]) { density_temp = array_results_density_out_1[i] * (seatbore_vel[i] / (sonicout[i] + 0.00001)); seatbore_KE[i] = density_temp * Math.pow(sonicout[i], 2) / (2 * Math.pow(10, 5)) }
                        else { seatbore_KE[i] = array_results_density_out_1[i] * Math.pow(seatbore_vel[i], 2) / (2 * Math.pow(10, 5)) }
                        seatbore_vel[i] = Math.min(sonicout[i], seatbore_vel[i])
                        seatbore_M[i] = seatbore_vel[i] / sonicout[i]
                    }

                    trimdisch_vel[i] = array_results_massflow_1[i] / array_results_density_out_1[i] / trimdisch_area
                    if (trimdisch_vel[i] > sonicout[i]) { density_temp = array_results_density_out_1[i] * (trimdisch_vel[i] / (sonicout[i] + 0.00001)); trimdisch_KE[i] = density_temp * Math.pow(sonicout[i], 2) / (2 * Math.pow(10, 5)) }
                    else { trimdisch_KE[i] = array_results_density_out_1[i] * Math.pow(trimdisch_vel[i], 2) / (2 * Math.pow(10, 5)) }
                    trimdisch_vel[i] = Math.min(sonicout[i], trimdisch_vel[i])
                    trimdisch_M[i] = trimdisch_vel[i] / sonicout[i]

                } else if (dual == "Yes" && fluidgroup == "Liquid/Gas") {
                    sonicin[i] = Math.pow((Math.pow(10, 5) * array_press_in[i] * array_ratio_SH_user_1[i]) / (array_results_density_in_1[i] + 0.000001), 0.5)
                    sonicout[i] = Math.pow((Math.pow(10, 5) * array_press_out[i] * array_ratio_SH_user_1[i]) / (array_results_density_out_1[i] + 0.000001), 0.5)

                    if (array_multiphase[i] == 0) {
                        pipein_vel[i] = (array_results_massflow_1[i] / array_results_density_in_1[i] + array_results_massflow_2[i] / array_results_density_in_2[i]) / pipein_area
                        if (pipein_vel[i] > sonicin[i]) { density_temp = array_results_density_in_1[i] * (pipein_vel[i] / (sonicin[i] + 0.00001)); pipein_KE[i] = density_temp * Math.pow(sonicin[i], 2) / (2 * Math.pow(10, 5)) }
                        else { pipein_KE[i] = array_results_density_in_1[i] * Math.pow(pipein_vel[i], 2) / (2 * Math.pow(10, 5)) }
                        pipein_vel[i] = Math.min(sonicin[i], pipein_vel[i])
                        pipein_M[i] = pipein_vel[i] / sonicin[i]

                        pipeout_vel[i] = (array_results_massflow_1[i] / array_results_density_in_1[i] + array_results_massflow_2[i] / array_results_density_in_2[i]) / pipeout_area
                        if (pipeout_vel[i] > sonicout[i]) { density_temp = array_results_density_out_1[i] * (pipeout_vel[i] / (sonicout[i] + 0.00001)); pipeout_KE[i] = density_temp * Math.pow(sonicout[i], 2) / (2 * Math.pow(10, 5)) }
                        else { pipeout_KE[i] = array_results_density_out_1[i] * Math.pow(pipeout_vel[i], 2) / (2 * Math.pow(10, 5)) }
                        pipeout_vel[i] = Math.min(sonicout[i], pipeout_vel[i])
                        pipeout_M[i] = pipeout_vel[i] / sonicout[i]

                        runin_vel[i] = (array_results_massflow_1[i] / array_results_density_in_1[i] + array_results_massflow_2[i] / array_results_density_in_2[i]) / runin_area
                        if (runin_vel[i] > sonicin[i]) { density_temp = array_results_density_in_1[i] * (runin_vel[i] / (sonicin[i] + 0.00001)); runin_KE[i] = density_temp * Math.pow(sonicin[i], 2) / (2 * Math.pow(10, 5)) }
                        else { runin_KE[i] = array_results_density_in_1[i] * Math.pow(runin_vel[i], 2) / (2 * Math.pow(10, 5)) }
                        runin_vel[i] = Math.min(sonicin[i], runin_vel[i])
                        runin_M[i] = runin_vel[i] / sonicin[i]

                        runout_vel[i] = (array_results_massflow_1[i] / array_results_density_in_1[i] + array_results_massflow_2[i] / array_results_density_in_2[i]) / runout_area
                        if (runout_vel[i] > sonicout[i]) { density_temp = array_results_density_out_1[i] * (runout_vel[i] / (sonicout[i] + 0.00001)); runout_KE[i] = density_temp * Math.pow(sonicout[i], 2) / (2 * Math.pow(10, 5)) }
                        else { runout_KE[i] = array_results_density_out_1[i] * Math.pow(runout_vel[i], 2) / (2 * Math.pow(10, 5)) }
                        runout_vel[i] = Math.min(sonicout[i], runout_vel[i])
                        runout_M[i] = runout_vel[i] / sonicout[i]


                        if (flowdir == "Flow to Open (UTP)") {
                            seatbore_vel[i] = (array_results_massflow_1[i] / array_results_density_in_1[i] + array_results_massflow_2[i] / array_results_density_in_2[i]) / seatbore_area
                            if (seatbore_vel[i] > sonicin[i]) { density_temp = array_results_density_in_1[i] * (seatbore_vel[i] / (sonicin[i] + 0.00001)); seatbore_KE[i] = density_temp * Math.pow(sonicin[i], 2) / (2 * Math.pow(10, 5)) }
                            else { seatbore_KE[i] = array_results_density_in_1[i] * Math.pow(seatbore_vel[i], 2) / (2 * Math.pow(10, 5)) }
                            seatbore_vel[i] = Math.min(sonicin[i], seatbore_vel[i])
                            seatbore_M[i] = seatbore_vel[i] / sonicin[i]
                        } else {
                            seatbore_vel[i] = (array_results_massflow_1[i] / array_results_density_out_1[i] + array_results_massflow_2[i] / array_results_density_out_2[i]) / seatbore_area
                            if (seatbore_vel[i] > sonicout[i]) { density_temp = array_results_density_out_1[i] * (seatbore_vel[i] / (sonicout[i] + 0.00001)); seatbore_KE[i] = density_temp * Math.pow(sonicout[i], 2) / (2 * Math.pow(10, 5)) }
                            else { seatbore_KE[i] = array_results_density_out_1[i] * Math.pow(seatbore_vel[i], 2) / (2 * Math.pow(10, 5)) }
                            seatbore_vel[i] = Math.min(sonicout[i], seatbore_vel[i])
                            seatbore_M[i] = seatbore_vel[i] / sonicout[i]
                        }
                        trimdisch_vel[i] = (array_results_massflow_1[i] / array_results_density_out_1[i] + array_results_massflow_2[i] / array_results_density_out_2[i]) / trimdisch_area
                        if (trimdisch_vel[i] > sonicout[i]) { density_temp = array_results_density_out_1[i] * (trimdisch_vel[i] / (sonicout[i] + 0.00001)); trimdisch_KE[i] = density_temp * Math.pow(sonicout[i], 2) / (2 * Math.pow(10, 5)) }
                        else { trimdisch_KE[i] = array_results_density_out_1[i] * Math.pow(trimdisch_vel[i], 2) / (2 * Math.pow(10, 5)) }
                        trimdisch_vel[i] = Math.min(sonicout[i], trimdisch_vel[i])
                        trimdisch_M[i] = trimdisch_vel[i] / sonicout[i]

                    } else if (array_multiphase[i] == 1) {

                        pipein_vel[i] = array_results_massflow_2[i] / array_results_density_in_2[i] / pipein_area
                        if (pipein_vel[i] > sonicin[i]) { density_temp = array_results_density_in_2[i] * (pipein_vel[i] / (sonicin[i] + 0.00001)); pipein_KE[i] = density_temp * Math.pow(sonicin[i], 2) / (2 * Math.pow(10, 5)) }
                        else { pipein_KE[i] = array_results_density_in_2[i] * Math.pow(pipein_vel[i], 2) / (2 * Math.pow(10, 5)) }
                        pipein_vel[i] = Math.min(sonicin[i], pipein_vel[i])
                        pipein_M[i] = pipein_vel[i] / sonicin[i]

                        pipeout_vel[i] = array_results_massflow_2[i] / array_results_density_out_2[i] / pipeout_area
                        
                        if (pipeout_vel[i] > sonicout[i]) { density_temp = array_results_density_out_2[i] * (pipeout_vel[i] / (sonicout[i] + 0.00001)); pipeout_KE[i] = density_temp * Math.pow(sonicout[i], 2) / (2 * Math.pow(10, 5)) }
                        else { pipeout_KE[i] = array_results_density_out_2[i] * Math.pow(pipeout_vel[i], 2) / (2 * Math.pow(10, 5)) }
                        pipeout_vel[i] = Math.min(sonicout[i], pipeout_vel[i])
                        pipeout_M[i] = pipeout_vel[i] / sonicout[i]

                        runin_vel[i] = array_results_massflow_2[i] / array_results_density_in_2[i] / runin_area
                        if (runin_vel[i] > sonicin[i]) { density_temp = array_results_density_in_2[i] * (runin_vel[i] / (sonicin[i] + 0.00001)); runin_KE[i] = density_temp * Math.pow(sonicin[i], 2) / (2 * Math.pow(10, 5)) }
                        else { runin_KE[i] = array_results_density_in_2[i] * Math.pow(runin_vel[i], 2) / (2 * Math.pow(10, 5)) }
                        runin_vel[i] = Math.min(sonicin[i], runin_vel[i])
                        runin_M[i] = runin_vel[i] / sonicin[i]

                        runout_vel[i] = array_results_massflow_2[i] / array_results_density_out_2[i] / runout_area
                        if (runout_vel[i] > sonicout[i]) { density_temp = array_results_density_out_2[i] * (runout_vel[i] / (sonicout[i] + 0.00001)); runout_KE[i] = density_temp * Math.pow(sonicout[i], 2) / (2 * Math.pow(10, 5)) }
                        else { runout_KE[i] = array_results_density_out_2[i] * Math.pow(runout_vel[i], 2) / (2 * Math.pow(10, 5)) }
                        runout_vel[i] = Math.min(sonicout[i], runout_vel[i])
                        runout_M[i] = runout_vel[i] / sonicout[i]


                        if (flowdir == "Flow to Open (UTP)") {
                            seatbore_vel[i] = array_results_massflow_2[i] / array_results_density_in_2[i] / seatbore_area
                            if (seatbore_vel[i] > sonicin[i]) { density_temp = array_results_density_in_2[i] * (seatbore_vel[i] / (sonicin[i] + 0.00001)); seatbore_KE[i] = density_temp * Math.pow(sonicin[i], 2) / (2 * Math.pow(10, 5)) }
                            else { seatbore_KE[i] = array_results_density_in_2[i] * Math.pow(seatbore_vel[i], 2) / (2 * Math.pow(10, 5)) }
                            seatbore_vel[i] = Math.min(sonicin[i], seatbore_vel[i])
                            seatbore_M[i] = seatbore_vel[i] / sonicin[i]
                        } else {
                            seatbore_vel[i] = array_results_massflow_2[i] / array_results_density_out_2[i] / seatbore_area
                            if (seatbore_vel[i] > sonicout[i]) { density_temp = array_results_density_out_2[i] * (seatbore_vel[i] / (sonicout[i] + 0.00001)); seatbore_KE[i] = density_temp * Math.pow(sonicout[i], 2) / (2 * Math.pow(10, 5)) }
                            else { seatbore_KE[i] = array_results_density_out_2[i] * Math.pow(seatbore_vel[i], 2) / (2 * Math.pow(10, 5)) }
                            seatbore_vel[i] = Math.min(sonicout[i], seatbore_vel[i])
                            seatbore_M[i] = seatbore_vel[i] / sonicout[i]
                        }

                        trimdisch_vel[i] = array_results_massflow_2[i] / array_results_density_out_2[i] / trimdisch_area
                        if (trimdisch_vel[i] > sonicout[i]) { density_temp = array_results_density_out_2[i] * (trimdisch_vel[i] / (sonicout[i] + 0.00001)); trimdisch_KE[i] = density_temp * Math.pow(sonicout[i], 2) / (2 * Math.pow(10, 5)) }
                        else { trimdisch_KE[i] = array_results_density_out_2[i] * Math.pow(trimdisch_vel[i], 2) / (2 * Math.pow(10, 5)) }
                        trimdisch_vel[i] = Math.min(sonicout[i], trimdisch_vel[i])
                        trimdisch_M[i] = trimdisch_vel[i] / sonicout[i]

                    } else if (array_multiphase[i] == 2) {

                        pipein_vel[i] = array_results_massflow_1[i] / array_results_density_in_1[i] / pipein_area
                        if (pipein_vel[i] > sonicin[i]) { density_temp = array_results_density_in_1[i] * (pipein_vel[i] / (sonicin[i] + 0.00001)); pipein_KE[i] = density_temp * Math.pow(sonicin[i], 2) / (2 * Math.pow(10, 5)) }
                        else { pipein_KE[i] = array_results_density_in_1[i] * Math.pow(pipein_vel[i], 2) / (2 * Math.pow(10, 5)) }
                        pipein_vel[i] = Math.min(sonicin[i], pipein_vel[i])
                        pipein_M[i] = pipein_vel[i] / sonicin[i]

                        pipeout_vel[i] = array_results_massflow_1[i] / array_results_density_out_1[i] / pipeout_area
                        if (pipeout_vel[i] > sonicout[i]) { density_temp = array_results_density_out_1[i] * (pipeout_vel[i] / (sonicout[i] + 0.00001)); pipeout_KE[i] = density_temp * Math.pow(sonicout[i], 2) / (2 * Math.pow(10, 5)) }
                        else { pipeout_KE[i] = array_results_density_out_1[i] * Math.pow(pipeout_vel[i], 2) / (2 * Math.pow(10, 5)) }
                        pipeout_vel[i] = Math.min(sonicout[i], pipeout_vel[i])
                        pipeout_M[i] = pipeout_vel[i] / sonicout[i]

                        runin_vel[i] = array_results_massflow_1[i] / array_results_density_in_1[i] / runin_area
                        if (runin_vel[i] > sonicin[i]) { density_temp = array_results_density_in_1[i] * (runin_vel[i] / (sonicin[i] + 0.00001)); runin_KE[i] = density_temp * Math.pow(sonicin[i], 2) / (2 * Math.pow(10, 5)) }
                        else { runin_KE[i] = array_results_density_in_1[i] * Math.pow(runin_vel[i], 2) / (2 * Math.pow(10, 5)) }
                        runin_vel[i] = Math.min(sonicin[i], runin_vel[i])
                        runin_M[i] = runin_vel[i] / sonicin[i]

                        runout_vel[i] = array_results_massflow_1[i] / array_results_density_out_1[i] / runout_area
                        if (runout_vel[i] > sonicout[i]) { density_temp = array_results_density_out_1[i] * (runout_vel[i] / (sonicout[i] + 0.00001)); runout_KE[i] = density_temp * Math.pow(sonicout[i], 2) / (2 * Math.pow(10, 5)) }
                        else { runout_KE[i] = array_results_density_out_1[i] * Math.pow(runout_vel[i], 2) / (2 * Math.pow(10, 5)) }
                        runout_vel[i] = Math.min(sonicout[i], runout_vel[i])
                        runout_M[i] = runout_vel[i] / sonicout[i]


                        if (flowdir == "Flow to Open (UTP)") {
                            seatbore_vel[i] = array_results_massflow_1[i] / array_results_density_in_1[i] / seatbore_area
                            if (seatbore_vel[i] > sonicin[i]) { density_temp = array_results_density_in_1[i] * (seatbore_vel[i] / (sonicin[i] + 0.00001)); seatbore_KE[i] = density_temp * Math.pow(sonicin[i], 2) / (2 * Math.pow(10, 5)) }
                            else { seatbore_KE[i] = array_results_density_in_1[i] * Math.pow(seatbore_vel[i], 2) / (2 * Math.pow(10, 5)) }
                            seatbore_vel[i] = Math.min(sonicin[i], seatbore_vel[i])
                            seatbore_M[i] = seatbore_vel[i] / sonicin[i]
                        } else {
                            seatbore_vel[i] = array_results_massflow_1[i] / array_results_density_out_1[i] / seatbore_area
                            if (seatbore_vel[i] > sonicout[i]) { density_temp = array_results_density_out_1[i] * (seatbore_vel[i] / (sonicout[i] + 0.00001)); seatbore_KE[i] = density_temp * Math.pow(sonicout[i], 2) / (2 * Math.pow(10, 5)) }
                            else { seatbore_KE[i] = array_results_density_out_1[i] * Math.pow(seatbore_vel[i], 2) / (2 * Math.pow(10, 5)) }
                            seatbore_vel[i] = Math.min(sonicout[i], seatbore_vel[i])
                            seatbore_M[i] = seatbore_vel[i] / sonicout[i]
                        }

                        trimdisch_vel[i] = array_results_massflow_1[i] / array_results_density_out_1[i] / trimdisch_area
                        if (trimdisch_vel[i] > sonicout[i]) { density_temp = array_results_density_out_1[i] * (trimdisch_vel[i] / (sonicout[i] + 0.00001)); trimdisch_KE[i] = density_temp * Math.pow(sonicout[i], 2) / (2 * Math.pow(10, 5)) }
                        else { trimdisch_KE[i] = array_results_density_out_1[i] * Math.pow(trimdisch_vel[i], 2) / (2 * Math.pow(10, 5)) }
                        trimdisch_vel[i] = Math.min(sonicout[i], trimdisch_vel[i])
                        trimdisch_M[i] = trimdisch_vel[i] / sonicout[i]
                    }
                }
				
				if((dual == "No" && array_results_fluidstate_1[i] == 4 && (fluidtype_1 == "Liquid(Defined)" || fluidtype_1 == "Liquid(Custom)")) || (dual == "Yes" && array_results_fluidstate_2[i] == 4 && array_multiphase[i] == 1)) {
					pipeout_vel[i] = 0;
					pipeout_KE[i] = 0;
					trimdisch_vel[i] = 0;
					trimdisch_KE[i] = 0;
					runout_vel[i] = 0;
					runout_KE[i] = 0;
					if(flowdir == "Flow to Close (OTP)"){
						seatbore_vel[i] = 0;
						seatbore_KE[i] = 0;
					}
				}
            }
        }

    //---NOISE AT EACH CONDITION---------


    var liq_or_gas = ""
    var octave_fr = [31.5, 63.0, 125.0, 250.0, 500.0, 1000.0, 2000.0, 4000.0, 8000.0]
    var octave_Acurve = [-39.4, -26.2, -16.1, -8.6, -3.2, 0.0, 1.2, 1.0, -1.1]
    var octave3rd_fr = [12.5, 16.0, 20.0, 25.0, 31.5, 40.0, 50.0, 63.0, 80.0, 100.0, 125.0, 160.0, 200.0, 250.0, 315.0, 400.0, 500.0, 630.0, 800.0,
      1000.0, 1250.0, 1600.0, 2000.0, 2500.0, 3150.0, 4000.0, 5000.0, 6300.0, 8000.0, 10000.0, 12500.0, 16000.0, 20000.0]
    var octave3rd_Acurve = [-63.4, -56.7, -50.5, -44.7, -39.4, -34.6, -30.2, -26.2, -22.5, -19.1, -16.1, -13.4, -10.9, -8.6, -6.6, -4.8, -3.2, -1.9, -0.8, 0, 0.6, 1,
      1.2, 1.3, 1.2, 1, 0.5, -0.1, -1.1, -2.5, -4.3, -6.6, -9.3]
    var octave3rd_Ccurve = [-11.2, -8.5, -6.2, -4.4, -3, -2, -1.3, -0.8, -0.5, -0.3, -0.2, -0.1, 0, 0, 0, 0, 0, 0, 0, 0, 0, -0.1, -0.2, -0.3, -0.5, -0.8,
    -1.3, -2, -3, -4.4, -6.2, -8.5, -11.2]
    var Lpi = []; var Lpi_32 = []; var Lpi_63 = []; var Lpi_125 = []; var Lpi_250 = []; var Lpi_500 = [];
    var Lpi_1000 = []; var Lpi_2000 = []; var Lpi_4000 = []; var Lpi_8000 = [];
    var Lpe_1m = []; var Lpe_d = []; var Lpe_32 = []; var Lpe_63 = []; var Lpe_125 = []; var Lpe_250 = [];
    var Lpe_500 = []; var Lpe_1000 = []; var Lpe_2000 = []; var Lpe_4000 = []; var Lpe_8000 = [];
    var LpifRange = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
    for (var i = 0; i < number_conditions; i++) {
      if (array_condcheck[i] == 1) {

        if (dual == "No" && (fluidtype_1 == "Water(Liquid)" || fluidtype_1 == "Liquid(Defined)" || fluidtype_1 == "Liquid(Custom)")) { liq_or_gas = "Liq" }
        else if (dual == "No" && (fluidtype_1 == "Steam(Vapor)" || fluidtype_1 == "Gas(Defined)" || fluidtype_1 == "Gas(Custom)")) { liq_or_gas = "Gas" }
        else if (dual == "Yes" && fluidgroup == "Water/Steam" && array_multiphase[i] == 0) { liq_or_gas = "Gas" }
        else if (dual == "Yes" && fluidgroup == "Water/Steam" && array_multiphase[i] == 1) { liq_or_gas = "Liq" }
        else if (dual == "Yes" && fluidgroup == "Water/Steam" && array_multiphase[i] == 2) { liq_or_gas = "Gas" }
        else if (dual == "Yes" && fluidgroup == "Liquid/Gas" && array_multiphase[i] == 0) { liq_or_gas = "Gas" }
        else if (dual == "Yes" && fluidgroup == "Liquid/Gas" && array_multiphase[i] == 1) { liq_or_gas = "Liq" }
        else if (dual == "Yes" && fluidgroup == "Liquid/Gas" && array_multiphase[i] == 2) { liq_or_gas = "Gas" }


        //-----Determine Capacity and Pressure at Each Stage for Multi-stage Control Elements-------

        var stageAreaPre = []				// Initial estimate of stage area to start calculation loop 
        var stageKvPre = []				// Initial estimate of stage capacity to start calculation loop
        var stageKv = []					// Determined capacity per stage
        var stagePress = []				// determined pressure at each stage; stageKv[0] = P1, stageKv[N-1] = P2  where N = number of stages
        var KvTurn = 0
        var tempKv = 0

        if (pceGroup == "multiStage_DRAG") {
          if (stages[i] >= 2) {

            //---inlet and first stage
            stageAreaPre[0] = 1
            KvTurn = 1.32
            stageKvPre[0] = 38 * stageAreaPre[0] / Math.pow(0.5 + KvTurn, 0.5)
            tempKv = Math.pow(stageKvPre[0], -2) + tempKv

            //---intermediate stages
            if (stages[i] > 2) {
              for (var j = 1; j < stages[i] - 1; j++) {
                stageAreaPre[j] = stageAreaPre[j - 1] * Ec
                stageKvPre[j] = 38 * stageAreaPre[j] / Math.pow(KvTurn, 0.5)
                tempKv = Math.pow(stageKvPre[j], -2) + tempKv
              }
            }

            //---last stage and outlet
            stageAreaPre[stages[i] - 1] = stageAreaPre[stages[i] - 2] * Ec
            stageKvPre[stages[i] - 1] = 38 * stageAreaPre[stages[i] - 1] / Math.pow(1 / Math.pow(Ec, 2) + KvTurn, 0.5)
            tempKv = Math.pow(stageKvPre[stages[i] - 1], -2) + tempKv

            tempKv = Math.pow(tempKv, -0.5)
            for (var j = 0; j < stages[i]; j++) { stageKv[j] = stageKvPre[j] * reqtrimcap[i] / tempKv }
            stagePress[0] = array_press_in[i]
            for (var j = 1; j < stages[i]; j++) { stagePress[j] = stagePress[j - 1] - (array_press_in[i] - array_press_out[i]) / Math.pow(stageKv[j - 1] / reqtrimcap[i], 2) }
          }

        } else if (pceGroup == "multiStage_cage" || pceGroup == "cascade") {
          if (stages[i] >= 2) {

            //---inlet and first stage
            stageAreaPre[0] = 1
            KvTurn = 1.5
            stageKvPre[0] = 38 * stageAreaPre[0] / Math.pow(KvTurn, 0.5)
            tempKv = Math.pow(stageKvPre[0], -2) + tempKv

            //---intermediate stages
            if (stages[i] > 2) {
              for (var j = 1; j < stages[i] - 1; j++) {
                stageAreaPre[j] = stageAreaPre[j - 1] * Ec
                stageKvPre[j] = 38 * stageAreaPre[j] / Math.pow(KvTurn, 0.5)
                tempKv = Math.pow(stageKvPre[j], -2) + tempKv
              }
            }

            //---last stage and outlet
            stageAreaPre[stages[i] - 1] = stageAreaPre[stages[i] - 2] * Ec
            stageKvPre[stages[i] - 1] = 38 * stageAreaPre[stages[i] - 1] / Math.pow(KvTurn, 0.5)
            tempKv = Math.pow(stageKvPre[stages[i] - 1], -2) + tempKv

            tempKv = Math.pow(tempKv, -0.5)
            for (var j = 0; j < stages[i]; j++) { stageKv[j] = stageKvPre[j] * reqtrimcap[i] / tempKv }
            stagePress[0] = array_press_in[i]
            for (var j = 1; j < stages[i]; j++) { stagePress[j] = stagePress[j - 1] - (array_press_in[i] - array_press_out[i]) / Math.pow(stageKv[j - 1] / reqtrimcap[i], 2) }
          }

        }

        var csair = 343.0										// speed of sound in air @ standard conditions, m/s
        var rhoair = 1.293										// density of air @ standard conditions, kg/m3
        var rhop = 7800.0										// pipe material density, kg/m3
        var cspipe = 5000.0										// speed of sound in pipe material, m/s
        var pipeID = pipe_out_ID
        var pipeOD = pipe_out_OD
        var pipethk = (pipeOD - pipeID) / 2
        var dist = Math.max(1, noisemeasdist)
        var noisetol = 0
        if (noisetolband == "+3/-3 dB") { noisetol = 3 } else if (noisetolband == "+5/-5 dB") { noisetol = 5 } else { noisetol = 0 }



        //------HYDRODYNAMIC NOISE CALCULATIONS-----

        if (liq_or_gas == "Liq") {
          var vapPress = 0
          var rhoL = 0
          var mdot = 0
          var soundSpeedL = 0
          if (dual == "Yes" && fluidgroup == "Liquid/Gas") { vapPress = array_results_pressvap_2[i] } else { vapPress = array_results_pressvap_1[i] }
          if (dual == "Yes" && fluidgroup == "Liquid/Gas") { rhoL = array_results_density_in_2[i] } else { rhoL = array_results_density_in_1[i] }
          if (dual == "Yes" && fluidgroup == "Liquid/Gas") { mdot = array_results_massflow_2[i] } else { mdot = array_results_massflow_1[i] }
          if (dual == "Yes" && fluidgroup == "Liquid/Gas") { soundSpeedL = sonic_vel_def_2 } else { soundSpeedL = sonic_vel_def_1 }
          var pin = array_press_in[i] * 100000
          var pout = array_press_out[i] * 100000
          vapPress = vapPress * 100000
          var xF = (pin - pout) / (pin - vapPress)
          var N0 = 0																										// number of holes in trim
          var xFZ = 0
          var xFZp1 = 0
          var Dj = 0																										// Jet diameter
          var deltapc = Math.min(pin - pout, Fl * Fl * (pin - vapPress))														// critical pressure drop
          var Uvc = 0																										// fluid velocity 
          var Wm = 0																										// fluid mechanical power
          var etaTurb = 0																									// acoustic efficiency - turbulence
          var etaCav = 0																									// acoustic efficiency - cavitation
          var Aeta = -4.6																									// acoustic efficiecny exponent
          var Lpi = 0																										// sound pressure level (assumed -4.6)
          var Lpif = []
          var FTurb = []
          var FCav = []
          var Lwi = []
          var Wa = []
          var fpTurb = 0
          var fpCav = 0
          var Stp = 0
          var k = 0
          var TTL = []
          var TTL_1m = []
          var TTL_d = []
          var Lpef_1m = []
          var Lpef_d = []
          var TLfr = 0.0
          var fr = 0.0
          var flashwarn = []
          flashwarn[i] = 0
          var Kcm = cav	//manfacturer's allowable cavitation index-

          if (pceGroup == "singleStage_multihole" || pceGroup == "singleStage_default" || (pceGroup == "multiStage_DRAG" && stages[i] == 0)) {
            if (pceGroup == "singleStage_multihole" || (pceGroup == "multiStage_DRAG" && stages[i] == 0)) {
              N0 = ((reqtrimcap[i] * 1.155) / 31) / (Math.PI / 4 * Math.pow(holedia[i] * 1000 / 25.4, 2))
              xFZ = 1 / Math.sqrt(4.5 + 1650 * N0 * Math.pow(holedia[i], 2) / Fl)
              xFZp1 = xFZ * Math.pow(6.0e5 / pin, 0.125);
              Dj = 4.9e-3 * 0.27 * Math.sqrt(reqtrimcap[i] * Fl);  //old equation: holedia[i] * 0.9836 * Math.sqrt(Fl)
              // Kcm=0.95		//Fixed value for anti cav-1st stage etc
              // if (holedia[i] === undefined || Dj == 0) { Dj = 4.9e-3 * Fd * Math.sqrt(reqtrimcap[i] * Fl) }

            } else if (pceGroup = "singleStage_default") {
              xFZ = 0.9 / Math.sqrt(1 + 3 * Fd * Math.sqrt(reqtrimcap[i] / Fl))
              xFZp1 = xFZ * Math.pow(6.0e5 / pin, 0.125)
              Dj = 4.9e-3 * Fd * Math.sqrt(reqtrimcap[i] * Fl);
              //if(pceType == "Micro Plug" || pceType == "Ported Cage"  || pceType == "V-Notch" || pceType == "Window" || pceType == "Contoured" || pceType == "Contoured (40)") 
              //{ Kcm=0.65 }
              //else if (pceType == "Multi-Stage" || pceType == "Multi-Step" || pceType == "370F-SCAS" )
              //{ Kcm=0.95 }
            }

            Uvc = 1 / Fl * Math.sqrt(2 * deltapc / rhoL)
            Wm = mdot * Math.pow(Uvc * Fl, 2) / 2
            Stp = (0.036 * Math.pow(Fl, 2) * reqtrimcap[i] * Math.pow(Fd, 0.75)) / (1 * Math.pow(xFZp1, 1.5) * bodyrunOut * plug_dia * Math.pow(pin - vapPress, 0.57))
            fpTurb = Stp * Uvc / Dj

            //if(xF <= xFZp1){							// turbulence only
            if (xF <= Kcm) {							// turbulence only

              etaTurb = Math.pow(10, Aeta) * Uvc / soundSpeedL
              Wa = etaTurb * Wm
              Lpi = 10 * Math.log10(3.2e9 * Wa * rhoL * soundSpeedL / Math.pow(pipe_out_ID, 2))

              for (j = 0; j < octave_fr.length; j++) {
                FTurb[j] = -8 - 10 * Math.log10(0.25 * Math.pow(octave_fr[j] / fpTurb, 3) + Math.pow(octave_fr[j] / fpTurb, -1))
                Lpif[j] = Lpi + FTurb[j]
              }

            }
            //else if(xF >= xFZp1 && xF <= 1){			// turbulence and cavitation
            else if (xF >= Kcm) {			// turbulence and cavitation

              etaTurb = Math.pow(10, Aeta) * Uvc / soundSpeedL
              etaCav = 0.32 * etaTurb * Math.sqrt((pin - pout) / deltapc / xFZp1) * Math.exp(5 * xFZp1) * Math.pow((1 - xFZp1) / (1 - xF), 0.5) * Math.pow(xF / xFZp1, 5) * Math.pow(xF - xFZp1, 1.5)
              Wa = (etaTurb + etaCav) * Wm
              Lpi = 10 * Math.log10(3.2e9 * Wa * rhoL * soundSpeedL / Math.pow(pipe_out_ID, 2))
              fpCav = 6 * fpTurb * Math.pow((1 - xF) / (1 - xFZp1), 2) * Math.pow(xFZp1 / xF, 2.5)

              for (j = 0; j < octave_fr.length; j++) {
                FTurb[j] = -8 - 10 * Math.log10(0.25 * Math.pow(octave_fr[j] / fpTurb, 3) + Math.pow(octave_fr[j] / fpTurb, -1));
                FCav[j] = -9 - 10 * Math.log10(0.25 * Math.pow(octave_fr[j] / fpCav, 1.5) + Math.pow(octave_fr[j] / fpCav, -1.5));
                Lpif[j] = Lpi + 10 * Math.log10(etaTurb / (etaTurb + etaCav) * Math.pow(10, 0.1 * FTurb[j]) + etaCav / (etaTurb + etaCav) * Math.pow(10, 0.1 * FCav[j]))
              }

            } else {									// flashing
              flashwarn[i] = "FLASHING"
            }

          } else if (pceGroup == "multiStage_DRAG" || pceGroup == "multiStage_cage" || pceGroup == "cascade") {

            k = Math.max(stages[i] - 1, 0)
            var stgPress = 100000 * stagePress[k]
            xF = (stgPress - pout) / (stgPress - vapPress)
            N0 = ((stageKv[k] * 1.155) / 31) / (Math.PI / 4 * Math.pow(holedia[i] * 1000 / 25.4, 2))
            xFZ = 1 / Math.sqrt(4.5 + 1650 * N0 * Math.pow(holedia[i], 2) / Fl)
            //xFz = 1 / Math.sqrt(4.5 + 1650 * winArea_m2 * 4 / Math.PI / Fl) // for MMT, but only the last two stages are relevant --> the approach needs further adjustment
            xFZp1 = xFZ * Math.pow(6.0e5 / stgPress, 0.125);
            deltapc = Math.min(stgPress - pout, xFZp1 * (stgPress - vapPress))
            Uvc = 1 / Fl * Math.sqrt(2 * deltapc / rhoL)
            Wm = mdot * Math.pow(Uvc * Fl, 2) / 2
            if (holedia[i] === undefined || Dj == 0) {
              Dj = 4.9e-3 * Fd * Math.sqrt(stageKv[k] * Fl);
            } else {
              Dj = holedia[i] * 0.9836 * Math.sqrt(Fl);
            }
            Stp = (0.036 * Math.pow(Fl, 2) * reqtrimcap[i] * Math.pow(Fd, 0.75)) / (1.0 * Math.pow(xFZp1, 1.5) * bodyrunOut * plug_dia) * Math.pow(1 / (stgPress - vapPress), 0.57);
            fpTurb = Stp * Uvc / Dj
            Kcm = 1
            //if(xF < xFZp1){ 								// turbulence only
            if (xF <= Kcm) { 									// turbulence only

              etaTurb = Math.pow(10, Aeta) * Uvc / soundSpeedL
              Wa = etaTurb * Wm
              Lpi = 10 * Math.log10(3.2e9 * Wa * rhoL * soundSpeedL / Math.pow(pipe_out_ID, 2))
              for (j = 0; j < octave_fr.length; j++) {
                FTurb[j] = - 8 - 10 * Math.log10(0.25 * Math.pow(octave_fr[j] / fpTurb, 3) + Math.pow(octave_fr[j] / fpTurb, -1));
                Lpif[j] = Lpi + FTurb[j];
              }

            }
            //else if(xF >= xFZp1 && xF <= 1){ 				// turbulence and cavitation
            else if (xF >= Kcm) { 				// turbulence and cavitation

              etaTurb = Math.pow(10, Aeta) * Uvc / soundSpeedL
              etaCav = 0.32 * etaTurb * Math.sqrt((stgPress - pout) / deltapc / xFZp1) * Math.exp(5 * xFZp1) * Math.pow((1 - xFZp1) / (1 - xF), 0.5) * Math.pow(xF / xFZp1, 5) * Math.pow(xF - xFZp1, 1.5)
              Wa = (etaTurb + etaCav) * Wm;
              Lpi = 10 * Math.log10(3.2e9 * Wa * rhoL * soundSpeedL / Math.pow(pipe_out_ID, 2));
              fpCav = 6 * fpTurb * Math.pow((1 - xF) / (1 - xFZp1), 2) * Math.pow(xFZp1 / xF, 2.5);
              for (j = 0; j < octave_fr.length; j++) {
                FTurb[j] = -8 - 10 * Math.log10(0.25 * Math.pow(octave_fr[j] / fpTurb, 3) + Math.pow(octave_fr[j] / fpTurb, -1));
                FCav[j] = -9 - 10 * Math.log10(0.25 * Math.pow(octave_fr[j] / fpCav, 1.5) + Math.pow(octave_fr[j] / fpCav, -1.5));
                Lpif[j] = Lpi + 10 * Math.log10(etaTurb / (etaTurb + etaCav) * Math.pow(10, 0.1 * FTurb[j]) + etaCav / (etaTurb + etaCav) * Math.pow(10, 0.1 * FCav[j]))
              }

            } else { 											// flashing
              flashwarn[i] = "FLASHING"
            }

            //			} else if(pceGroup == "cascade"){
          }

          fr = cspipe / Math.PI / pipeID
          TLfr = -10 - 10 * Math.log10(cspipe * rhop * pipethk / (csair * rhoair * pipeID))

          for (j = 0; j < octave_fr.length; j++) {
            TTL[j] = TLfr - 20.0 * Math.log10((fr / octave_fr[j]) + Math.pow(octave_fr[j] / fr, 1.5)); 						// pipe transmission loss
            TTL_1m[j] = TTL[j] + octave_Acurve[j] - 10 * Math.log10((pipeID + 2 * pipethk + 2) / (pipeID + 2 * pipethk));			// adding 1 meter and A-weighting	
            TTL_d[j] = TTL[j] + octave_Acurve[j] - 10 * Math.log10((pipeID + 2 * pipethk + 2 * dist) / (pipeID + 2 * pipethk));		// adding distance and A-weighting	
            Lpef_1m[j] = Lpif[j] + TTL_1m[j]
            Lpef_d[j] = Lpif[j] + TTL_d[j]
          }

        }

        //------AERODYNAMIC NOISE CALCULATIONS------

        else if (liq_or_gas == "Gas") {

          var MWgas = 0
          if (fluidtype_1 == "Gas(Defined)" || fluidtype_1 == "Steam(Vapor)") { MWgas = MW_def_1 }
          else if (fluidtype_1 == "Gas(Custom)") {
            if (option_den_gas_1 == "Molecular Weight") { MWgas = array_MW_user_1[i] }
            else if (option_den_gas_1 == "Density") { MWgas = array_results_density_in_1[i] * (0.083143 * array_results_compress[i] * (array_temp[i] + 273.15)) / array_press_in[i] }
            else if (option_den_gas_1 == "Specific Gravity") { MWgas = array_SG_in_user_1[i] * 1.225 * (0.083143 * array_results_compress[i] * (array_temp[i] + 273.15)) / array_press_in[i] }
          }
          var kgas = 1.4
          if (fluidtype_1 == "Gas(Custom)") { kgas = array_ratio_SH_user_1[i] } else { kgas = ratio_SH_def_1 }
          var Rgas = 8314 / MWgas; 													// gas elastic constant;
          var Zgas = array_results_compress[i]
          var JTgas = 1.0
          var Wo = 0.000000000001; 													// W ref acoustic power;
          var pref = 0.00002; 														// Pa, ref acoustic pressure;
          var pin = 0
          var pout = 100000 * array_press_out[i]
          var Tin = array_temp[i] + 273
          var x = 0;
          var xc = 0;
          var xvcc = 0;
          var xB = 0;
          var xCE = 0;
          var alpha = 0;
          var pvc = 0;
          var pvcc = 0;
          var p2c = 0;
          var p2CE = 0;
          var p2B = 0;
          var xcr = 0;
          var cvc = 0;
          var cvcc = 0;
          var Tvc = 0;
          var Tvcc = 0;
          var Dj = 0;
          var m = 0;
          var Aeta = 0;
          var Stp = 0;
          var eta = 0;
          var Wm = 0;
          var Wa = 0;
          var rho1 = 0;
          var rhoout = array_results_density_out_1[i]
          var T2 = 0;
          var M2 = 0;
          var Lg = 0;
          var Lwi = 0;
          var pi = Math.PI;
          var Doverall = 0;
          var Lpif = [];
          var Lpef = [];
          var Lpi = 0;
          var REGIME = 0;
          var Fp = 0;
          var cost_tmp = 3200000000.00001;
          var mdot = 0;
          var LpiRange = [];
          var FpRange = [];


          if (pceType == "Disk Stack") { Aeta = -4.8; Stp = 0.20 }
          if (pceType == "Disk Stack (AN)") { Aeta = -4.8; Stp = 0.20 }
          if (pceType == "3D-Stack") { Aeta = -4.8; Stp = 0.20 }
          if (pceType == "Disk Stack (Hybrid)") { Aeta = -4.8; Stp = 0.20 }
          if (pceType == "Anti-Cav (2-stage)" || pceType == "Anti-Cav (2-stage)-LST") { Aeta = -4.8; Stp = 0.20 }
          if (pceType == "Anti-Cav (3-stage)") { Aeta = -4.8; Stp = 0.20 }
          if (pceType == "LLN-II (2-stage)") { Aeta = -4.8; Stp = 0.20 }
          if (pceType == "LN-II (2-stage)") { Aeta = -4.8; Stp = 0.20 }
          if (pceType == "Low Noise (2-stage)") { Aeta = -4.8; Stp = 0.20 }

          if (pceType == "1-stage DHC" || pceType == "USH" || pceType == "BSH" || pceType == "BDH" || pceType == "TADH") { if (flowdir == "Flow to Close (OTP)") { Aeta = -4.2 } else { Aeta = -4.8 }; Stp = 0.20 }
          if (pceType == "Anti-Cav (1-stage)" || pceType == "Anti-Cav (1-stage)-LST") { if (flowdir == "Flow to Close (OTP)") { Aeta = -4.2 } else { Aeta = -4.8 }; Stp = 0.20 }
          if (pceType == "Flared-Hole Cage" || pceType == "CB9") { if (flowdir == "Flow to Close (OTP)") { Aeta = -4.2 } else { Aeta = -4.8 }; Stp = 0.20 }
          if (pceType == "HCv (1-stage)") { if (flowdir == "Flow to Close (OTP)") { Aeta = -4.2 } else { Aeta = -4.8 }; Stp = 0.20 }
          if (pceType == "LN-I (1-stage)") { if (flowdir == "Flow to Close (OTP)") { Aeta = -4.2 } else { Aeta = -4.8 }; Stp = 0.20 }
          if (pceType == "Low Noise (1-stage)") { if (flowdir == "Flow to Close (OTP)") { Aeta = -4.2 } else { Aeta = -4.8 }; Stp = 0.20 }

          if (pceType == "MMT (6-stage)" || pceType == "MMT (10-stage)" || pceType == "MMT (13-stage)") { Aeta = -4.8; Stp = 0.20 }

          if (pceType == "Micro Plug") { Aeta = -4.2; Stp = 0.20 }
          if (pceType == "Multi-Stage") { Aeta = -4.2; Stp = 0.20 }
          if (pceType == "Multi-Step") { Aeta = -4.2; Stp = 0.20 }
          if (pceType == "Pintle") { Aeta = -4.2; Stp = 0.20 }
          if (pceType == "Ported Cage") { Aeta = -3.05; Stp = 0.20 } //was -3.8, revised to -3.1
          if (pceType == "370F-SCAS") { Aeta = -4.2; Stp = 0.20 }
          if (pceType == "V-Notch" || pceType == "GT") { Aeta = -4.2; Stp = 0.19 }
          if (pceType == "Window" || pceType == "USV" || pceType == "BSV" || pceType == "BDV" || pceType == "TADV") { Aeta = -3.05; Stp = 0.20 } // was -3.8, revised to -3.1
          if (pceType == "Contoured" || pceType == "USP" || pceType == "SEP") { Aeta = -4.2; Stp = 0.20 }
          if (pceType == "Contoured (40)") { Aeta = -4.2; Stp = 0.20 }
          if (pceType == "Cascade" || pceType == "CAS" || pceType == "MCAS") { Aeta = -4.0; Stp = 0.19 }

          //--- internal loop to determine noise from each trim range--------------

          for (var k = 1; k < 10; k++) {
            if (trimRangeMassflow[i][k] == 0) {
              LpiRange[k] = 0
            } else {

              if (trimRangeStage[k] > 1) { pin = 100000 * stagePress[trimRangeStage[k] - 1] } else { pin = 100000 * array_press_in[i] }
              mdot = trimRangeMassflow[i][k]

              if (pceGroup == "multiStage_DRAG") {
                Stp = 0.20
                pin = 100000 * array_press_in[i]
                var Pt_trim = Math.pow((Math.pow((pout), (2)) + (Math.pow((Ec), (2)) - 1) * (Math.pow((pin), (2)) - Math.pow((pout), (2))) / (Math.pow((Ec), (trimRangeStage[k])) - 1)), (1 / 2))
                var x_temp = (Pt_trim - pout) / Pt_trim
                var An1 = 0; var An2 = 0

                if (parseFloat(trimRangeStage[k]) == 0) {    //in case of No of turns=0 then,
                  An1 = 0.2 * (1 - x_temp)
                  An2 = -0.8 * (3 / 3)
                  Aeta = -3.6 + An2 + An1
                } else {
                  An1 = 0.27 * x_temp				//0.27 * x
                  An2 = 0.02 * trimRangeStage[k]	//0.02 *N
                  Aeta = -4.75 - An1 + An2
                }
                pin = Pt_trim
              }

              if (Fl == 0) { Fl = Math.min(1, Math.pow(Math.max(0.75, xT) / 0.85, 0.5)) }
              x = (pin - pout) / pin;
              pvc = Math.max(0.000001, pin * (1 - x / Math.pow(Fl, 2)));
              pvcc = pin * Math.pow(2 / (kgas + 1), kgas / (kgas - 1));
              xvcc = 1 - Math.pow(2 / (kgas + 1), kgas / (kgas - 1));
              p2c = pin - Math.pow(Fl, 2) * (pin - pvcc);
              xc = Math.pow(Fl, 2) * xvcc;
              alpha = pvcc / p2c;
              p2B = pin / alpha * Math.pow(1 / kgas, kgas / (kgas - 1));
              xB = 1 - 1 / alpha * Math.pow(1 / kgas, kgas / (kgas - 1));
              p2CE = pin / 22 / alpha;
              xCE = 1 - 1 / 22 / alpha;
              Dj = trimRangeDia[k] * 0.9836 * Math.pow(Fl, 0.5);

              Tvc = Tin * Math.pow(pvc / pin, (kgas - 1) / kgas); 						// for regime I
              cvc = Math.pow(kgas * Rgas * Tvc, 0.5); 									// for regime I
              Tvcc = 2 * Tin / (kgas + 1); 												// for regime II-V
              cvcc = Math.pow(kgas * Rgas * Tvcc, 0.5); 									// for regime II-V
              xcr = 1 - Math.pow(2 / (kgas + 1), (kgas / (kgas - 1)) * (xT * kgas * 0.442 / 1.4 / Math.pow(0.31 + 0.122 * kgas, 2)));
              x = Math.max(x, 0.0000000001); 												// Just in case of crazy pressure number
              if (x <= xc) {
                REGIME = 1;
                m = Math.pow((2 / (kgas - 1)) * (Math.pow(1 - x / Math.pow(Fl, 2), (1 - kgas) / kgas) - 1), 0.5);
                eta = Math.pow(10, Aeta) * Math.pow(Fl, 2) * Math.pow(m, 3);
                Fp = Stp * m * cvc / Dj;
                Tvc = Tin * Math.pow(1 - x / Math.pow(Fl, 2), (kgas - 1) / kgas);
                Wm = mdot * Math.pow(m * cvc, 2) / 2;
              } else if (x <= xvcc) {
                REGIME = 2;
                m = Math.pow((2 / (kgas - 1)) * (Math.pow(1 / (alpha * (1 - x)), (kgas - 1) / kgas) - 1), 0.5);
                eta = Math.pow(10, Aeta) * x / xvcc * Math.pow(m, 6.6 * Math.pow(Fl, 2));
                Fp = Stp * m * cvcc / Dj;
                Tvc = 2 * Tin / (kgas + 1);
                Wm = mdot * Math.pow(cvcc, 2) / 2;
              } else if (x <= xB) {
                REGIME = 3;
                m = Math.pow((2 / (kgas - 1)) * (Math.pow(1 / (alpha * (1 - x)), (kgas - 1) / kgas) - 1), 0.5);
                eta = Math.pow(10, Aeta) * Math.pow(m, 6.6 * Math.pow(Fl, 2));
                Fp = Stp * m * cvcc / Dj;
                Tvc = 2 * Tin / (kgas + 1);
                Wm = mdot * Math.pow(cvcc, 2) / 2;
              } else if (x <= xCE) {
                REGIME = 4;
                m = Math.pow((2 / (kgas - 1)) * (Math.pow(1 / (alpha * (1 - x)), (kgas - 1) / kgas) - 1), 0.5);
                eta = Math.pow(10, Aeta) * (Math.pow(m, 2) / 2) * Math.pow(Math.pow(2, 0.5), 6.6 * Math.pow(Fl, 2));
                Fp = 1.4 * Stp * cvcc / Dj / Math.pow(Math.pow(m, 2) - 1, 0.5);
                Tvc = 2 * Tin / (kgas + 1);
                Wm = mdot * Math.pow(cvcc, 2) / 2;
              } else {
                REGIME = 5;
                m = Math.pow((2 / (kgas - 1)) * (Math.pow(22, (kgas - 1) / kgas) - 1), 0.5);
                eta = Math.pow(10, Aeta) * (Math.pow(m, 2) / 2) * Math.pow(Math.pow(2, 0.5), 6.6 * Math.pow(Fl, 2));
                Fp = 1.4 * Stp * cvcc / Dj / Math.pow(Math.pow(m, 2) - 1, 0.5);
                Tvc = 2 * Tin / (kgas + 1);
                Wm = mdot * Math.pow(cvcc, 2) / 2;
              }

              Wa = eta * Wm;
              Lwi = 10 * Math.log10(Wa / Wo);
              rho1 = pin * 100000.0 / Rgas / Tin / Zgas;
              T2 = Tin - JTgas * (pin - pout);
              M2 = 4 * mdot / (pi * Math.pow(pipeID, 2) * rhoout * sonicout[i]);
              Lg = 16 * Math.log10(1 / (1 - Math.min(0.3, M2)));
              LpiRange[k] = 10 * Math.log10((cost_tmp * Wa * rhoout * sonicout[i]) / Math.pow(pipeID, 2)) + Lg;
              FpRange[k] = Fp;
            }
          }

          for (j = 0; j < 9; j++) {
            for (k = 1; k < 10; k++) {
              if (trimRangeMassflow[i][k] == 0) { LpifRange[k] = 0 }
              else { LpifRange[k] = LpiRange[k] - 8 - 10 * Math.log10((1 + Math.pow(octave_fr[j] / 2 / FpRange[k], 2.5)) * (1 + Math.pow(Fp / (2 * octave_fr[j]), 1.7))) };
            }
            Lpif[j] = 10 * Math.log10(Math.pow(10, LpifRange[2] / 10) + Math.pow(10, LpifRange[3] / 10) + Math.pow(10, LpifRange[4] / 10) + Math.pow(10, LpifRange[5] / 10) + Math.pow(10, LpifRange[6] / 10) + Math.pow(10, LpifRange[7] / 10) + Math.pow(10, LpifRange[8] / 10) + Math.pow(10, LpifRange[9] / 10)) - 0.5
          }

          // EXPANSION NOISE
          var Stp_exp = 0.2
          var Up_exp = pipeout_vel[i]
          //var Ur_exp = runout_vel[i]
          var Ur_exp_temp = (Up_exp * Math.pow(pipe_out_ID, 2)) / (0.93 * Math.pow(bodyrunOut, 2))
          var Ur_exp = Math.min(sonicin[i], Ur_exp_temp)
          var Wm_exp = (array_results_massflow_1[i] * Math.pow(Ur_exp, 2) / 2) * (Math.pow(1 - (Math.pow(bodyrunOut, 2) / Math.pow(pipe_out_ID, 2)), 2) + 0.2)
          var Fp_exp = Stp_exp * Ur_exp / bodyrunOut
          var Mr_exp = runout_M[i]
          var Aeta_exp = -3.23 * (7.9 * Math.pow(Mr_exp, 0.51) - 4.05 * Mr_exp - 2.5)
          var eta_exp = 1 * Math.pow(10, Aeta_exp) * Math.pow(Mr_exp, 3)
          var Wa_exp = eta_exp * Wm_exp
          var Mo_exp = pipeout_M[i]
          var Lpi_exp = 10 * Math.log10((cost_tmp * Wa_exp * rhoout * sonicout[i]) / Math.pow(pipeID, 2))
          var Lpif_exp = []
          for (j = 0; j < 9; j++) {
            Lpif_exp[j] = Lpi_exp - 8 - 10 * Math.log10((1 + Math.pow(octave_fr[j] / 2 / Fp_exp, 2.5)) * (1 + Math.pow(Fp_exp / (2 * octave_fr[j]), 1.7)));
          }

          // PIPE TRANSMISSION LOSS

          var PA = 1013.15; 										// mbar - actual atmospheric pressure around the pipe
          var Ps = 1013.15; 										// mbar - standard atmospheric pressure
          var Wo = 0.000000000001; 								// W - reference acoustic power
          var Fs = 1.0; 											// Hz - structural loss factor reference frequency
          var DeltaTL = 0.0;
          var fr = 0.0;
          var Fo = 0.0;
          var fg = 0.0;
          var TTL = [];
          var TTL_1m = []
          var TTL_d = []
          var Lpef_1m = []
          var Lpef_d = []
          var etas = []; 											// non-dimensional frequency dependent structural loss factor
          var GGx = [];
          var GGy = [];

          if (pipeID > 0.15) {
            DeltaTL = 0.0;
          } else if (pipeID >= 0.05) {
            DeltaTL = -16660.0 * Math.pow(pipeID, 3.0) + 6370.0 * Math.pow(pipeID, 2.0) - 813.0 * pipeID + 35.8;
          } else {
            DeltaTL = 9.0;
          }
          for (j = 0; j < 9; j++) {
            etas[j] = Math.pow(Fs / (100.0 * octave_fr[j]), 0.5);
          }

          fr = cspipe / Math.PI / pipeID;
          Fo = fr / 4 * (sonicout[i] / csair);
          fg = Math.pow(3, 0.5) * Math.pow(csair, 2.0) / (Math.PI * pipethk * cspipe);
          for (j = 0; j < 9; j++) {
            if (octave_fr[j] < Fo) {
              GGx[j] = Math.pow(Fo / fr, 2 / 3.0) * Math.pow(octave_fr[j] / Fo, 4);
              GGy[j] = Math.min(1, Fo / fg);
            } else {
              GGx[j] = Math.min(1, Math.pow(octave_fr[j] / fr, 0.5));
              GGy[j] = Math.min(1, octave_fr[j] / Fo);
            }
            TTL[j] = 10 * Math.log10(0.000000825 * Math.pow(sonicout[i] / pipethk / octave_fr[j], 2.0) * GGx[j] / ((array_results_density_out_1[i] * sonicout[i] + 2 * Math.PI * pipethk * octave_fr[j] * rhop * etas[j]) / (415 * GGy[j]) + 1) * (PA / Ps)) - DeltaTL;
            TTL_1m[j] = TTL[j] + octave_Acurve[j] - 10 * Math.log10((pipeID + 2 * pipethk + 2) / (pipeID + 2 * pipethk));
            TTL_d[j] = TTL[j] + octave_Acurve[j] - 10 * Math.log10((pipeID + 2 * pipethk + 2 * dist) / (pipeID + 2 * pipethk));
            Lpef_1m[j] = 10 * Math.log10(Math.pow(10.0, 0.1 * Lpif[j]) + Math.pow(10.0, 0.1 * Lpif_exp[j])) + TTL_1m[j];
            Lpef_d[j] = 10 * Math.log10(Math.pow(10.0, 0.1 * Lpif[j]) + Math.pow(10.0, 0.1 * Lpif_exp[j])) + TTL_d[j];
          }
        }

        Lpi[i] = 0
        Lpe_1m[i] = 0
        Lpe_d[i] = 0
        for (j = 0; j < octave_fr.length; j++) {
          Lpi[i] += Math.pow(10.0, 0.1 * Lpif[j])
          Lpe_1m[i] += Math.pow(10.0, 0.1 * Lpef_1m[j])
          Lpe_d[i] += Math.pow(10.0, 0.1 * Lpef_d[j])
        }
        Lpi[i] = 10 * Math.log10(Lpi[i])
        Lpi_32[i] = Math.max(Lpif[0], 0);
        Lpi_63[i] = Math.max(Lpif[1], 0);
        Lpi_125[i] = Math.max(Lpif[2], 0);
        Lpi_250[i] = Math.max(Lpif[3], 0);
        Lpi_500[i] = Math.max(Lpif[4], 0);
        Lpi_1000[i] = Math.max(Lpif[5], 0);
        Lpi_2000[i] = Math.max(Lpif[6], 0);
        Lpi_4000[i] = Math.max(Lpif[7], 0);
        Lpi_8000[i] = Math.max(Lpif[8], 0);

        Lpe_1m[i] = roundDyn(10 * Math.log10(Lpe_1m[i]) - noisetol - lagging)
        Lpe_32[i] = Math.max(roundDyn(Lpef_1m[0] - noisetol - lagging), 0);
        Lpe_63[i] = Math.max(roundDyn(Lpef_1m[1] - noisetol - lagging), 0);
        Lpe_125[i] = Math.max(roundDyn(Lpef_1m[2] - noisetol - lagging), 0);
        Lpe_250[i] = Math.max(roundDyn(Lpef_1m[3] - noisetol - lagging), 0);
        Lpe_500[i] = Math.max(roundDyn(Lpef_1m[4] - noisetol - lagging), 0);
        Lpe_1000[i] = Math.max(roundDyn(Lpef_1m[5] - noisetol - lagging), 0);
        Lpe_2000[i] = Math.max(roundDyn(Lpef_1m[6] - noisetol - lagging), 0);
        Lpe_4000[i] = Math.max(roundDyn(Lpef_1m[7] - noisetol - lagging), 0);
        Lpe_8000[i] = Math.max(roundDyn(Lpef_1m[8] - noisetol - lagging), 0);
        Lpe_d[i] = roundDyn(10 * Math.log10(Lpe_d[i]) - noisetol - lagging)
      }

    }

    //---WARNING MESSAGE ----------------------------------------------
    // Inlet Pressure less than Vapor Pressure
    let warnP1LTPv = ""
    if (
      fluidtype_1 === "Water(Liquid)" ||
      fluidtype_1 === "Liquid(Defined)" ||
      fluidtype_1 === "Liquid(Custom)"
    ) {
      for (let i = 0; i < number_conditions; ++i) {
        if (array_press_in[i] < array_results_pressvap_1[i]) {
          warnP1LTPv = warnP1LTPv.concat("(", i + 1, ")")
        }
      }
    }

    let warnMinStages = ""
    for (let i = 0; i < number_conditions; ++i) {
      if (stages[i] < rec_stages[i]) {
        warnMinStages = warnMinStages.concat("(", i + 1, ")")
      }
    }

    //---CREATE OUTPUT RESULTS JSON------------------------------------


        /** @type {ValveSizingResultSingleCase[]} */
        const Conds = [];

    CapMax = roundDyn(unitconvert("capacity", CapMax, 5, unit_capacity))
    CapMin = roundDyn(unitconvert("capacity", CapMin, 5, unit_capacity))
    actualbodycap = roundDyn(unitconvert("capacity", actualbodycap, 5, unit_capacity))

    for (var i = 0; i < number_conditions; i++) {
      array_results_capacity[i] = roundDyn(unitconvert("capacity", array_results_capacity[i], 5, unit_capacity))
      reqtrimcap[i] = roundDyn(unitconvert("capacity", reqtrimcap[i], 5, unit_capacity))
      stroke[i] = Math.round(stroke[i])
      stages[i] = stages[i]
      holedia[i] = roundDyn(holedia[i])
      sonicin[i] = roundDyn(unitconvert("velocity", sonicin[i], 91, unit_velocity))
      sonicout[i] = roundDyn(unitconvert("velocity", sonicout[i], 91, unit_velocity))
      pipein_vel[i] = roundDyn(unitconvert("velocity", pipein_vel[i], 91, unit_velocity))
      pipein_KE[i] = roundDyn(unitconvert("kinetic energy", pipein_KE[i], 28, unit_kinetic_energy))
      pipein_M[i] = roundDyn(pipein_M[i])
      pipeout_vel[i] = roundDyn(unitconvert("velocity", pipeout_vel[i], 91, unit_velocity))
      pipeout_KE[i] = roundDyn(unitconvert("kinetic energy", pipeout_KE[i], 28, unit_kinetic_energy))
      pipeout_M[i] = roundDyn(pipeout_M[i])
      runin_vel[i] = roundDyn(unitconvert("velocity", runin_vel[i], 91, unit_velocity))
      runin_KE[i] = roundDyn(unitconvert("kinetic energy", runin_KE[i], 28, unit_kinetic_energy))
      runin_M[i] = roundDyn(runin_M[i])
      runout_vel[i] = roundDyn(unitconvert("velocity", runout_vel[i], 91, unit_velocity))
      runout_KE[i] = roundDyn(unitconvert("kinetic energy", runout_KE[i], 28, unit_kinetic_energy))
      runout_M[i] = roundDyn(runout_M[i])
      seatbore_vel[i] = roundDyn(unitconvert("velocity", seatbore_vel[i], 91, unit_velocity))
      seatbore_KE[i] = roundDyn(unitconvert("kinetic energy", seatbore_KE[i], 28, unit_kinetic_energy))
      seatbore_M[i] = roundDyn(seatbore_M[i])
      trimdisch_vel[i] = roundDyn(unitconvert("velocity", trimdisch_vel[i], 91, unit_velocity))
      Vo[i] = roundDyn(unitconvert("velocity", Vo[i], 92, unit_velocity))
      trimdisch_KE[i] = roundDyn(unitconvert("kinetic energy", trimdisch_KE[i], 28, unit_kinetic_energy))
      trimdisch_M[i] = roundDyn(trimdisch_M[i])
      array_results_cav_index_1[i] = roundDyn(array_results_cav_index_1[i])

      /** @type {ValveSizingResultSingleCase} */
      const step = {
        trimRange0: trimRangeMassflow[i][0],
        trimRange1: trimRangeMassflow[i][1],
        trimRange2: trimRangeMassflow[i][2],
        trimRange3: trimRangeMassflow[i][3],
        trimRange4: trimRangeMassflow[i][4],
        trimRange5: trimRangeMassflow[i][5],
        trimRange6: trimRangeMassflow[i][6],
        trimRange7: trimRangeMassflow[i][7],
        trimRange8: trimRangeMassflow[i][8],
        trimRange9: trimRangeMassflow[i][9],
        trimRangeDia0: trimRangeDia[0],
        trimRangeDia1: trimRangeDia[1],
        trimRangeDia2: trimRangeDia[2],
        trimRangeDia3: trimRangeDia[3],
        trimRangeDia4: trimRangeDia[4],
        trimRangeDia5: trimRangeDia[5],
        trimRangeDia6: trimRangeDia[6],
        trimRangeDia7: trimRangeDia[7],
        trimRangeDia8: trimRangeDia[8],
        trimRangeDia9: trimRangeDia[9],
        reqcapacity: array_results_capacity[i], reqtrimcap: reqtrimcap[i],
        stroke: stroke[i], stages: stages[i],
        rec_stages: rec_stages[i], cavindex: array_results_cav_index_1[i],
        holedia: holedia[i], fluidstate_1: array_results_fluidstate_1[i],
        fluidstate_2: array_results_fluidstate_2[i], sonicin: sonicin[i],
        sonicout: sonicout[i], pipein_vel: pipein_vel[i],
        pipein_KE: pipein_KE[i], pipein_M: pipein_M[i],
        pipeout_vel: pipeout_vel[i], pipeout_KE: pipeout_KE[i],
        pipeout_M: pipeout_M[i], runin_vel: runin_vel[i],
        runin_KE: runin_KE[i], runin_M: runin_M[i],
        runout_vel: runout_vel[i], runout_KE: runout_KE[i],
        runout_M: runout_M[i], seatbore_vel: seatbore_vel[i],
        seatbore_KE: seatbore_KE[i], seatbore_M: seatbore_M[i],
        trimdisch_vel: trimdisch_vel[i], trimdisch_KE: trimdisch_KE[i],
		  Vo: Vo[i],
        trimdisch_M: trimdisch_M[i],
        trimMaxMMT_vel: array_results_maxTrimVelMMT[i],
        cavMarginMMT: array_results_cavMarginMMT[i],
        cavIndexMMT: array_results_cavIndexMMT[i],
        gapCvMMT: array_results_gapCvMMT[i],
        LpifRange1: LpifRange[1],
        LpifRange2: LpifRange[2],
        LpifRange3: LpifRange[3],
        LpifRange4: LpifRange[4],
        LpifRange5: LpifRange[5],
        LpifRange6: LpifRange[6],
        LpifRange7: LpifRange[7],
        LpifRange8: LpifRange[8],
        LpifRange9: LpifRange[9],
        Lpi: Lpi[i], Lpi_32: Lpi_32[i], Lpi_63: Lpi_63[i], Lpi_125: Lpi_125[i], Lpi_250: Lpi_250[i], Lpi_500: Lpi_500[i],
        Lpi_1000: Lpi_1000[i], Lpi_2000: Lpi_2000[i], Lpi_4000: Lpi_4000[i], Lpi_8000: Lpi_8000[i],
        Lpe_1m: Lpe_1m[i], Lpe_32: Lpe_32[i], Lpe_63: Lpe_63[i], Lpe_125: Lpe_125[i], Lpe_250: Lpe_250[i], Lpe_500: Lpe_500[i],
        Lpe_1000: Lpe_1000[i], Lpe_2000: Lpe_2000[i], Lpe_4000: Lpe_4000[i], Lpe_8000: Lpe_8000[i],
        Lpe_d: Lpe_d[i]
      }

      Conds.push(step);
    }


    /** @type {ValveSizingOutput} */
    const sizingoutObj = {
      isOk: true,
      ratedcap: ratedcap,
      mincontcap: mincontcap,
      bodycap: actualbodycap,
      CapMax: CapMax,
      CapMin: CapMin,
      reqplugin: reqplugin,
      reqplugmm: reqplugmm,
      warnP1LTPv,
      warnMinStages,
      InletPress: array_press_in,
      pin: pin,
      pout: pout,
      Tin: Tin,
      Rgas: Rgas,
      Zgas: Zgas,
      JTgas: JTgas,
      x: x,
      xc: xc,
      xvcc: xvcc,
      xB: xB,
      xCE: xCE,
      alpha: alpha,
      pvc: pvc,
      pvcc: pvcc,
      p2c: p2c,
      p2CE: p2CE,
      p2B: p2B,
      xcr: xcr,
      cvc: cvc,
      cvcc: cvcc,
      Tvc: Tvc,
      Tvcc: Tvcc,
      Dj: Dj,
      REGIME: REGIME,
      m: m,
      Aeta: Aeta,
      Stp: Stp,
      eta: eta,
      Wm: Wm,
      Wa: Wa,
      Fp: Fp,
      mdot: mdot,
      rho1: rho1,
      rhoout: rhoout,
      T2: T2,
      M2: M2,
      Lg: Lg,
      Lpi: Lpi,
      Doverall: Doverall,
      noisetol: noisetol,
      lagging: lagging,
      octave_fr: octave_fr,
      fr: fr,
      Fo: Fo,
      fg: fg,
      cspipe: cspipe,
      pipeID: pipeID,
      csair: csair,
      pipethk: pipethk,
      dist: dist,
      DeltaTL: DeltaTL,
      GGx: GGx,
      GGy: GGy,
      pref: pref,
      sonicin_NoiseCalc: sonicin,
      sonicout: sonicout,
      Up_exp: Up_exp,
      pipe_out_ID: pipe_out_ID,
      bodyrunOut: bodyrunOut,
      Ur_exp_temp: Ur_exp_temp,
      Ur_exp: Ur_exp,
      Wm_exp: Wm_exp,
      Fp_exp: Fp_exp,
      Mr_exp: Mr_exp,
      Aeta_exp: Aeta_exp,
      eta_exp: eta_exp,
      Wa_exp: Wa_exp,
      Mo_exp: Mo_exp,
      Lpi_exp: Lpi_exp,
      Lpef_1m: Lpef_1m,
      Conds: Conds,
      pceGroup: pceGroup,
      maxPermissibleOversizedRatedCap,
            model,
            MMT: model === "100MMT-SV" ? {
                curvePointsMMT
            } : null,
            DEBUG: {
                curvePointsMMT,
                array_results_capacity,
                debugBehavior_MMTStrokeExCv
            }
        }

        return JSON.stringify(sizingoutObj)


  } catch (error) {
    errorAlert(error)
    return JSON.stringify(createNullValveSizingOutput(error, num_conds))
  }

}

/**
 * Factory function to create a null object for ValveSizingOutput.
 * @param {any} err Error
 * @param {number} [number_conditions=1] Number of operating conditions. Default = 1.
 * @returns {ValveSizingOutput}
 */
function createNullValveSizingOutput(err, number_conditions = 1) {
  /**
   * @returns {ValveSizingResultSingleCase}
   */
  function createNullValveSizingResultSingleCase() {
    return {
      reqcapacity: 0,
      reqtrimcap: 0,
      stroke: 0,
      stages: 0,
      rec_stages: 0,
      cavindex: 0,
      holedia: 0,
      fluidstate_1: 0,
      fluidstate_2: 0,
      sonicin: 0,
      sonicout: 0,
      pipein_vel: 0,
      pipein_KE: 0,
      pipein_M: 0,
      pipeout_vel: 0,
      pipeout_KE: 0,
      pipeout_M: 0,
      runin_vel: 0,
      runin_KE: 0,
      runin_M: 0,
      runout_vel: 0,
      runout_KE: 0,
      runout_M: 0,
      seatbore_vel: 0,
      seatbore_KE: 0,
      seatbore_M: 0,
      trimdisch_vel: 0,
      trimdisch_KE: 0,
      trimdisch_M: 0,
      trimMaxMMT_vel: 0,
      cavMarginMMT: 0,
      cavIndexMMT: 0,
      gapCvMMT: 0,
      Lpi: 0,
      Lpi_32: 0,
      Lpi_63: 0,
      Lpi_125: 0,
      Lpi_250: 0,
      Lpi_500: 0,
      Lpi_1000: 0,
      Lpi_2000: 0,
      Lpi_4000: 0,
      Lpi_8000: 0,
      Lpe_1m: 0,
      Lpe_32: 0,
      Lpe_63: 0,
      Lpe_125: 0,
      Lpe_250: 0,
      Lpe_500: 0,
      Lpe_1000: 0,
      Lpe_2000: 0,
      Lpe_4000: 0,
      Lpe_8000: 0,
      Lpe_d: 0
    };
  }

  return {
    isOk: false,
    error: {
      name: err.name,
      message: err.message,
      stack: err.stack,
      context: err.context || {}
    },
    ratedcap: 0,
    pin: 0,
    mincontcap: 0,
    bodycap: 0,
    CapMax: 0,
    CapMin: 0,
    reqplugin: 0,
    reqplugmm: 0,
    warnP1LTPv: "",
    warnMinStages: "",
    maxPermissibleOversizedRatedCap: 0,
    Conds: Array.from({ length: number_conditions }, createNullValveSizingResultSingleCase)
  };
}

function dispPrimaryValveSizingError(primaryValveSizingOutputJSON) {
  const /** @type {ValveSizingOutput} */ sizingOutput = JSON.parse(primaryValveSizingOutputJSON)
  try {
    return sizingOutput.isOk ? "" : JSON.stringify(sizingOutput.error)
  } catch (error) {
    errorAlert(error)
    return ""
  }
}

//#region Types
/* ————————————————————————————————————————————————————————————————————————————————————————————————————

      TYPES

———————————————————————————————————————————————————————————————————————————————————————————————————— */

/**
 * @typedef {Object} ValveSizingInput
 * @property {number} bff
 * @property {number} bodyrunIn
 * @property {number} bodyrunOut
 * @property {string} body_unit_length
 * @property {number} Stroke
 * @property {number} plug_dia
 * @property {string} plug_unit_length
 * @property {string} pceType
 * @property {string} pce_unit_cap
 * @property {string} pce_unit_length
 * @property {string} flowdir
 * @property {string} seattype
 * @property {number} bodycap
 * @property {number} num_points
 * @property {string} char
 * @property {number} Ec
 * @property {number} cap_min
 * @property {number} cap_p1
 * @property {number} cap_p2
 * @property {number} cap_p3
 * @property {number} cap_p4
 * @property {number} cap_p5
 * @property {number} cap_p6
 * @property {number} cap_p7
 * @property {number} cap_p8
 * @property {number} cap_p9
 * @property {number} cap_p10
 * @property {number} cap_max
 * @property {number} dia_p1
 * @property {number} dia_p2
 * @property {number} dia_p3
 * @property {number} dia_p4
 * @property {number} dia_p5
 * @property {number} dia_p6
 * @property {number} dia_p7
 * @property {number} dia_p8
 * @property {number} dia_p9
 * @property {number} dia_p10
 * @property {number} dia_max
 * @property {number} stg_min
 * @property {number} stg_p1
 * @property {number} stg_p2
 * @property {number} stg_p3
 * @property {number} stg_p4
 * @property {number} stg_p5
 * @property {number} stg_p6
 * @property {number} stg_p7
 * @property {number} stg_p8
 * @property {number} stg_p9
 * @property {number} stg_p10
 * @property {number} stg_max
 * @property {number} stk_min
 * @property {number} stk_p1
 * @property {number} stk_p2
 * @property {number} stk_p3
 * @property {number} stk_p4
 * @property {number} stk_p5
 * @property {number} stk_p6
 * @property {number} stk_p7
 * @property {number} stk_p8
 * @property {number} stk_p9
 * @property {number} stk_p10
 * @property {number} range
 * @property {string} plgSiz
 * @property {string} pceArtno
 * @property {model_nd} model
 * @property {toleranceClassMMT_nd} toleranceClassMMT
 * @property {"Angle" | "Globe" | "3-Way" | "No Preference"} bodyStyle bdySty_nd
 * @property {boolean} isHfg High-Flow Globe
 * @property {"RF Flange"|"RTJ Flange"|"Buttweld"|"Socket Weld"|"Hub"|"N/A"|"NA"} bodyConnType endConn_nd
 */

/**
 * @typedef {Object} ValveSizingResultSingleCase
 * @property {number} reqcapacity
 * @property {number} reqtrimcap
 * @property {number} stroke
 * @property {number} stages
 * @property {number} rec_stages
 * @property {number} cavindex
 * @property {number} holedia
 * @property {number} fluidstate_1
 * @property {number} fluidstate_2
 * @property {number} sonicin
 * @property {number} sonicout
 * @property {number} pipein_vel
 * @property {number} pipein_KE
 * @property {number} pipein_M
 * @property {number} pipeout_vel
 * @property {number} pipeout_KE
 * @property {number} pipeout_M
 * @property {number} runin_vel
 * @property {number} runin_KE
 * @property {number} runin_M
 * @property {number} runout_vel
 * @property {number} runout_KE
 * @property {number} runout_M
 * @property {number} seatbore_vel
 * @property {number} seatbore_KE
 * @property {number} seatbore_M
 * @property {number} trimdisch_vel
 * @property {number} trimdisch_KE
 * @property {number} trimdisch_M
 * @property {number} trimMaxMMT_vel
 * @property {number} cavMarginMMT
 * @property {number} cavIndexMMT
 * @property {number} gapCvMMT
 * @property {number} Lpi
 * @property {number} Lpi_32
 * @property {number} Lpi_63
 * @property {number} Lpi_125
 * @property {number} Lpi_250
 * @property {number} Lpi_500
 * @property {number} Lpi_1000
 * @property {number} Lpi_2000
 * @property {number} Lpi_4000
 * @property {number} Lpi_8000
 * @property {number} Lpe_1m
 * @property {number} Lpe_32
 * @property {number} Lpe_63
 * @property {number} Lpe_125
 * @property {number} Lpe_250
 * @property {number} Lpe_500
 * @property {number} Lpe_1000
 * @property {number} Lpe_2000
 * @property {number} Lpe_4000
 * @property {number} Lpe_8000
 * @property {number} Lpe_d
 */


/**
 * @typedef {Object} MMTValveSizingOutput
 * @property {CurvePointsMMMT} curvePointsMMT
 */

/**
 * @typedef {Object} ValveSizingOutputBase
 * @property {boolean} isOk
 * @property {Object} [error=undefined]
 * @property {number} ratedcap
 * @property {number} pin
 * @property {number} mincontcap
 * @property {number} bodycap
 * @property {number} CapMax
 * @property {number} CapMin
 * @property {number} reqplugin
 * @property {number} reqplugmm
 * @property {string} warnP1LTPv
 * @property {string} warnMinStages
 * @property {number} maxPermissibleOversizedRatedCap
 * @property {ValveSizingResultSingleCase[]} Conds
 */

/**
 * @typedef {ValveSizingOutputBase & {model:"100MMT-SV", MMT:MMTValveSizingOutput}} ValveSizingOutputMMT
 */

/**
 * @typedef {ValveSizingOutputBase & {model:Exclude<model_nd,"100MMT-SV">, MMT:null}} ValveSizingOutputNonMMT
 */

/**
 * @typedef {ValveSizingOutputMMT | ValveSizingOutputNonMMT} ValveSizingOutput

/*———————————————————————————————————————————————————————————————————————————————————————————————————— */
//#endregion