/// <reference path="../global_references.js" />
// @ts-nocheck
//----Test Conds JSON---------------

function docgen_conds_JSON(apply_req, number_conditions, dual, fluidgroup, fluid1, fluid2, den_liq1, den_gas1, den_liq2, incl_visc1, incl_visc2, array_cond_name, array_flow1, array_flow2, array_press_in, array_press_out, array_press_diff, array_temp, array_fluidstate1, array_fluidstate2, array_MW_def1,
    array_MW_user1, array_density1, array_SG1, array_compress, array_ratioSH, array_press_vap1, array_visc1, array_MW_def2, array_density2, array_SG2,
    array_press_vap2, array_visc2, array_quality, array_enthalpy_in, array_rated_cap, array_stroke, array_noise_1m, array_pipein_vel, array_runin_vel, array_bore_vel,
    array_trim_vel, array_runout_vel, array_pipeout_vel, array_pipein_KE, array_runin_KE, array_bore_KE, array_trim_KE, array_runout_KE, array_pipeout_KE, array_pipein_M,
    array_runin_M, array_bore_M, array_runout_M, array_pipeout_M, array_63hz, array_125hz, array_250hz, array_500hz, array_1000hz, array_2000hz, array_4000hz, array_8000hz,
    array_act_ftcrun, array_act_ftcseat, array_act_ftlrun, array_act_ftlseat, array_act_ftcseat_shutoff, array_act_pack_friction, array_act_seal_friction,
    array_act_hydroforce_run, array_act_hydroforce_seat, array_act_thrustonseat, array_cav_index) {

    var condname = []; var flow1 = []; var flow2 = []; var pressin = []; var pressout = [];
    var pressdiff = []; var temp = []; var fluidstate1 = []; var fluidstate2 = []; var MWdef1 = [];
    var MWuser1 = []; var density1 = []; var SG1 = []; var compress = []; var ratioSH = [];
    var press_vap1 = []; var visc1 = []; var MWdef2 = []; var density2 = []; var SG2 = [];
    var press_vap2 = []; var visc2 = [];
    var dtsh_row1_1p = []; var dtsh_row2_1p = []; var dtsh_row3_1p = []; var dtsh_row1_2p1 = []; var dtsh_row2_2p1 = [];
    var dtsh_row3_2p1 = []; var dtsh_row1_2p2 = []; var dtsh_row2_2p2 = []; var dtsh_row3_2p2 = [];
    var quality = []; var enthalpy = []; var rated_cap = []; var stroke = []; var noise_1m = [];
    var pipein_vel = []; var runin_vel = []; var bore_vel = []; var trim_vel = []; var runout_vel = [];
    var pipeout_vel = []; var pipein_KE = []; var runin_KE = []; var bore_KE = []; var trim_KE = [];
    var runout_KE = []; var pipeout_KE = []; var pipein_M = []; var runin_M = []; var bore_M = [];
    var runout_M = []; var pipeout_M = []; var n63hz = []; var n125hz = []; var n250hz = [];
    var n500hz = []; var n1000hz = []; var n2000hz = []; var n4000hz = []; var n8000hz = [];
    var noise_dist = []; var act_ftcrun = []; var act_ftcseat = []; var act_ftlrun = []; var act_ftlseat = [];
    var act_ftcseat_shutoff = []; var act_pack_friction = []; var act_seal_friction = []; var act_hydroforce_run = []; var act_hydroforce_seat = [];
    var act_thrustonseat = []; var cav_index = [];

    for (var i = 0; i < 100; i++) {
        condname[i] = ""; flow1[i] = ""; flow2[i] = ""; pressin[i] = ""; pressout[i] = "";
        pressdiff[i] = ""; temp[i] = ""; fluidstate1[i] = ""; fluidstate2[i] = ""; MWdef1[i] = "";
        MWuser1[i] = ""; density1[i] = ""; SG1[i] = ""; compress[i] = ""; ratioSH[i] = "";
        press_vap1[i] = ""; visc1[i] = ""; MWdef2[i] = ""; density2[i] = ""; SG2[i] = "";
        press_vap2[i] = ""; visc2[i] = "";
        dtsh_row1_1p[i] = ""; dtsh_row2_1p[i] = ""; dtsh_row3_1p[i] = ""; dtsh_row1_2p1[i] = ""; dtsh_row2_2p1[i] = "";
        dtsh_row3_2p1[i] = ""; dtsh_row1_2p2[i] = ""; dtsh_row2_2p2[i] = ""; dtsh_row3_2p2[i] = "";
        quality[i] = ""; enthalpy[i] = ""; rated_cap[i] = ""; stroke[i] = ""; noise_1m[i] = "";
        pipein_vel[i] = ""; runin_vel[i] = ""; bore_vel[i] = ""; trim_vel[i] = ""; runout_vel[i] = "";
        pipeout_vel[i] = ""; pipein_KE[i] = ""; runin_KE[i] = ""; bore_KE[i] = ""; trim_KE[i] = "";
        runout_KE[i] = ""; pipeout_KE[i] = ""; pipein_M[i] = ""; runin_M[i] = ""; bore_M[i] = "";
        runout_M[i] = ""; pipeout_M[i] = ""; n63hz[i] = ""; n125hz[i] = ""; n250hz[i] = "";
        n500hz[i] = ""; n1000hz[i] = ""; n2000hz[i] = ""; n4000hz[i] = ""; n8000hz[i] = "";
        noise_dist[i] = ""; act_ftcrun[i] = ""; act_ftcseat[i] = ""; act_ftlrun[i] = ""; act_ftlseat[i] = "";
        act_ftcseat_shutoff[i] = ""; act_pack_friction[i] = ""; act_seal_friction[i] = ""; act_hydroforce_run[i] = ""; act_hydroforce_seat[i] = "";
        act_thrustonseat[i] = ""; cav_index[i] = "";
    }

    if (apply_req == "Apply Requirements") {

        for (var i = 0; i < number_conditions; i++) {
            condname[i] = array_cond_name[i]; flow1[i] = array_flow1[i]; flow2[i] = array_flow2[i]; pressin[i] = array_press_in[i];
            pressout[i] = array_press_out[i]; pressdiff[i] = array_press_diff[i]; temp[i] = array_temp[i]; fluidstate1[i] = array_fluidstate1[i];
            fluidstate2[i] = array_fluidstate2[i]; MWdef1[i] = array_MW_def1[i]; MWuser1[i] = array_MW_user1[i]; density1[i] = array_density1[i];
            SG1[i] = array_SG1[i]; compress[i] = array_compress[i]; ratioSH[i] = array_ratioSH[i];
            press_vap1[i] = array_press_vap1[i]; visc1[i] = array_visc1[i]; MWdef2[i] = array_MW_def2[i];
            density2[i] = array_density2[i]; SG2[i] = array_SG2[i]; press_vap2[i] = array_press_vap2[i];visc2[i] = array_visc2[i];

            enthalpy[i] = array_enthalpy_in[i];

            if (dual == "No") {
                if (fluid1 == "Steam(Vapor)") { dtsh_row1_1p[i] = density1[i]; dtsh_row2_1p[i] = MWdef1[i]; dtsh_row3_1p[i] = ratioSH[i] }
                else if (fluid1 == "Water(Liquid)") { dtsh_row1_1p[i] = density1[i]; dtsh_row2_1p[i] = press_vap1[i]; dtsh_row3_1p[i] = visc1[i] }
                else if (fluid1 == "Liquid(Defined)") { if (den_liq1 == "Density") { dtsh_row1_1p[i] = density1[i] } else { dtsh_row1_1p[i] = SG1[i] }; dtsh_row2_1p[i] = press_vap1[i]; dtsh_row3_1p[i] = visc1[i] }
                else if (fluid1 == "Liquid(Custom)") { if (den_liq1 == "Density") { dtsh_row1_1p[i] = density1[i] } else { dtsh_row1_1p[i] = SG1[i] }; dtsh_row2_1p[i] = press_vap1[i]; dtsh_row3_1p[i] = visc1[i] }
                else if (fluid1 == "Gas(Defined)") { dtsh_row1_1p[i] = MWdef1[i]; dtsh_row2_1p[i] = ratioSH[i]; dtsh_row3_1p[i] = compress[i] }
                else if (fluid1 == "Gas(Custom)") { if (den_gas1 == "Density") { dtsh_row1_1p[i] = density1[i] } else if (den_gas1 == "Molecular Weight") { dtsh_row1_1p[i] = MWuser1[i] } else { dtsh_row1_1p[i] = SG1[i] }; dtsh_row2_1p[i] = ratioSH[i]; dtsh_row3_1p[i] = compress[i] }
            } else {
                if (fluidgroup == "Water/Steam") {
                    dtsh_row1_2p1[i] = enthalpy[i]; dtsh_row2_2p1[i] = MWdef1[i]; dtsh_row3_2p1[i] = density1[i]
                    dtsh_row1_2p1[i] = density1[i]; dtsh_row2_2p2[i] = press_vap1[i]; dtsh_row3_2p2[i] = visc1[i]
                } else {
                    if (fluid1 == "Gas(Defined)") { if (den_gas1 == "Density") { dtsh_row1_2p1[i] = density1[i] } else if (den_gas1 == "Molecular Weight") { dtsh_row1_2p1[i] = MWdef1[i] } else { dtsh_row1_2p1[i] = SG1[i] }; dtsh_row2_2p1[i] = ratioSH[i]; dtsh_row3_2p1[i] = compress[i] }
                    else { if (den_gas1 == "Density") { dtsh_row1_2p1[i] = density1[i] } else if (den_gas1 == "Molecular Weight") { dtsh_row1_2p1[i] = MWuser1[i] } else { dtsh_row1_2p1[i] = SG1[i] }; dtsh_row2_2p1[i] = ratioSH[i]; dtsh_row3_2p1[i] = compress[i] }
                    if (fluid2 == "Liquid(Defined)") { if (den_liq2 == "Density") { dtsh_row1_2p2[i] = density2[i] } else { dtsh_row1_2p2[i] = SG2[i] }; dtsh_row2_2p2[i] = press_vap2[i]; dtsh_row3_2p2[i] = visc2[i] }
                    else { if (den_liq2 == "Density") { dtsh_row1_2p2[i] = density2[i] } else { dtsh_row1_2p2[i] = SG2[i] }; dtsh_row2_2p2[i] = press_vap2[i]; dtsh_row3_2p2[i] = visc2[i] }
                }
            }

            quality[i] = array_quality[i]; rated_cap[i] = array_rated_cap[i];
            stroke[i] = array_stroke[i]; noise_1m[i] = array_noise_1m[i]; pipein_vel[i] = array_pipein_vel[i];
            runin_vel[i] = array_runin_vel[i]; bore_vel[i] = array_bore_vel[i]; trim_vel[i] = array_trim_vel[i];
            runout_vel[i] = array_runout_vel[i]; pipeout_vel[i] = array_pipeout_vel[i]; pipein_KE[i] = array_pipein_KE[i];
            runin_KE[i] = array_runin_KE[i]; bore_KE[i] = array_bore_KE[i]; trim_KE[i] = array_trim_KE[i];
            runout_KE[i] = array_runout_KE[i]; pipeout_KE[i] = array_pipeout_KE[i]; pipein_M[i] = array_pipein_M[i];
            runin_M[i] = array_runin_M[i]; bore_M[i] = array_bore_M[i]; runout_M[i] = array_runout_M[i];
            pipeout_M[i] = array_pipeout_M[i]; n63hz[i] = array_63hz[i]; n125hz[i] = array_125hz[i];
            n250hz[i] = array_250hz[i]; n500hz[i] = array_500hz[i]; n1000hz[i] = array_1000hz[i];
            n2000hz[i] = array_2000hz[i]; n4000hz[i] = array_4000hz[i]; n8000hz[i] = array_8000hz[i];
            act_ftcrun[i] = array_act_ftcrun[i]; act_ftcseat[i] = array_act_ftcseat[i]; act_ftlrun[i] = array_act_ftlrun[i];
            act_ftlseat[i] = array_act_ftlseat[i]; act_ftcseat_shutoff[i] = array_act_ftcseat_shutoff[i];
            act_pack_friction[i] = array_act_pack_friction[i]; act_seal_friction[i] = array_act_seal_friction[i];
            act_hydroforce_run[i] = array_act_hydroforce_run[i]; act_hydroforce_seat[i] = array_act_hydroforce_seat[i];
            act_thrustonseat[i] = array_act_thrustonseat[i]; cav_index[i] = array_cav_index[i];
        }
    }

    var cond_data = [];
    for (var i = 0; i < 100; i++) {
        var step = {
            condname: condname[i], flow1: flow1[i], flow2: flow2[i],
            pressin: pressin[i], pressout: pressout[i], pressdiff: pressdiff[i],
            temp: temp[i], fluidstate1: fluidstate1[i], fluidstate2: fluidstate2[i],
            visc1: visc1[i], visc2: visc2[i],

            dtsh_row1_1p: dtsh_row1_1p[i], dtsh_row2_1p: dtsh_row2_1p[i],
            dtsh_row3_1p: dtsh_row3_1p[i], dtsh_row1_2p1: dtsh_row1_2p1[i], dtsh_row2_2p1: dtsh_row2_2p1[i],
            dtsh_row3_2p1: dtsh_row3_2p1[i], dtsh_row1_2p2: dtsh_row1_2p2[i], dtsh_row2_2p2: dtsh_row2_2p2[i],
            dtsh_row3_2p2: dtsh_row3_2p2[i],

            rated_cap: rated_cap[i], stroke: stroke[i],
            noise_1m: noise_1m[i], quality: quality[i],
            enthalpy: enthalpy[i], density1: density1[i], density2: density2[i],
            press_vap2: press_vap2[i], pipein_vel: pipein_vel[i], runin_vel: runin_vel[i],
            bore_vel: bore_vel[i], trim_vel: trim_vel[i], runout_vel: runout_vel[i],
            pipeout_vel: pipeout_vel[i], pipein_KE: pipein_KE[i], runin_KE: runin_KE[i],
            bore_KE: bore_KE[i], trim_KE: trim_KE[i], runout_KE: runout_KE[i],
            pipeout_KE: pipeout_KE[i], pipein_M: pipein_M[i], runin_M: runin_M[i],
            bore_M: bore_M[i], runout_M: runout_M[i], pipeout_M: pipeout_M[i],
            n63hz: n63hz[i], n125hz: n125hz[i], n250hz: n250hz[i],
            n500hz: n500hz[i], n1000hz: n1000hz[i], n2000hz: n2000hz[i],
            n4000hz: n4000hz[i], n8000hz: n8000hz[i], noise_dist: noise_1m[i],
            act_ftcrun: act_ftcrun[i], act_ftcseat: act_ftcseat[i], act_ftlrun: act_ftlrun[i],
            act_ftlseat: act_ftlseat[i], act_ftcseat_shutoff: act_ftcseat_shutoff[i], act_pack_friction: act_pack_friction[i],
            act_seal_friction: act_seal_friction[i], act_hydroforce_run: act_hydroforce_run[i], act_hydroforce_seat: act_hydroforce_seat[i],
            act_thrustonseat: act_thrustonseat[i], cav_index: cav_index[i],
        }
        cond_data.push(step);
    }

    var condsJSON = "";
    condsJSON = JSON.stringify(cond_data)

    return condsJSON
}


//------------Individual Fields JSON--------------------------------------------------------

function docgen_cv_ind_JSON(CPQ_version, number_conds, include_DS, include_SS, include_F2F, include_CC, application, fluid, tag, crit_p, crit_t, dual, fluidgroup, fluid1, fluid2, flow_opt_1, flow_opt_2, den_gas1, den_liq1, den_liq2, massflow_unit,
    volflow_liq_unit, volflow_gas_unit, serv_press_unit, temp_unit, press_diff_unit, vapor_press_unit, density_unit, visc_unit, enthalpy_unit, cap_unit, pipe_in_size, pipe_in_mat, pipe_out_size, pipe_out_mat,
    press_des, temp_des, code_rating, inlet_conn, outlet_conn, body_type, bonnet_type, body_mat, bonnet_mat, bonnet_seal, PB_blank_label_1, PB_blank_field_1,
    PB_blank_label_2, PB_blank_field_2, PB_blank_label_3, PB_blank_field_3,
    valve_model, cont_element, qty_stages, plug_size, plug_type, characteristic, flow_dir, rated_cap, rangeability, full_stroke, seat_leak, packing_type,
    plug_mat, stem_mat, seat_mat, trim_mat, plug_seal_mat, stem_pack_mat, CE_blank_label_1, CE_blank_field_1, act_type, act_model, fail_mode, fail_mech, supply,
    stem_orient, man_over, shutoff_press, ACT_blank_label_1, ACT_blank_field_1, positioner, input_signal, increase_signal,
    posn_feedback, output_signal, filter_reg, limit_switch, solenoid1, solenoid2, vol_tank, junction_box, elect_cert, enclose_cert, stroke_time_mod, stroke_time_trip,
    ACC_blank_label_1, ACC_blank_field_1, ADD_blank_label_1, ADD_blank_field_1, ADD_blank_label_2, ADD_blank_field_2, ADD_blank_label_3, ADD_blank_field_3,
    ADD_blank_label_4, ADD_blank_field_4, ADD_blank_label_5, ADD_blank_field_5, ADD_blank_label_6, ADD_blank_field_6, ADD_blank_label_7, ADD_blank_field_7,
    ADD_blank_label_8, ADD_blank_field_8, ADD_blank_label_9, ADD_blank_field_9, ADD_blank_label_10, ADD_blank_field_10, ADD_blank_label_11, ADD_blank_field_11,
    note_1_std, note_1_custom, note_2_std, note_2_custom, note_3_std, note_3_custom, note_4_std, note_4_custom, note_5_std, note_5_custom, note_6_std, note_6_custom,
    note_7_std, note_7_custom, note_8_std, note_8_custom, note_9_std, note_9_custom, display_KE, display_M, display_noise, display_spectrum, product_category,
    seat_type, Cd_index, Fd_index, Fl_index, xT_index, Kc_index, vel_unit, KE_unit, max_noise, lagging, noise_loc, dim_A, dim_B, dim_C, dim_D, dim_E, dim_F, dim_G, weight, arrow,
    drawingID, drawing_no, drawing_rev, JSON_actSizingInput, JSON_actSizingInput2, JSON_actSizingOutput, act_sup_press_unit, model_grp, display_act_sizing,
    act_spec_note1, act_spec_note2, JSON_doc_gen_STI, NoiseTolBand, schemImageID, include_schem, schem_actuator, schem_positioner, schem_fltr_reg, schem_posn_trans,
    schem_limit_switch, schem_vol_tank, schem_junc_box, schem_vol_bstr, schem_positioner_mat, schem_fltr_reg_mat, schem_posn_trans_mat, schem_limit_switch_mat,
    schem_vol_tank_mat, schem_junc_box_mat, schem_sol_vlv1_mat, schem_sol_vlv2_mat, schem_vol_bstr_mat, schem_act_qty, schem_positioner_qty, schem_fltr_reg_qty, schem_posn_trans_qty,
    schem_limit_switch_qty, schem_vol_tank_qty, schem_junc_box_qty, schem_sol_vlv1_qty, schem_sol_vlv2_qty, schem_vol_bstr_qty, schem_fitting, schem_fitting_mat, schem_act_set_press,
    schem_supplyconn, force_unit, act_req_shutoff, JSON_docgen_ActDS, include_act_FCS, schem_3way_vlv, schem_3way_vlv_mat, schem_3way_vlv_qty, schem_trip_vlv,
    schem_trip_vlv_mat, schem_trip_vlv_qty, bolt_mat, nut_mat,include_nut_bolt_Mat,include_springRange,ds_springRange) {

    var indJSON = ""

    if(include_nut_bolt_Mat=="No"){
        bolt_mat="";
        nut_mat="";
    }

    if(include_springRange=="No" && act_model!="MSD-III" ){
        ds_springRange="";
    }
    

    var actSizIn = JSON.parse(JSON_actSizingInput); var actSizOut = JSON.parse(JSON_actSizingOutput);
    var actSizIn2 = JSON.parse(JSON_actSizingInput2);
    var stiAct = JSON.parse(JSON_doc_gen_STI);
    var ActDS = JSON.parse(JSON_docgen_ActDS);

    var flowunit1 = ""; var flowunit2 = "";

    if (flow_opt_1 == "MassFlow") { flowunit1 = massflow_unit } else if (fluid1 == "Water(Liquid)" || fluid1 == "Liquid(Defined)" || fluid1 == "Liquid(Custom)") { flowunit1 = volflow_liq_unit } else { flowunit1 = volflow_gas_unit }
    if (flow_opt_2 == "MassFlow") { flowunit2 = massflow_unit } else if (fluid2 == "Water(Liquid)" || fluid2 == "Liquid(Defined)" || fluid2 == "Liquid(Custom)") { flowunit2 = volflow_liq_unit } else { flowunit2 = volflow_gas_unit }

    var dtsh_row1_1p_label = ""; var dtsh_row1_1p_unit = ""; var dtsh_row2_1p_label = ""; var dtsh_row2_1p_unit = ""; var dtsh_row3_1p_label = ""; var dtsh_row3_1p_unit = "";
    var dtsh_row1_2p1_label = ""; var dtsh_row1_2p1_unit = ""; var dtsh_row2_2p1_label = ""; var dtsh_row2_2p1_unit = ""; var dtsh_row3_2p1_label = ""; var dtsh_row3_2p1_unit = "";
    var dtsh_row1_2p2_label = ""; var dtsh_row1_2p2_unit = ""; var dtsh_row2_2p2_label = ""; var dtsh_row2_2p2_unit = ""; var dtsh_row3_2p2_label = ""; var dtsh_row3_2p2_unit = "";

    if (dual == "No") {
        if (fluid1 == "Steam(Vapor)") {
            dtsh_row1_1p_label = "Density"; dtsh_row2_1p_label = "Molecular Weight"; dtsh_row3_1p_label = "Ratio Specific Heats (k)";
            dtsh_row1_1p_unit = density_unit; dtsh_row2_1p_unit = "-"; dtsh_row3_1p_unit = "-"
        }
        else if (fluid1 == "Water(Liquid)") {
            dtsh_row1_1p_label = "Density"; dtsh_row2_1p_label = "Vapor Pressure"; dtsh_row3_1p_label = "Viscosity";
            dtsh_row1_1p_unit = density_unit; dtsh_row2_1p_unit = vapor_press_unit; dtsh_row3_1p_unit = visc_unit
        }
        else if (fluid1 == "Liquid(Defined)") {
            if (den_liq1 == "Density") { dtsh_row1_1p_label = "Density" } else { dtsh_row1_1p_label = "Specific Gravity" }; dtsh_row2_1p_label = "Vapor Pressure"; dtsh_row3_1p_label = "Viscosity";
            if (den_liq1 == "Density") { dtsh_row1_1p_unit = density_unit } else { dtsh_row1_1p_unit = "-" }; dtsh_row2_1p_unit = vapor_press_unit; dtsh_row3_1p_unit = visc_unit
        }
        else if (fluid1 == "Liquid(Custom)") {
            if (den_liq1 == "Density") { dtsh_row1_1p_label = "Density" } else { dtsh_row1_1p_label = "Specific Gravity" }; dtsh_row2_1p_label = "Vapor Pressure"; dtsh_row3_1p_label = "Viscosity";
            if (den_liq1 == "Density") { dtsh_row1_1p_unit = density_unit } else { dtsh_row1_1p_unit = "-" }; dtsh_row2_1p_unit = vapor_press_unit; dtsh_row3_1p_unit = visc_unit
        }
        else if (fluid1 == "Gas(Defined)") {
            dtsh_row1_1p_label = "Molecular Weight"; dtsh_row2_1p_label = "Ratio Specific Heats (k)"; dtsh_row3_1p_label = "Compressibility (Z)";
            dtsh_row1_1p_unit = "-"; dtsh_row2_1p_unit = "-"; dtsh_row3_1p_unit = "-"
        }
        else if (fluid1 == "Gas(Custom)") {
            if (den_gas1 == "Density") { dtsh_row1_1p_label = "Density" } else if (den_gas1 == "Molecular Weight") { dtsh_row1_1p_label = "Molecular Weight" } else { dtsh_row1_1p_label = "Specific Gravity" }; dtsh_row2_1p_label = "Ratio Specific Heats (k)"; dtsh_row3_1p_label = "Compressibility (Z)";
            if (den_gas1 == "Density") { dtsh_row1_1p_unit = density_unit } else if (den_gas1 == "Molecular Weight") { dtsh_row1_1p_unit = "-" } else { dtsh_row1_1p_unit = "-" }; dtsh_row2_1p_unit = "-"; dtsh_row3_1p_unit = "-"
        }
    } else {
        if (fluidgroup == "Water/Steam") {
            dtsh_row1_2p1_label = "Enthalpy"; dtsh_row2_2p1_label = "Molecular Weight"; dtsh_row3_2p1_label = "Density";
            dtsh_row1_2p1_unit = enthalpy_unit; dtsh_row2_2p1_unit = "-"; dtsh_row3_2p1_unit = density_unit;
            dtsh_row1_2p2_label = "Density"; dtsh_row2_2p2_label = "Vapor Pressure"; dtsh_row3_2p2_label = "Viscosity";
            dtsh_row1_2p2_unit = density_unit; dtsh_row2_2p2_unit = vapor_press_unit; dtsh_row3_2p2_unit = visc_unit;
        } else {
            if (fluid1 == "Gas(Defined)") {
                if (den_gas1 == "Density") { dtsh_row1_2p1_label = "Density" } else if (den_gas1 == "Molecular Weight") { dtsh_row1_2p1_label = "Molecular Weight" } else { dtsh_row1_2p1_label = "Specific Gravity" }; dtsh_row2_2p1_label = "Ratio Specific Heats (k)"; dtsh_row3_2p1_label = "Compressibility (Z)";
                if (den_gas1 == "Density") { dtsh_row1_2p1_unit = density_unit } else if (den_gas1 == "Molecular Weight") { dtsh_row1_2p1_unit = "-" } else { dtsh_row1_2p1_unit = "-" }; dtsh_row2_2p1_unit = "-"; dtsh_row3_2p1_unit = "-"
            }
            else {
                if (den_gas1 == "Density") { dtsh_row1_2p1_label = "Density" } else if (den_gas1 == "Molecular Weight") { dtsh_row1_2p1_label = "Molecular Weight" } else { dtsh_row1_2p1_label = "Specific Gravity" }; dtsh_row2_2p1_label = "Ratio Specific Heats (k)"; dtsh_row3_2p1_label = "Compressibility (Z)";
                if (den_gas1 == "Density") { dtsh_row1_2p1_unit = density_unit } else if (den_gas1 == "Molecular Weight") { dtsh_row1_2p1_unit = "-" } else { dtsh_row1_2p1_unit = "-" }; dtsh_row2_2p1_unit = "-"; dtsh_row3_2p1_unit = "-"
            }
            if (fluid2 == "Liquid(Defined)") {
                if (den_liq2 == "Density") { dtsh_row1_2p2_label = "Density" } else { dtsh_row1_2p2_label = "Specific Gravity" }; dtsh_row2_2p2_label = "Vapor Pressure"; dtsh_row3_2p2_label = "Viscosity";
                if (den_liq2 == "Density") { dtsh_row1_2p2_unit = density_unit } else { dtsh_row1_2p2_unit = "-" }; dtsh_row2_2p2_unit = vapor_press_unit; dtsh_row3_2p2_unit = visc_unit
            }
            else {
                if (den_liq2 == "Density") { dtsh_row1_2p2_label = "Density" } else { dtsh_row1_2p2_label = "Specific Gravity" }; dtsh_row2_2p2_label = "Vapor Pressure"; dtsh_row3_2p2_label = "Viscosity";
                if (den_liq2 == "Density") { dtsh_row1_2p2_unit = density_unit } else { dtsh_row1_2p2_unit = "-" }; dtsh_row2_2p2_unit = vapor_press_unit; dtsh_row3_2p2_unit = visc_unit
            }
        }
    }


    var note1 = ""; var note2 = ""; var note3 = ""; var note4 = ""; var note5 = ""; var note6 = ""; var note7 = ""; var note8 = ""; var note9 = "";

    if ((note_1_std == "Enter Note" && note_1_custom == "") || note_1_std == "None") { note1 = "" } else if (note_1_std == "Enter Note" && note_1_custom != "") { note1 = note_1_custom } else { note1 = note_1_std }
    if ((note_2_std == "Enter Note" && note_2_custom == "") || note_2_std == "None") { note2 = "" } else if (note_2_std == "Enter Note" && note_2_custom != "") { note2 = note_2_custom } else { note2 = note_2_std }
    if ((note_3_std == "Enter Note" && note_3_custom == "") || note_3_std == "None") { note3 = "" } else if (note_3_std == "Enter Note" && note_3_custom != "") { note3 = note_3_custom } else { note3 = note_3_std }
    if ((note_4_std == "Enter Note" && note_4_custom == "") || note_4_std == "None") { note4 = "" } else if (note_4_std == "Enter Note" && note_4_custom != "") { note4 = note_4_custom } else { note4 = note_4_std }
    if ((note_5_std == "Enter Note" && note_5_custom == "") || note_5_std == "None") { note5 = "" } else if (note_5_std == "Enter Note" && note_5_custom != "") { note5 = note_5_custom } else { note5 = note_5_std }
    if ((note_6_std == "Enter Note" && note_6_custom == "") || note_6_std == "None") { note6 = "" } else if (note_6_std == "Enter Note" && note_6_custom != "") { note6 = note_6_custom } else { note6 = note_6_std }
    if ((note_7_std == "Enter Note" && note_7_custom == "") || note_7_std == "None") { note7 = "" } else if (note_7_std == "Enter Note" && note_7_custom != "") { note7 = note_7_custom } else { note7 = note_7_std }
    if ((note_8_std == "Enter Note" && note_8_custom == "") || note_8_std == "None") { note8 = "" } else if (note_8_std == "Enter Note" && note_8_custom != "") { note8 = note_8_custom } else { note8 = note_8_std }
    if ((note_9_std == "Enter Note" && note_9_custom == "") || note_9_std == "None") { note9 = "" } else if (note_9_std == "Enter Note" && note_9_custom != "") { note9 = note_9_custom } else { note9 = note_9_std }


    var plugweight = actSizIn.plugweight;
    var packingmaterial = actSizIn.packingmaterial;
    var plugseatdia = actSizIn.plugseatdia;
    var stemdia = actSizIn.stemdia;
    var plugassy_length_unit = actSizIn.unitplugassy_length;

    var presssup_max = actSizIn2.presssupmax;
    var presssup_min = actSizIn2.presssupmin;
    var actspring_dir = actSizIn2.springdir;

    /*
    var plugfricmax = Math.round(actSizOut.plugfricmax);  
    var packfricmax = Math.round(actSizOut.packfricmax);
    var req_shutoff_force = Math.round(actSizOut.shutoffthrust); 
    */

    var enviro_cond = stiAct.enviro_cond; var fluid = stiAct.fluid; var svc_type = stiAct.svc_type;
    var stmBoot = stiAct.stmBoot; var act_svc_type = stiAct.act_svc_type; var actFluid = stiAct.actFluid;
    var fltr_reg_siz = stiAct.fltr_reg_siz; var transmtr = stiAct.transmtr; var transmtr_electrc_ratin = stiAct.transmtr_electrc_ratin;
    var limit_switch_elec_ratin = stiAct.limit_switch_elec_ratin;

    var limit_switch_funcn = stiAct.limit_switch_funcn; var limit_switch_styl = stiAct.limit_switch_styl; var solnd_valv = stiAct.solnd_valv;
    var solnd_valv_elec_ratin = stiAct.solnd_valv_elec_ratin; var solnd_valv_enclsr_ratin = stiAct.solnd_valv_enclsr_ratin; var solnd_valv_model = stiAct.solnd_valv_model;
    var junction_box_elec_ratin = stiAct.junction_box_elec_ratin; var junction_box_enclsr_ratin = stiAct.junction_box_enclsr_ratin;
    var fitting = stiAct.fitting; var fitting_mat = stiAct.fitting_mat; var paint_spec = stiAct.paint_spec;
    var check_valve_size = stiAct.check_valve_size; var check_valve_mat = stiAct.check_valve_mat; var three_way_valve_qty = stiAct.three_way_valve_qty;

    var three_way_valve_mat = stiAct.three_way_valve_mat; var vol_boost_qty = stiAct.vol_boost_qty; var vol_boost_size = stiAct.vol_boost_size;
    var vol_boost_mat = stiAct.vol_boost_mat; var vol_tank_size = stiAct.vol_tank_size; var vol_tank_certi = stiAct.vol_tank_certi;
    var vol_tank_mat = stiAct.vol_tank_mat;


    //===============================Actuator Datasheet Variables====================================================================================

    var ds_act_include = ActDS.ds_act_include;
    var force_unit = ActDS.force_unit; var valve_model = ActDS.valve_model; var shutoff_press = ActDS.shutoff_press;
    var req_ftlrunning = ActDS.req_ftlrunning; var req_ftlseat = ActDS.req_ftlseat; var req_ftcrunning = ActDS.req_ftcrunning;
    var req_ftcseat = ActDS.req_ftcseat; var req_shutoff_force = ActDS.req_shutoff_force; var req_springpreload = ActDS.req_springpreload;
    var req_springcompload = ActDS.req_springcompload; var req_springrate = ActDS.req_springrate; var avl_ftlrunning = ActDS.avl_ftlrunning;
    var avl_ftlseat = ActDS.avl_ftlseat; var avl_ftcrunning = ActDS.avl_ftcrunning; var avl_ftcseat = ActDS.avl_ftcseat;
    var avl_shutoff_force = ActDS.avl_shutoff_force; var avl_springpreload = ActDS.avl_springpreload; var avl_springcompload = ActDS.avl_springcompload;
    var avl_springrate = ActDS.avl_springrate; var safety_margin = ActDS.safety_margin; var act_enviro_cond = ActDS.act_enviro_cond;
    var ds_act_dsgn_temp = ActDS.ds_act_dsgn_temp; var posn_elec_rat = ActDS.posn_elec_rat; var posn_enc_rat = ActDS.posn_enc_rat;
    var ds_atex_req = ActDS.ds_atex_req; var ds_ped_req = ActDS.ds_ped_req; var act_type = ActDS.act_type;
    var act_svc_type = ActDS.act_svc_type; var act_siz = ActDS.act_siz; var act_model = ActDS.act_model;
    var act_stroke = ActDS.act_stroke; var act_fail_mechsm = ActDS.act_fail_mechsm; var act_man_over = ActDS.act_man_over;
    var ds_stm_at_valve_close = ActDS.ds_stm_at_valve_close; var act_stem_orient = ActDS.act_stem_orient; var ds_end_cap_mat = ActDS.ds_end_cap_mat;
    var ds_cylinder_mat = ActDS.ds_cylinder_mat; var act_stmBoot = ActDS.act_stmBoot; var act_air_fail_mode = ActDS.act_air_fail_mode;
    var stroke_time_mod = ActDS.stroke_time_mod; var stroke_time_trip = ActDS.stroke_time_trip; var act_feedFluid = ActDS.act_feedFluid;
    var act_supplyPr = ActDS.act_supplyPr; var ds_air_conn = ActDS.ds_air_conn; var ds_elec_conn = ActDS.ds_elec_conn;



    var act_stem_supplr = ActDS.act_stem_supplr; var ds_yoke_mat = ActDS.ds_yoke_mat; var act_bntActConn = ActDS.act_bntActConn;
    var ds_stm_projection = ActDS.ds_stm_projection; var act_stmConn = ActDS.act_stmConn; var posn = ActDS.posn;
    var posn_inlet_signl = ActDS.posn_inlet_signl; var valve_char = ActDS.valve_char; var posn_commun = ActDS.posn_commun;
    var posn_incrse_signl = ActDS.posn_incrse_signl; var ds_posnr_seperate_IP_transducer = ActDS.ds_posnr_seperate_IP_transducer;
    var posn_mat = ActDS.posn_mat;
    var ds_posnr_snap_acting_func = ActDS.ds_posnr_snap_acting_func;
    var ds_posnr_diagnos_feature = ActDS.ds_posnr_diagnos_feature;
    var plugfricmax = ActDS.plugfricmax;
    var packfricmax = ActDS.packfricmax; var plugweight = ActDS.plugweight; var packingmaterial = ActDS.packingmaterial;
    var ds_air_lockup_size = ActDS.ds_air_lockup_size; var ds_air_lockup_set = ActDS.ds_air_lockup_set; var ds_air_lockup_mat = ActDS.ds_air_lockup_mat;
    var three_way_valve_mat = ActDS.three_way_valve_mat; var vb_siz = ActDS.vb_siz; var vb_mat = ActDS.vb_mat;
    var ds_vol_boost_manuf = ActDS.ds_vol_boost_manuf; var ds_derivative_boost_size = ActDS.ds_derivative_boost_size;
    var ds_derivative_boost_mat = ActDS.ds_derivative_boost_mat;
    var ds_derivative_unit_size = ActDS.ds_derivative_unit_size;
    var ds_derivative_unit_mat = ActDS.ds_derivative_unit_mat; var ds_snubber = ActDS.ds_snubber;
    var ds_snubber_mat = ActDS.ds_snubber_mat; var ds_cs_device = ActDS.ds_cs_device; var ds_cs_device_mat = ActDS.ds_cs_device_mat;
    var fltReg = ActDS.fltReg; var fltReg_conn_siz = ActDS.fltReg_conn_siz; var ds_fltr_reg_set = ActDS.ds_fltr_reg_set;
    var xmtr_model = ActDS.xmtr_model; var xmtr_elec_rat = ActDS.xmtr_elec_rat; var lmsw_styl = ActDS.lmsw_styl;
    var ds_limit_switch_contact_typ = ActDS.ds_limit_switch_contact_typ; var lmsw_model = ActDS.lmsw_model;
    var lmsw_funcn = ActDS.lmsw_funcn;
    var lmsw_elec_rat = ActDS.lmsw_elec_rat; var solnd_valv = ActDS.solnd_valv; var solnd_model = ActDS.solnd_model;



    var ds_solnd_valv_size = ActDS.ds_solnd_valv_size; var solnd_volt = ActDS.solnd_volt; var solnd_elec_rat = ActDS.solnd_elec_rat;
    var solnd_enc_rat = ActDS.solnd_enc_rat; var ds_solnd_valv_way = ActDS.ds_solnd_valv_way; var ds_solnd_valv_type = ActDS.ds_solnd_valv_type;
    var ds_solnd_valv_mat = ActDS.ds_solnd_valv_mat; var solnd_power = ActDS.solnd_power; var jbox_model = ActDS.jbox_model;
    var ds_junc_box_model = ActDS.ds_junc_box_model; var ds_junc_box_mat = ActDS.ds_junc_box_mat; var jbox_elec_rat = ActDS.jbox_elec_rat;
    var jbox_enc_rat = ActDS.jbox_enc_rat; var ds_tubing_mat = ActDS.ds_tubing_mat; var ds_tubing_manuf = ActDS.ds_tubing_manuf;
    var ds_tubing_size = ActDS.ds_tubing_size; var tube_fit_mat = ActDS.tube_fit_mat; var tube_fit_manf = ActDS.tube_fit_manf;
    var paint_spec = ActDS.paint_spec; var voltnk_vol = ActDS.voltnk_vol; var voltnk_cert = ActDS.voltnk_cert;
    var voltnk_mat = ActDS.voltnk_mat; var ds_vol_tank_safety_valv = ActDS.ds_vol_tank_safety_valv; var ds_vol_tank_filter = ActDS.ds_vol_tank_filter;
    var ds_vol_tank_mount = ActDS.ds_vol_tank_mount; var voltnk_siz = ActDS.voltnk_siz; var ds_vol_tank_supplr = ActDS.ds_vol_tank_supplr;
    var ds_vol_tank_gauge = ActDS.ds_vol_tank_gauge; var ds_vol_tank_exhaust_valv = ActDS.ds_vol_tank_exhaust_valv; var chkvl_siz = ActDS.chkvl_siz;
    var chkvl_mat = ActDS.chkvl_mat; var act_spec_note1 = ActDS.act_spec_note1; var act_spec_note2 = ActDS.act_spec_note2;



    //=============================================================================================================================================





    var schemImageID_check = schemImageID.substring(0, 1)
    var schemImageID_begin = "SCV_Type"
    if (schemImageID_check == "T") { schemImageID = schemImageID_begin.concat(schemImageID.substring(5, schemImageID.length - 2)) } else { schemImageID = schemImageID }

    var indobject = {
        CPQ_version: CPQ_version, number_conds: number_conds, include_DS: include_DS, include_SS: include_SS, include_F2F: include_F2F,
        include_CC: include_CC, application: application, fluid: fluid, tag: tag, crit_p: crit_p,
        crit_t: crit_t, flowunit1: flowunit1, flowunit2: flowunit2,

        dtsh_row1_1p_label: dtsh_row1_1p_label, dtsh_row1_1p_unit: dtsh_row1_1p_unit, dtsh_row2_1p_label: dtsh_row2_1p_label,
        dtsh_row2_1p_unit: dtsh_row2_1p_unit, dtsh_row3_1p_label: dtsh_row3_1p_label, dtsh_row3_1p_unit: dtsh_row3_1p_unit,
        dtsh_row1_2p1_label: dtsh_row1_2p1_label, dtsh_row1_2p1_unit: dtsh_row1_2p1_unit, dtsh_row2_2p1_label: dtsh_row2_2p1_label,
        dtsh_row2_2p1_unit: dtsh_row2_2p1_unit, dtsh_row3_2p1_label: dtsh_row3_2p1_label, dtsh_row3_2p1_unit: dtsh_row3_2p1_unit,
        dtsh_row1_2p2_label: dtsh_row1_2p2_label, dtsh_row1_2p2_unit: dtsh_row1_2p2_unit, dtsh_row2_2p2_label: dtsh_row2_2p2_label,
        dtsh_row2_2p2_unit: dtsh_row2_2p2_unit, dtsh_row3_2p2_label: dtsh_row3_2p2_label, dtsh_row3_2p2_unit: dtsh_row3_2p2_unit,

        dual: dual, fluidgroup: fluidgroup, fluid1: fluid1, fluid2: fluid2, flow_opt_1: flow_opt_1,
        flow_opt_2: flow_opt_2, den_gas1: den_gas1, den_liq1: den_liq1, den_liq2: den_liq2, massflow_unit: massflow_unit,
        volflow_liq_unit: volflow_liq_unit, volflow_gas_unit: volflow_gas_unit, serv_press_unit: serv_press_unit, temp_unit: temp_unit, press_diff_unit: press_diff_unit,
        density_unit: density_unit, visc_unit: visc_unit, enthalpy_unit: enthalpy_unit, cap_unit: cap_unit, pipe_in_size: pipe_in_size,
        pipe_in_mat: pipe_in_mat, pipe_out_size: pipe_out_size, pipe_out_mat: pipe_out_mat, press_des: press_des, temp_des: temp_des,
        code_rating: code_rating, inlet_conn: inlet_conn, outlet_conn: outlet_conn, body_type: body_type, bonnet_type: bonnet_type,
        body_mat: body_mat, bonnet_mat: bonnet_mat, bonnet_seal: bonnet_seal, valve_model: valve_model, cont_element: cont_element,
        qty_stages: qty_stages, plug_size: plug_size, plug_type: plug_type, characteristic: characteristic, flow_dir: flow_dir,
        rated_cap: rated_cap, rangeability: rangeability, full_stroke: full_stroke, seat_leak: seat_leak, packing_type: packing_type,
        plug_mat: plug_mat, stem_mat: stem_mat, seat_mat: seat_mat, trim_mat: trim_mat, plug_seal_mat: plug_seal_mat,
        stem_pack_mat: stem_pack_mat, act_type: act_type, act_model: act_model, fail_mode: fail_mode, fail_mech: fail_mech,
        supply: supply, stem_orient: stem_orient, man_over: man_over, shutoff_press: shutoff_press, positioner: positioner,
        input_signal: input_signal, increase_signal: increase_signal, posn_feedback: posn_feedback, output_signal: output_signal, filter_reg: filter_reg,
        limit_switch: limit_switch, solenoid1: solenoid1, solenoid2: solenoid2, vol_tank: vol_tank, junction_box: junction_box,
        elect_cert: elect_cert, enclose_cert: enclose_cert, stroke_time_mod: stroke_time_mod, stroke_time_trip: stroke_time_trip,

        PB_blank_label_1: PB_blank_label_1, PB_blank_field_1: PB_blank_field_1, PB_blank_label_2: PB_blank_label_2, PB_blank_field_2: PB_blank_field_2,
        PB_blank_label_3: PB_blank_label_3, PB_blank_field_3: PB_blank_field_3, CE_blank_label_1: CE_blank_label_1, CE_blank_field_1: CE_blank_field_1,
        ACT_blank_label_1: ACT_blank_label_1, ACT_blank_field_1: ACT_blank_field_1, ACC_blank_label_1: ACC_blank_label_1, ACC_blank_field_1: ACC_blank_field_1,
        ADD_blank_label_1: ADD_blank_label_1, ADD_blank_field_1: ADD_blank_field_1, ADD_blank_label_2: ADD_blank_label_2, ADD_blank_field_2: ADD_blank_field_2,
        ADD_blank_label_3: ADD_blank_label_3, ADD_blank_field_3: ADD_blank_field_3, ADD_blank_label_4: ADD_blank_label_4, ADD_blank_field_4: ADD_blank_field_4,
        ADD_blank_label_5: ADD_blank_label_5, ADD_blank_field_5: ADD_blank_field_5, ADD_blank_label_6: ADD_blank_label_6, ADD_blank_field_6: ADD_blank_field_6,
        ADD_blank_label_7: ADD_blank_label_7, ADD_blank_field_7: ADD_blank_field_7, ADD_blank_label_8: ADD_blank_label_8, ADD_blank_field_8: ADD_blank_field_8,
        ADD_blank_label_9: ADD_blank_label_9, ADD_blank_field_9: ADD_blank_field_9, ADD_blank_label_10: ADD_blank_label_10, ADD_blank_field_10: ADD_blank_field_10,
        ADD_blank_label_11: ADD_blank_label_11, ADD_blank_field_11: ADD_blank_field_11,

        note1: note1, note2: note2, note3: note3, note4: note4, note5: note5,
        note6: note6, note7: note7, note8: note8, note9: note9,

        display_KE: display_KE, display_M: display_M, display_noise: display_noise, display_spectrum: display_spectrum, product_category: product_category,
        seat_type: seat_type, Cd_index: Cd_index, Fd_index: Fd_index, Fl_index: Fl_index, xT_index: xT_index,
        Kc_index: Kc_index, vel_unit: vel_unit, KE_unit: KE_unit, max_noise: max_noise, lagging: lagging,
        noise_loc: noise_loc, dim_A: dim_A, dim_B: dim_B, dim_C: dim_C, dim_D: dim_D,
        dim_E: dim_E, dim_F: dim_F, dim_G: dim_G, weight: weight, arrow: arrow, drawingID: drawingID, drawing_no: drawing_no,
        drawing_rev: drawing_rev, plugweight: plugweight, packingmaterial: packingmaterial, plugfricmax: plugfricmax, packfricmax: packfricmax,
        plugseatdia: plugseatdia, stemdia: stemdia, presssup_max: presssup_max, presssup_min: presssup_min,
        req_shutoff_force: req_shutoff_force, actspring_dir: actspring_dir, act_sup_press_unit: act_sup_press_unit,
        plugassy_length_unit: plugassy_length_unit, model_grp: model_grp, display_act_sizing: display_act_sizing,
        act_spec_note1: act_spec_note1, act_spec_note2: act_spec_note2,
        enviro_cond: enviro_cond,
        fluid: fluid, svc_type: svc_type, stmBoot: stmBoot,
        act_svc_type: act_svc_type, actFluid: actFluid, fltr_reg_siz: fltr_reg_siz,
        transmtr: transmtr,
        transmtr_electrc_ratin: transmtr_electrc_ratin,
        limit_switch_elec_ratin: limit_switch_elec_ratin, limit_switch_funcn: limit_switch_funcn,
        limit_switch_styl: limit_switch_styl, solnd_valv: solnd_valv, solnd_valv_elec_ratin: solnd_valv_elec_ratin,
        solnd_valv_enclsr_ratin: solnd_valv_enclsr_ratin, solnd_valv_model: solnd_valv_model,

        junction_box_elec_ratin: junction_box_elec_ratin, junction_box_enclsr_ratin: junction_box_enclsr_ratin,
        fitting: fitting, fitting_mat: fitting_mat, paint_spec: paint_spec, check_valve_size: check_valve_size, check_valve_mat: check_valve_mat,
        three_way_valve_qty: three_way_valve_qty, three_way_valve_mat: three_way_valve_mat, vol_boost_qty: vol_boost_qty, vol_boost_size: vol_boost_size,
        vol_boost_mat: vol_boost_mat, vol_tank_size: vol_tank_size, vol_tank_certi: vol_tank_certi, vol_tank_mat: vol_tank_mat,
        NoiseTolBand: NoiseTolBand,
        schemImageID: schemImageID, include_schem: include_schem, schem_actuator: schem_actuator,
        schem_positioner: schem_positioner, schem_fltr_reg: schem_fltr_reg, schem_posn_trans: schem_posn_trans,
        schem_limit_switch: schem_limit_switch, schem_vol_tank: schem_vol_tank, schem_junc_box: schem_junc_box,
        schem_vol_bstr: schem_vol_bstr, schem_positioner_mat: schem_positioner_mat, schem_fltr_reg_mat: schem_fltr_reg_mat,
        schem_posn_trans_mat: schem_posn_trans_mat, schem_limit_switch_mat: schem_limit_switch_mat, schem_vol_tank_mat: schem_vol_tank_mat,
        schem_junc_box_mat: schem_junc_box_mat, schem_sol_vlv1_mat: schem_sol_vlv1_mat, schem_sol_vlv2_mat: schem_sol_vlv2_mat,
        schem_vol_bstr_mat: schem_vol_bstr_mat, schem_act_qty: schem_act_qty, schem_positioner_qty: schem_positioner_qty,
        schem_fltr_reg_qty: schem_fltr_reg_qty, schem_posn_trans_qty: schem_posn_trans_qty, schem_limit_switch_qty: schem_limit_switch_qty,
        schem_vol_tank_qty: schem_vol_tank_qty, schem_junc_box_qty: schem_junc_box_qty, schem_sol_vlv1_qty: schem_sol_vlv1_qty,
        schem_sol_vlv2_qty: schem_sol_vlv2_qty, schem_vol_bstr_qty: schem_vol_bstr_qty, schem_fitting: schem_fitting,
        schem_fitting_mat: schem_fitting_mat, schem_act_set_press: schem_act_set_press, schem_supplyconn: schem_supplyconn,
        force_unit: force_unit, act_req_shutoff: act_req_shutoff, include_act_FCS: include_act_FCS,
        schem_3way_vlv: schem_3way_vlv, schem_3way_vlv_mat: schem_3way_vlv_mat, schem_3way_vlv_qty: schem_3way_vlv_qty,
        schem_trip_vlv: schem_trip_vlv, schem_trip_vlv_mat: schem_trip_vlv_mat, schem_trip_vlv_qty: schem_trip_vlv_qty,
        bolt_mat: bolt_mat, nut_mat: nut_mat,include_nut_bolt_Mat:include_nut_bolt_Mat,ds_springRange:ds_springRange,include_springRange:include_springRange,

        //-----------------------ActDS output list -------------------------------------------------------------------------------------
        ds_act_include: ds_act_include, force_unit: force_unit, valve_model: valve_model, shutoff_press: shutoff_press,
        req_ftlrunning: req_ftlrunning, req_ftlseat: req_ftlseat, req_ftcrunning: req_ftcrunning,
        req_ftcseat: req_ftcseat, req_shutoff_force: req_shutoff_force, req_springpreload: req_springpreload,
        req_springcompload: req_springcompload, req_springrate: req_springrate, avl_ftlrunning: avl_ftlrunning,
        avl_ftlseat: avl_ftlseat, avl_ftcrunning: avl_ftcrunning, avl_ftcseat: avl_ftcseat,
        avl_shutoff_force: avl_shutoff_force, avl_springpreload: avl_springpreload, avl_springcompload: avl_springcompload,
        avl_springrate: avl_springrate, safety_margin: safety_margin, act_enviro_cond: act_enviro_cond,
        ds_act_dsgn_temp: ds_act_dsgn_temp, posn_elec_rat: posn_elec_rat, posn_enc_rat: posn_enc_rat,
        ds_atex_req: ds_atex_req, ds_ped_req: ds_ped_req, act_type: act_type,
        act_svc_type: act_svc_type, act_siz: act_siz, act_model: act_model,
        act_stroke: act_stroke, act_fail_mechsm: act_fail_mechsm, act_man_over: act_man_over,
        ds_stm_at_valve_close: ds_stm_at_valve_close, act_stem_orient: act_stem_orient, ds_end_cap_mat: ds_end_cap_mat,
        ds_cylinder_mat: ds_cylinder_mat, act_stmBoot: act_stmBoot, act_air_fail_mode: act_air_fail_mode,
        stroke_time_mod: stroke_time_mod, stroke_time_trip: stroke_time_trip, act_feedFluid: act_feedFluid,
        act_supplyPr: act_supplyPr, ds_air_conn: ds_air_conn, ds_elec_conn: ds_elec_conn,



        act_stem_supplr: act_stem_supplr, ds_yoke_mat: ds_yoke_mat, act_bntActConn: act_bntActConn,
        ds_stm_projection: ds_stm_projection, act_stmConn: act_stmConn, posn: posn,
        posn_inlet_signl: posn_inlet_signl, valve_char: valve_char, posn_commun: posn_commun,
        posn_incrse_signl: posn_incrse_signl, ds_posnr_seperate_IP_transducer: ds_posnr_seperate_IP_transducer, posn_mat: posn_mat,
        ds_posnr_snap_acting_func: ds_posnr_snap_acting_func, ds_posnr_diagnos_feature: ds_posnr_diagnos_feature, plugfricmax: plugfricmax,
        packfricmax: packfricmax, plugweight: plugweight, packingmaterial: packingmaterial,
        ds_air_lockup_size: ds_air_lockup_size, ds_air_lockup_set: ds_air_lockup_set, ds_air_lockup_mat: ds_air_lockup_mat,
        three_way_valve_mat: three_way_valve_mat, vb_siz: vb_siz, vb_mat: vb_mat,
        ds_vol_boost_manuf: ds_vol_boost_manuf, ds_derivative_boost_size: ds_derivative_boost_size, ds_derivative_boost_mat: ds_derivative_boost_mat,
        ds_derivative_unit_size: ds_derivative_unit_size, ds_derivative_unit_mat: ds_derivative_unit_mat, ds_snubber: ds_snubber,
        ds_snubber_mat: ds_snubber_mat, ds_cs_device: ds_cs_device, ds_cs_device_mat: ds_cs_device_mat,
        fltReg: fltReg, fltReg_conn_siz: fltReg_conn_siz, ds_fltr_reg_set: ds_fltr_reg_set,
        xmtr_model: xmtr_model, xmtr_elec_rat: xmtr_elec_rat, lmsw_styl: lmsw_styl,
        ds_limit_switch_contact_typ: ds_limit_switch_contact_typ, lmsw_model: lmsw_model, lmsw_funcn: lmsw_funcn,
        lmsw_elec_rat: lmsw_elec_rat, solnd_valv: solnd_valv, solnd_model: solnd_model,



        ds_solnd_valv_size: ds_solnd_valv_size, solnd_volt: solnd_volt, solnd_elec_rat: solnd_elec_rat,
        solnd_enc_rat: solnd_enc_rat, ds_solnd_valv_way: ds_solnd_valv_way, ds_solnd_valv_type: ds_solnd_valv_type,
        ds_solnd_valv_mat: ds_solnd_valv_mat, solnd_power: solnd_power, jbox_model: jbox_model,
        ds_junc_box_model: ds_junc_box_model, ds_junc_box_mat: ds_junc_box_mat, jbox_elec_rat: jbox_elec_rat,
        jbox_enc_rat: jbox_enc_rat, ds_tubing_mat: ds_tubing_mat, ds_tubing_manuf: ds_tubing_manuf,
        ds_tubing_size: ds_tubing_size, tube_fit_mat: tube_fit_mat, tube_fit_manf: tube_fit_manf,
        paint_spec: paint_spec, voltnk_vol: voltnk_vol, voltnk_cert: voltnk_cert,
        voltnk_mat: voltnk_mat, ds_vol_tank_safety_valv: ds_vol_tank_safety_valv, ds_vol_tank_filter: ds_vol_tank_filter,
        ds_vol_tank_mount: ds_vol_tank_mount, voltnk_siz: voltnk_siz, ds_vol_tank_supplr: ds_vol_tank_supplr,
        ds_vol_tank_gauge: ds_vol_tank_gauge, ds_vol_tank_exhaust_valv: ds_vol_tank_exhaust_valv, chkvl_siz: chkvl_siz,
        chkvl_mat: chkvl_mat, act_spec_note1: act_spec_note1, act_spec_note2: act_spec_note2,


        //------------------------------------------------------------------------------------------------------------






    }

    indJSON = JSON.stringify(indobject)
    return indJSON
}
//------------------------------------------------------------------------------------------


function ds_inputSignal(accType, act_svcTyp, accSignal, accComm) {

    let accSignalForDatasheet=accSignal;

    try {

        if (accType !== "Manual" && accType !== "None" && act_svcTyp !== "On/Off") {

            if (accComm === "HART" || accComm === "HART_AD" || accComm === "HART_HC" || accComm === "HART_PD") {
                accSignalForDatasheet = accSignal + ", HART";

            } else if (accComm === "Fieldbus_AD" || accComm === "Fieldbus_FD" || accComm === "Fieldbus_PD") {
                accSignalForDatasheet = "Digital - FF";

            } else if (accComm === "Profibus") {
                accSignalForDatasheet = "Digital - PF";
            }

        } else {
            accSignalForDatasheet = "N/A";
        }

        return accSignalForDatasheet;



    } catch (error) {

        errorAlert(error);

        return accSignalForDatasheet;

    }


}

//-------------------------------------------------------------------

function getLengthNameWarning(array_stringLength, apply_requirements, number_conditions) {

    let stringLength = [];
    let stringLengthWarningMessage = "";

    if (apply_requirements === "Apply Requirements") {

        for (let i = 0; i < number_conditions; i++) {

            stringLength[i] = array_stringLength[i];

            if (array_stringLength[i] > 17) {
                stringLengthWarningMessage += `(${i + 1})`;
            }

        }
    }

    // const result = {
    //     stringLength: stringLength,
    //     stringLengthWarningMessage: stringLengthWarningMessage
    // };

    // return JSON.stringify(result);

    return stringLengthWarningMessage
}


//-----------------------------------------------------------------------------------------