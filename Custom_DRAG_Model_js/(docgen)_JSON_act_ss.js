//last update: 2024-03-28

function act_getDisplayedConditions(JSONoutput) { const obj = JSON.parse(JSONoutput); return Array.isArray(obj.Conds) ? obj.Conds.length : 0; }


//---EXTRACT PLUG FORCES FOR ALL CONDITIONS------------------------------------

function act_ss_ftcseat(JSONoutput, cond_num) { var Obj = JSON.parse(JSONoutput); var result = Obj.Conds[cond_num - 1].closeonseat; return result }
function act_ss_ftcrun(JSONoutput, cond_num) { var Obj = JSON.parse(JSONoutput); var result = Obj.Conds[cond_num - 1].runningclose; return result }
function act_ss_ftlseat(JSONoutput, cond_num) { var Obj = JSON.parse(JSONoutput); var result = Obj.Conds[cond_num - 1].liftoffseat; return result }
function act_ss_ftlrun(JSONoutput, cond_num) { var Obj = JSON.parse(JSONoutput); var result = Obj.Conds[cond_num - 1].runningopen; return result }
function act_ss_pack_friction(JSONoutput, cond_num) { var Obj = JSON.parse(JSONoutput); var result = Obj.Conds[cond_num - 1].packfrictionload; return result }
function act_ss_seal_friction(JSONoutput, cond_num) { var Obj = JSON.parse(JSONoutput); var result = Obj.Conds[cond_num - 1].sealfrictionload; return result }
function act_ss_hydroforce_run(JSONoutput, cond_num) { var Obj = JSON.parse(JSONoutput); var result = Obj.Conds[cond_num - 1].hydforcerun; return result }
function act_ss_hydroforce_seat(JSONoutput, cond_num) { var Obj = JSON.parse(JSONoutput); var result = Obj.Conds[cond_num - 1].hydforceseat; return result }

function act_ss_ftcshutoff(JSONoutput) { var Obj = JSON.parse(JSONoutput); var result = Obj.shutoffthrust; return result }

function act_ss_margin_closed(apply_req, avl_ftcrunning, avl_ftcseat, req_ftcrunning, req_ftcseat, springInstalledLoadSeated) {

	var sf_margin_close = 1
	if (apply_req == "Apply Requirements") {
		var SM_close_running = Math.abs(avl_ftcrunning / req_ftcrunning);
		var SM_close_seat = Math.abs(avl_ftcseat / req_ftcseat);

		//	`${roundNumber((availableForce / 0.8 + springInstalledLoadSeated) / Math.max(ftcr_max, ftcs_max) * 100, 0)}%` sf_margin_close=`${Math.round(Math.abs(Math.max(SM_close_running,SM_close_seat))*100)}%`;
	}
	else sf_margin_close = "-"

	return sf_margin_close

}
function act_ss_margin_open(apply_req, avl_ftlrunning, avl_ftlseat, req_ftlrunning, req_ftlseat, springLoadFullOpen) {

	var sf_margin_open = 1
	if (apply_req == "Apply Requirements") {
		var SM_open_running = Math.abs(avl_ftlrunning / req_ftlrunning);
		var SM_open_seat = Math.abs(avl_ftlseat / req_ftlseat); sf_margin_open = `${Math.round(Math.abs(Math.max(SM_open_running, SM_open_seat)) * 100)}%`;
	}
	else sf_margin_open = "-"

	return sf_margin_open
}



function act_ss_margin_shutoff(apply_req, avl_shutoff_force, req_shutoff_force) {

	var sf_margin_shutoff = 1
	if (apply_req == "Apply Requirements") {

		var SM_shutOff = `${Math.round(Math.abs(avl_shutoff_force / req_shutoff_force) * 100)}%`; sf_margin_shutoff = SM_shutOff

	}

	else sf_margin_shutoff = "-"

	return sf_margin_shutoff

}

function act_ss_margin_is_ok(margin) {
	//this is linked to document fragments for displaying appropriate text, incl. translations.
	if (typeof margin === "number") {
		return (convertToNumber(margin) > 100) ? 1 : 0
	} else {
		//if margin is "-" (setting: 'Quick Configurationp)
		return 1
	}

}

//------------------------------------------------------------
//----ACTUATOR FORCE CALCULATION CONDS JSON-------------------

function docgen_actForceCalc_conds_JSON(apply_req, number_conditions, array_cond_name, array_press_in, array_press_out, array_act_ftcrun, array_act_ftcseat,
	array_act_ftcseatshut, array_act_ftlrun, array_act_ftlseat, array_act_pack_friction, array_act_seal_friction, array_act_hydroforce_run, array_act_hydroforce_seat, array_act_thrustseat) {

	let condname = [];
	let pressin = [];
	let pressout = [];
	let act_ftcrun = [];
	let act_ftcseat = [];
	let act_ftcseat_shutoff = [];
	let act_ftlrun = [];
	let act_ftlseat = [];
	let act_pack_friction = [];
	let act_seal_friction = [];
	let act_hydroforce_run = [];
	let act_hydroforce_seat = [];
	let act_trustseat = [];

	const documentCondLimit = 100

	for (let i = 0; i < documentCondLimit; i++) {
		condname[i] = "";
		pressin[i] = "";
		pressout[i] = "";
		act_ftcrun[i] = "";
		act_ftcseat[i] = "";
		act_ftcseat_shutoff[i] = "";
		act_ftlrun[i] = "";
		act_ftlseat[i] = "";
		act_pack_friction[i] = "";
		act_seal_friction[i] = "";
		act_hydroforce_run[i] = "";
		act_hydroforce_seat[i] = "";
		act_trustseat[i] = "";
	}

	if (apply_req == "Apply Requirements") {

		for (let i = 0; i < number_conditions; i++) {
			condname[i] = array_cond_name[i];
			pressin[i] = array_press_in[i];
			pressout[i] = array_press_out[i];
			act_ftcrun[i] = array_act_ftcrun[i];
			act_ftcseat[i] = array_act_ftcseat[i];
			act_ftcseat_shutoff[i] = array_act_ftcseatshut[i];
			act_ftlrun[i] = array_act_ftlrun[i];
			act_ftlseat[i] = array_act_ftlseat[i];
			act_pack_friction[i] = array_act_pack_friction[i];
			act_seal_friction[i] = array_act_seal_friction[i];
			act_hydroforce_run[i] = array_act_hydroforce_run[i];
			act_hydroforce_seat[i] = array_act_hydroforce_seat[i];
			act_trustseat[i] = array_act_thrustseat[i];
		}
	}

	let cond_data = [];
	for (let i = 0; i < documentCondLimit; i++) {
		let step = {
			condname: condname[i],
			pressin: pressin[i],
			pressout: pressout[i],
			act_ftcrun: act_ftcrun[i],
			act_ftcseat: act_ftcseat[i],
			act_ftlrun: act_ftlrun[i],
			act_ftlseat: act_ftlseat[i],
			act_ftcseat_shutoff: act_ftcseat_shutoff[i],
			act_pack_friction: act_pack_friction[i],
			act_seal_friction: act_seal_friction[i],
			act_hydroforce_run: act_hydroforce_run[i],
			act_hydroforce_seat: act_hydroforce_seat[i],
			act_trustseat: act_trustseat[i],
		};
		cond_data.push(step);
	}

	let condsJSON = "";
	condsJSON = JSON.stringify(cond_data)

	return condsJSON
}

//-----------------------------------------------------------------------------------------
//----ACTUATOR FORCE CALCULATION IND JSON-------------------

function docgen_actForceCalc_ind_JSON(
	number_conds,
	unit_dia,
	unit_length,
	unit_area,
	unit_volume,
	unit_force,
	unit_spring_rate,
	unit_press,
	unit_act_sup_press,
	plug_type,
	flow_dir,
	plug_seal_mat,
	stem_pack_mat,
	plug_seat_dia,
	stem_dia,
	seat_leak,
	fail_mode,
	fail_mechanism,
	sup_press_max,
	sup_press_min,
	act_model,
	act_req_shutoff,
	act_thrust_area,
	act_spring_dir,
	act_margin_open,
	act_margin_closed,
	act_margin_shutoff,
	act_margin_check_open,
	act_margin_check_closed,
	act_margin_check_shutoff,
	act_force_spring_open,
	act_force_spring_seated,
	unit_area_index,
	unit_act_sup_press_index,
	unit_force_index,
	unit_plug_weight,
	plug_weight,
	full_stroke,
    unit_shutoffPress,
    shutoffPress

) {

	//below fragment display logic and value formatting comes form DS402 sheet. 
	//associated integer values are possible choices indexed from 1.


	const isDiaphragm = act_model.toLowerCase().includes("msd") ? true : false
	const hasSpring = fail_mechanism.toLowerCase().includes("volume") ? false : true
	const isFailClosed = fail_mode.toLowerCase().includes("close") ? true : false

	const {
		fragModForceHeader, fragModForceField1, fragModForceField2, actModForceField1, actModForceField2
	} = docgen_act_ss_applyFormatting_modulatingForce(isDiaphragm, hasSpring, isFailClosed, act_force_spring_open, act_force_spring_seated, act_thrust_area, sup_press_min, unit_force_index, unit_act_sup_press_index, unit_area_index)


	const {
		fragThrustHeader, fragThrustField1, actThrustField1
	} = docgen_act_ss_applyFormatting_thrust(isDiaphragm, isFailClosed, act_force_spring_seated, act_thrust_area, sup_press_min, unit_force_index, unit_act_sup_press_index, unit_area_index)

	var check_area = roundDyn(unitConvert("area", act_thrust_area, unit_area_index, 3))	// checking conversion
	const outputObj = {
		number_conds,
		unit_dia,
		unit_length,
		unit_area,
		unit_volume,
		unit_force,
		unit_spring_rate,
		unit_press,
		unit_act_sup_press,
		plug_type,
		flow_dir,
		plug_seal_mat,
		stem_pack_mat,
		plug_seat_dia: roundDyn(plug_seat_dia),
		stem_dia,
		seat_leak,
		fail_mode,
		fail_mechanism,
		sup_press_max,
		sup_press_min,
		act_model,
		act_req_shutoff,
		act_thrust_area,
		act_spring_dir,
		act_margin_open,
		act_margin_closed,
		act_margin_shutoff,
		act_margin_check_open,
		act_margin_check_closed,
		act_margin_check_shutoff,
		act_force_spring_open,
		act_force_spring_seated,
		frag_mod_force_header: fragModForceHeader,
		frag_mod_force_field1: fragModForceField1,
		frag_mod_force_field2: fragModForceField2,
		act_mod_force_field1: actModForceField1,
		act_mod_force_field2: actModForceField2,
		frag_thrust_header: fragThrustHeader,
		frag_thrust_field1: fragThrustField1,
		act_thrust_field1: actThrustField1,
		check_area,
		unit_area_index,
		unit_act_sup_press_index,
		unit_force_index,
		unit_plug_weight,
		plug_weight: roundDyn(plug_weight),
		full_stroke,
		unit_shutoffPress,
		shutoffPress

	};

	var outputJSON = JSON.stringify(outputObj)
	return outputJSON;
}

/**
 * Helper function to apply formating rules and logic for displaying the correct fragments.
 * Based on DS402.
 * 
 * @param {Boolean} isDiaphragm 
 * @param {Boolean} hasSpring 
 * @param {Boolean} isFailClosed 
 * @param {Number} act_force_spring_open 
 * @param {Number} act_force_spring_seated 
 * @param {Number} act_thrust_area 
 * @param {Number} sup_press_min 
 * @returns 
 */
function docgen_act_ss_applyFormatting_modulatingForce(isDiaphragm, hasSpring, isFailClosed, act_force_spring_open, act_force_spring_seated, act_thrust_area, sup_press_min, unit_force_index, unit_act_sup_press_index, unit_area_index) {

	let fragModForceHeader
	let fragModForceField1
	let fragModForceField2
	let actModForceField1
	let actModForceField2

	//act_thrust_area is in "in2"
	//sup_press_min is in user selected unit
	// forces are in user selected unit act_force_spring_seated=unitConvert("force", act_force_spring_seated,unit_force_index,20) 					// converted into lbf act_force_spring_open=unitConvert("force", act_force_spring_open,unit_force_index,20) 						// converted into lbf sup_press_min=unitConvert("pressure", sup_press_min,unit_act_sup_press_index,54)							// converted into psiA act_thrust_area=unitConvert("area", act_thrust_area,unit_area_index,3)										// converted into in2


	//header
	fragModForceHeader = hasSpring ? 1 : 2

	//field 1
	if (!hasSpring) {
		fragModForceField1 = 1
		actModForceField1 = roundSf(act_thrust_area * sup_press_min * 0.8, 4)
	} else {
		fragModForceField1 = 2
		let lowerLimit, upperLimit
		if (isDiaphragm && isFailClosed) {
			lowerLimit = roundSf(Math.min(Math.abs(act_force_spring_open), Math.abs(act_force_spring_seated)), 5)
			upperLimit = roundSf(Math.max(Math.abs(act_force_spring_open), Math.abs(act_force_spring_seated)), 5)
		} else {
			lowerLimit = roundSf(act_thrust_area * sup_press_min - Math.abs(act_force_spring_seated), 4)
			upperLimit = roundSf(act_thrust_area * sup_press_min + Math.abs(act_force_spring_open), 4)
		} lowerLimit = roundDyn(unitConvert("force", lowerLimit, 20, unit_force_index))
		upperLimit = roundDyn(unitConvert("force", upperLimit, 20, unit_force_index))
		actModForceField1 = `${lowerLimit} ~ ${upperLimit}`
	}

	//field 2
	if (!hasSpring) {
		fragModForceField2 = 1
		actModForceField2 = actModForceField1
	} else {
		fragModForceField1 = 2
		let lowerLimit, upperLimit
		if (isDiaphragm && isFailClosed) {
			lowerLimit = roundSf(Math.min(Math.abs(act_force_spring_open), Math.abs(act_force_spring_seated)), 5)
			upperLimit = roundSf(Math.max(Math.abs(act_force_spring_open), Math.abs(act_force_spring_seated)), 5)
		} else {
			lowerLimit = roundSf(act_thrust_area * sup_press_min - Math.abs(act_force_spring_open), 4)
			upperLimit = roundSf(act_thrust_area * sup_press_min + Math.abs(act_force_spring_seated), 4)
		} lowerLimit = roundDyn(unitConvert("force", lowerLimit, 20, unit_force_index))
		upperLimit = roundDyn(unitConvert("force", upperLimit, 20, unit_force_index))
		actModForceField2 = `${lowerLimit} ~ ${upperLimit}`
	}

	return { fragModForceHeader, fragModForceField1, fragModForceField2, actModForceField1, actModForceField2 }

}

/**
 * Helper function to apply formating rules and logic for displaying the correct fragments.
 * Based on DS402.
 * 
 * @param {Boolean} isDiaphragm 
 * @param {Boolean} isFailClosed 
 * @param {Number} act_force_spring_seated 
 * @param {Number} act_thrust_area 
 * @param {Number} sup_press_min 
 * @returns 
 */
function docgen_act_ss_applyFormatting_thrust(isDiaphragm, isFailClosed, act_force_spring_seated, act_thrust_area, sup_press_min, unit_force_index, unit_act_sup_press_index, unit_area_index) {

	//act_thrust_area is in "in2"
	//sup_press_min is in user selected unit
	// forces are in user selected unit act_force_spring_seated=unitConvert("force", act_force_spring_seated,unit_force_index,20) 		// converted into lbf sup_press_min=unitConvert("pressure", sup_press_min,unit_act_sup_press_index,54)				// converted into psiA act_thrust_area=unitConvert("area", act_thrust_area,unit_area_index,3)							// converted into in2


	let fragThrustHeader = isDiaphragm ? (isFailClosed ? 1 : 2) : 3
	let fragThrustField1 = 1
	let actThrustField1 = (isDiaphragm && isFailClosed) ? Math.abs(act_force_spring_seated) : roundDyn(act_thrust_area * sup_press_min - Math.abs(act_force_spring_seated))
	actThrustField1 = roundDyn(unitConvert("force", actThrustField1, 20, unit_force_index))

	return { fragThrustHeader, fragThrustField1, actThrustField1 }
}


function act_forceSpringLoadOpen(actinputJSON, actreqoutputJSON, valveinputJSON, unitForceNameDisp) {

	var actinputObj = JSON.parse(actinputJSON)
	var actreqoutputObj = JSON.parse(actreqoutputJSON)
	var valveinputObj = JSON.parse(valveinputJSON)

	var springDirection = actinputObj.springdir;
	var springLoadInstalled = actreqoutputObj.springpreload	//lbf
	var springRate = actreqoutputObj.springrate				//lbf/in
	var valveStroke = valveinputObj.plugstroke //in*1000 valveStroke=valveStroke/1000							//in


	var output = 10000;
	if (springDirection.toLowerCase().includes("no spring")) { output = 0 }
	else if (springDirection.toLowerCase().includes("close")) { output = springLoadInstalled + valveStroke * springRate }
	else if (springDirection.toLowerCase().includes("open")) { output = (-1) * springLoadInstalled }

	output = roundDyn(unitConvert("force", output, 20, unitForceNameDisp))

	/*
	var reqout_JSON=""
	var reqout_Object={springdir:springdir,springpreload:springpreload,springrate:springrate,valveStroke:valveStroke,unitForceNameDisp:unitForceNameDisp} reqout_JSON=JSON.stringify(reqout_Object)
	*/
	return output
}



function act_forceSpringLoadSeated(actinputJSON, actreqoutputJSON, valveinputJSON, unitForceNameDisp) {

	var actinputObj = JSON.parse(actinputJSON)
	var actreqoutputObj = JSON.parse(actreqoutputJSON)
	var valveinputObj = JSON.parse(valveinputJSON)

	var springDirection = actinputObj.springdir;
	var springLoadInstalled = actreqoutputObj.springpreload	//lbf
	var springRate = actreqoutputObj.springrate				//lbf/in
	var valveStroke = valveinputObj.plugstroke //in*1000 valveStroke=valveStroke/1000							//in


	var output = 10000;

	if (springDirection.toLowerCase().includes("no spring")) { output = 0 }
	else if (springDirection.toLowerCase().includes("close")) { output = springLoadInstalled }
	else if (springDirection.toLowerCase().includes("open")) { output = (-1) * springLoadInstalled - valveStroke * springRate }

	output = roundDyn(unitConvert("force", output, 20, unitForceNameDisp))

	return output

}