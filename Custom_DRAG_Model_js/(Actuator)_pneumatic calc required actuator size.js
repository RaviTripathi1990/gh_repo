//-----------------REQUIRED ACTUATOR THRUST AND AREA-----------------------------------------------------------------------------------
function reqactsize(apply_req, actType, inputJSON, vdinJSON, actsizeoutJSON, actinputJSON) {
	try {
	var inputObj = JSON.parse(inputJSON)
	var vdinObj = JSON.parse(vdinJSON)
	var actsizeoutObj = JSON.parse(actsizeoutJSON)
	var actinputObj = JSON.parse(actinputJSON)

	var unit_pressserv = inputObj.press_UnitIndex; var unit_press_act = inputObj.unitpressact;
	var unitweight = inputObj.unitweight;
	var model = vdinObj.model; var flowdir = vdinObj.flowdir; var seatleak = vdinObj.seatleak;
	var plugtype = vdinObj.plugtype; var plugseatdia = vdinObj.plugseatdia; var plugsealdia = vdinObj.plugsealdia;
	var plugstepdia = vdinObj.plugstepdia; var plugweight = vdinObj.plugweight; var plugstroke = vdinObj.plugstroke;
	var stemdia = vdinObj.stemdia; var plugsealtype = vdinObj.plugSealMaterial; var plugseallength = vdinObj.plugseallength;
	var plugsealcof = vdinObj.plugsealcof; var packingtype = vdinObj.packingtype; var packinglength = vdinObj.packinglength;
	var packingmaterial = vdinObj.packingMaterial; var packingcof = vdinObj.packingcof; var unitplugassy_length = vdinObj.unitplugassy_length;
	var unitplugassy_weight = vdinObj.unitplugassy_weight; var unitbodyassy_length = vdinObj.unitbodyassy_length;
	var seattype = vdinObj.seattype;
	var stemMat = vdinObj.stemMat;

	var pli = actsizeoutObj.pli; var shutoffthrust = actsizeoutObj.shutoffthrust;
	var ftlrunning = actsizeoutObj.ftlrunning; var ftlseat = actsizeoutObj.ftlseat;
	var ftcrunning = actsizeoutObj.ftcrunning; var ftcseat = actsizeoutObj.ftcseat;
	var thrusttoseat = actsizeoutObj.thrusttoseat;		//var ftlseathunt = actsizeoutObj.ftlseathunt;

	// [NIMA] ADDED DATE: 08-17-2023
	var sealfrictionload = actsizeoutObj.Conds[0].sealfrictionload;
	var packfricmax = actsizeoutObj.packfricmax;
	var springpreload = actsizeoutObj.springpreload;
	var Pu = actsizeoutObj.Conds[0].Pu;
	var Po = actsizeoutObj.Conds[0].Po;

	var press_sup_max = actinputObj.presssupmax; var press_sup_min = actinputObj.presssupmin; var press_set_min = actinputObj.presssetmin; var sizing_opt = actinputObj.sizingopt;
	var press_shut_in = actinputObj.pressshutin; var press_shut_out = actinputObj.pressshutout; var safefac_opt = actinputObj.safefacopt;
	var safetyfactor = actinputObj.safetyfactor; var acttype = actinputObj.acttype; var actmodel = actinputObj.actmodel;
	var actareain2 = actinputObj.actareain2; var actaction = actinputObj.actaction; var actstroke = actinputObj.actstroke;
	var failsprings = actinputObj.failsprings; var springdir = actinputObj.springdir; var springdef = actinputObj.springdef;
	var springpack = actinputObj.springpack; var springinstload = actinputObj.springinstload; var springrate = actinputObj.springrate;
	var springP1 = actinputObj.springP1; var springP2 = actinputObj.springP2; var unit_act_length = actinputObj.unit_act_length;
	var unit_act_press = actinputObj.unit_act_press; var unit_act_force = actinputObj.unit_act_force; var unit_act_rate = actinputObj.unit_act_rate;
	var actinvolin3 = actinputObj.actinvolin3; var actoutvolin3 = actinputObj.actoutvolin3; var actSetPress = actinputObj.actSetPress;
	var VT_size = actinputObj.vtsize;
	var Trip_presssetpoint = actinputObj.tripvsetpoint;
	var reqmodstk_beforetrip = actinputObj.reqmodstkbeforetrip;
	var reqfailstk_aftertrip = actinputObj.reqfailstkaftertrip;

	var pack_fric = []
	var seal_fric = []
	var hyd_run = []
	var hyd_seat = [] 	// NIMA M. ADDED DATE: 2023-08-17
	var packMax = 0
	var sealMax = 0
	var hydrunMax = -1000000
	var hydrunMin = 1000000
	var numconds = inputObj.numCond
	var avail_pli = []
	for (var i = 0; i < numconds + 1; i++) {
		pack_fric[i] = actsizeoutObj.Conds[i].packfrictionload
		seal_fric[i] = actsizeoutObj.Conds[i].sealfrictionload
		hyd_run[i] = actsizeoutObj.Conds[i].hydforcerun
		hyd_seat[i] = actsizeoutObj.Conds[i].hydforceseat
		if (pack_fric[i] > packMax) { packMax = pack_fric[i] }
		if (seal_fric[i] > sealMax) { sealMax = seal_fric[i] }
		if (hyd_run[i] > hydrunMax) { hydrunMax = hyd_run[i] }
		if (hyd_run[i] < hydrunMin) { hydrunMin = hyd_run[i] }
		avail_pli[i] = 0
	}

	//unitplugassy_weight = "lb"
	var unit_pluglength_index = 0
	var unit_plugweight_index = 0
	var unit_bodylength_index = 0
	var unit_actpress_index = 0
	var unit_actforce_index = 0
	var unit_actlength_index = 0
	var unit_springrate_index = 0
	var plugsealmat = "";
	
	press_shut_in = unitConvert("pressure", press_shut_in, unit_press_act, 53)				// shutoff in pressure in psiG
	press_shut_out = unitConvert("pressure", press_shut_out, unit_press_act, 53)			// shutoff out pressure in psiG
	if (unitplugassy_weight == null) unitplugassy_weight = "lb"
	if (unitplugassy_length == null) unitplugassy_length = "in"

	if (actType == "Pneumatic") {

		if (unitplugassy_length == "mm") { unit_pluglength_index = 33 } else if (unitplugassy_length == "cm") { unit_pluglength_index = 36 } else { unit_pluglength_index = 34 }
		if (unitbodyassy_length == "mm") { unit_bodylength_index = 33 } else if (unitbodyassy_length == "cm") { unit_bodylength_index = 36 } else { unit_bodylength_index = 34 }
		if (unitplugassy_weight == "kg") { unit_plugweight_index = 104 } else if (unitplugassy_weight == "lb") { unit_plugweight_index = 105 } else { unit_plugweight_index = 105 }
		if (unit_act_press == "kg/cm2") { unit_actpress_index = 70 } else if (unit_act_press == "psi") { unit_actpress_index = 68 }
		if (unit_act_force == "N") { unit_actforce_index = 19 } else if (unit_act_force == "lbf") { unit_actforce_index = 20 }
		if (unit_act_length == "mm") { unit_actlength_index = 33 } else if (unit_act_length == "cm") { unit_actlength_index = 36 } else { unit_actlength_index = 34 }
		if (unit_act_rate == "N/mm") { unit_springrate_index = 79 } else if (unit_act_rate == "lbf/in") { unit_springrate_index = 80 }

		plugseatdia = unitConvert("length", plugseatdia, unit_pluglength_index, 34)		// plug seat dia in inches	
		stemdia = unitConvert("length", stemdia, unit_pluglength_index, 34)				// dimension in inches	

		if (plugtype == "Balanced" || plugtype == "Balanced (Alligator Style)") { plugtype = "Balanced" }
		if (plugtype == "Unbalanced" || plugtype == "Unbalanced (Meter Style)") { plugtype = "Unbalanced" }
		if (plugtype == "Pressurized (Recirc)" || plugtype == "Pressurized (Static Ring)" || plugtype == "Pressurized (Dynamic Ring)") { plugtype = "Pressurized" }
		if (plugsealtype == "GRAPH-LOCK NUC" || plugsealtype == "316/GRAPHITE") { plugsealmat = "Graphite" } else { plugsealmat = "Teflon" }
		if (packingmaterial == "GF/TF" || packingmaterial == "GF/PTFE" || packingmaterial == "VIRGIN TEFLON" || packingmaterial == "TFM") { packingmaterial = "Teflon" } else { packingmaterial = "Graphite" }

		if (sizing_opt == "User Defined Shutoff Pressure") {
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

			plugsealdia = unitConvert("length", plugsealdia, unit_pluglength_index, 34)		// dimension in inches	
			plugstepdia = unitConvert("length", plugstepdia, unit_pluglength_index, 34)		// dimension in inches	
			plugweight = unitConvert("weight", plugweight, unit_plugweight_index, 105)		// weight in lbs
			// check Plug Weight Unit Conversion

			//plugweight = unitConvert("weight",plugweight,unitweight,105)			// weight in lbs
			// check Plug Weight Unit Conversion

			packinglength = unitConvert("length", packinglength, unit_bodylength_index, 34)	// dimension in inches	
			plugseallength = unitConvert("length", plugseallength, unit_pluglength_index, 34)	// dimension in inches	
			plugseatarea = (Math.PI / 4) * Math.pow(plugseatdia, 2)
			plugsealarea = (Math.PI / 4) * Math.pow(plugsealdia, 2)
			stemarea = (Math.PI / 4) * Math.pow(stemdia, 2)
			plugsteparea = (Math.PI / 4) * Math.pow(plugstepdia, 2)

			if (press_shut_in > 0) {
				press_shut_in = unitConvert("pressure", press_shut_in, unit_pressserv, 54)				// shutoff in pressure in psiG
				press_shut_out = unitConvert("pressure", press_shut_out, unit_pressserv, 54)			// shutoff out pressure in psiG
				if (plugtype == "Pressurized") { seal_friction_load = 1.3 * Math.PI * plugsealdia * plugsealcof * plugseallength * Math.abs((press_shut_in - press_shut_out) / 2) }
				if (plugtype == "Unbalanced") { seal_friction_load = 0 }
				if (plugtype == "Balanced") {
					if (plugsealmat == "Teflon") { seal_friction_load = 1.3 * Math.PI * plugsealdia * plugsealcof * plugseallength * Math.abs((press_shut_in - press_shut_out) / 2) }
					if (plugsealmat == "Graphite") { seal_friction_load = 1.3 * Math.PI * plugsealdia * plugsealcof * plugseallength * (graphoil / 2) }
				}
			} else { seal_friction_load = 0 }

			if (press_shut_in > 0) {
				if (flowdir == "Flow to Close (OTP)") { if (plugtype == "Unbalanced") { p_cav = press_shut_in } else { p_cav = press_shut_out } }
				else if (flowdir == "Flow to Open (UTP)") { if (plugtype == "Unbalanced") { p_cav = press_shut_out } else { p_cav = press_shut_in } }
				if (packingmaterial == "Teflon") { pack_friction_load = Math.max(100, 1.3 * Math.PI * stemdia * packingcof * packinglength * p_cav / 2) }
				if (packingmaterial == "Graphite") { pack_friction_load = Math.max(100, 1.3 * Math.PI * stemdia * packingcof * packinglength * (2250 + Math.max(0, p_cav - 2250) * 750 / 1750)) }
			} else { pack_friction_load = 0 }

			if (press_shut_in > 0) {
				switch (flowdir) {
					case "Flow to Close (OTP)": if (plugtype == "Balanced") { hydforceseat = (press_shut_out - press_shut_in) * plugsealarea + (press_shut_in - press_shut_out) * plugseatarea - press_shut_out * stemarea }
					else if (plugtype == "Pressurized") { hydforceseat = 0.1 * (press_shut_out - press_shut_in) * plugsealarea + 0.1 * (press_shut_in - press_shut_out) * plugseatarea - press_shut_out * stemarea }
					else { hydforceseat = press_shut_in * (plugseatarea - stemarea) - press_shut_out * plugseatarea }; break;
					case "Flow to Open (UTP)": hydforceseat = (press_shut_in - press_shut_out) * plugsealarea + (press_shut_out - press_shut_in) * plugseatarea - press_shut_in * stemarea; break;
				}
			} else { hydforceseat = 0 }

			if (press_shut_in > 0) {
				switch (flowdir) {
					case "Flow to Close (OTP)": if (plugtype == "Balanced") { hydforcerun = (press_shut_out - press_shut_in) * plugsealarea + (press_shut_in - press_shut_out) * plugsteparea - press_shut_out * stemarea }
					else if (plugtype == "Pressurized") { hydforcerun = 0.1 * (press_shut_out - press_shut_in) * plugsealarea + 0.1 * (press_shut_in - press_shut_out) * plugsteparea - press_shut_out * stemarea }
					else { hydforcerun = press_shut_in * (plugsteparea - stemarea) - press_shut_out * stemarea }; break;
					case "Flow to Open (UTP)": hydforcerun = (press_shut_in - press_shut_out) * plugsealarea + (press_shut_out - press_shut_in) * plugsteparea - press_shut_in * stemarea; break;
				}
			} else { hydforcerun = 0 }

			

			shutoffthrust = Math.PI * plugseatdia * pli
		}	

		//----------ADJUST FOR SAFETY FACTOR-----------------------

		if (safefac_opt == "Yes") {
			shutoffthrust = shutoffthrust // F63 DS402 
			ftcseat = ftcseat
			ftcrunning = (safetyfactor + 100) / 100 * ftcrunning
			ftlseat = ftlseat
			ftlrunning = (safetyfactor + 100) / 100 * ftlrunning
			thrusttoseat = ftcseat - shutoffthrust
		}

		//-----------DEFINE DEFAULT SPRING THRUSTS (AS APPLICABLE)---------------------

		var springpreload = 0
		var springcompload = 0

		if (failsprings == "Yes") {
			if (springdef == "Pressure") {
				if (actmodel == "MSD-III") { unit_actpress_index = 68 }
				//				springP1 = unitConvert("pressure drop", springP1, unit_actpress_index, 68)					// convert to psi
				//				springP2 = unitConvert("pressure drop", springP2, unit_actpress_index, 68)					// convert to psi
				springpreload = (springP1) * actareain2
				springcompload = (springP2) * actareain2
				springrate = (springcompload - springpreload) / (actstroke * 1000 / 1000)
			} else {
				//				springpreload = unitConvert("force", springinstload, unit_actforce_index, 20)				// convert to lbf
				//				springrate = unitConvert("spring rate", springrate, unit_springrate_index, 80)				// convert to lbf/in
				springcompload = springpreload + springrate * (actstroke * 1000 / 1000)
			}
		}

		//-----------ESTIMATE MIN REQUIRED ACTUATOR SIZE-------------------

		var reqactarea_ftcseat = 0
		var reqactarea_ftcrunning = 0
		var reqactarea_ftlseat = 0
		var reqactarea_ftlrunning = 0
		var reqactarea_shutoff = 0
		var reqactarea = 0

		press_sup_min = unitConvert("pressure", press_sup_min, unit_press_act, 54)			// supply press in psiG
		press_sup_max = unitConvert("pressure", press_sup_max, unit_press_act, 54)			// supply press in psiG
		press_set_min = unitConvert("pressure", press_set_min, unit_press_act, 54)			// supply press in psiG

		if (actmodel == "MSD-III") { press_sup_max = press_set_min }
		//else if(press_sup_max > 100){ press_sup_max = 100 }

		//-----------DEFINE WARNINGS for Max Supply Pressrue (press_sup_max) for sizing of the actuator -------------------------------

		var check_suppressmax = 1					// 0 if not acceptable, 1 if acceptable
		var warn_presssupmax = ""

		if (press_sup_max > 100.1) { check_suppressmax = 0 }
		if (actmodel == "MSD-III") { actaction = "Single" }

		if (check_suppressmax == 0) { warn_presssupmax = "Exceeds the recommended supply pressure for sizing of the actuator." }


		if (failsprings == "Yes") {
			if (actaction == "Single") {
				if (actmodel == "MSD-III"){		//Added by Aravind
					if (springdir == "Open") {
						reqactarea_ftlrunning = (Math.abs(ftlrunning) / (springP1))
						reqactarea_ftlseat = (Math.abs(ftlseat) / (springP1))
						reqactarea_ftcseat = (thrusttoseat / (press_set_min - springP2))
					} else {
						reqactarea_ftcseat=(thrusttoseat/springP1) 
						reqactarea_ftlrunning=(Math.abs(ftlrunning)/(press_sup_min-springP2)) 
						reqactarea_ftlseat=(Math.abs(ftlseat)/(press_sup_min-springP2))						
					}
				} else {
					if (springdir == "Open") {
						springpreload = springpreload - springrate * ((actstroke * 1000 - plugstroke * 1000) / 1000)
						reqactarea_ftcseat = (springcompload + Math.max(0, ftcseat * (-1))) / (press_sup_min)
						reqactarea_ftcrunning = (springpreload + Math.max(0, ftcrunning * (-1))) / (press_sup_min)
						reqactarea_shutoff = (springcompload + Math.max(0, thrusttoseat * (-1))) / (press_sup_max)
					} else {
						springcompload = springcompload - springrate * ((actstroke * 1000 - plugstroke * 1000) / 1000)
						reqactarea_ftlseat = (Math.max(0, ftlseat) + springpreload) / (press_sup_min)
						reqactarea_ftlrunning = (Math.max(0, ftlrunning) + springcompload) / (press_sup_min)
					}
				}
			} else {
				if (springdir == "Open") {
					springpreload = springpreload - springrate * ((actstroke * 1000 - plugstroke * 1000) / 1000)
					reqactarea_ftcseat = (springcompload + Math.max(0, ftcseat * (-1))) / (press_sup_min * 0.8)
					reqactarea_ftcrunning = (springpreload + Math.max(0, ftcrunning * (-1))) / (press_sup_min * 0.8)
					reqactarea_ftlseat = (Math.max(0, ftlseat) - springcompload) / (press_sup_min * 0.8)
					reqactarea_ftlrunning = (Math.max(0, ftlrunning) - springpreload) / (press_sup_min * 0.8)
					reqactarea_shutoff = (springcompload + Math.max(0, thrusttoseat * (-1))) / (press_sup_max)
				} else {
					springcompload = springcompload - springrate * ((actstroke * 1000 - plugstroke * 1000) / 1000)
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

		//-----------EVALUATE ACTUAL ACTUATOR THRUST----------------

		availactforce_ftcseat = 0
		availactforce_ftcrunning = 0
		availactforce_ftlseat = 0
		availactforce_ftlrunning = 0
		availactforce_shutoff = 0

		if (failsprings == "Yes") {
			if (actaction == "Single") {
				if (springdir == "Open") {
					availactforce_ftcseat = (-press_sup_min * actareain2) + springcompload
					availactforce_ftcrunning = (-press_sup_min * actareain2) + springpreload
					availactforce_ftlseat = springcompload
					availactforce_ftlrunning = springpreload
					availactforce_shutoff = (press_sup_max * actareain2) - springcompload
				} else {
					availactforce_ftcseat = -springpreload
					availactforce_ftcrunning = -springcompload					
					availactforce_ftlseat = (press_sup_min * actareain2) - springpreload
					availactforce_ftlrunning = (press_sup_min * actareain2) - springcompload
					availactforce_shutoff = springpreload
				}
			} else {
				if (springdir == "Open") {
					availactforce_ftcseat = (-press_sup_min * 0.8 * actareain2) + springcompload
					availactforce_ftcrunning = (-press_sup_min * 0.8 * actareain2) + springpreload
					availactforce_ftlseat = (press_sup_min * 0.8 * actareain2) + springcompload
					availactforce_ftlrunning = (press_sup_min * 0.8 * actareain2) + springpreload
					availactforce_shutoff = (press_sup_max * actareain2) - springcompload
				} else {
					availactforce_ftcseat = (-press_sup_min * 0.8 * actareain2) + springpreload
					availactforce_ftcrunning = (-press_sup_min * 0.8 * actareain2) + springcompload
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
		if (availactforce_shutoff > Math.max(0, shutoffthrust + ftcseat * (-1))) { check_shutoff = 1 }
		if (check_ftcseat == 1 && check_ftcrunning == 1 && check_ftlseat == 1 && check_ftlrunning == 1 && check_shutoff == 1) { check_actsize = 1 }

		//added manually to bypass the checking for MSD-III
		if (actmodel == "MSD-III") { check_actsize = 1; check_ftcseat = 1; check_ftcrunning = 1; check_ftlseat = 1; check_ftlrunning = 1; check_shutoff = 1 }

		//----------RESOLUTION----------------------------------------
		// NIMA/ARAVINDA: UPDATE REVISE 8/22/2023 PER DS402

		var Vi = actinvolin3
		var Vo = actoutvolin3
		var A = actareain2
		var AT = 0

		if (actmodel == "CCI" && failsprings == "No") { AT = 1 }
		else if (actmodel == "CCI" && failsprings == "Yes") { AT = 2 }
		else if (actmodel == "MSD-III") { AT = 3 }
		else if (actmodel == "SCV" && failsprings == "No") { AT = 4 }
		else if (actmodel == "SCV" && failsprings == "Yes") { AT = 5 }
		else if (actmodel == "HE" && failsprings == "No") { AT = 6 }
		else if (actmodel == "HE" && failsprings == "Yes") { AT = 7 }
		else if (actmodel == "SP" && failsprings == "No") { AT = 8 }
		else if (actmodel == "SP" && failsprings == "Yes") { AT = 9 }

		//alert ("actmodel is"+actmodel)	
		//alert ("AT is"+AT)	

		var ASM = 0
		if (springdir == "Open") { ASM = 2 }
		else if (springdir == "Close") { ASM = 1 }

		var FSI = springpreload
		var K = springrate
		var Stk = plugstroke
		var Fst = packMax + sealMax
		var Fdyn = Fst / 1.3
		var Ps = unitConvert("pressure", press_sup_max, 54, 53)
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

		// NIMA: Revised Resolution section per DS-402 | date: 8/22/2023
		for (var i = 0; i < 11; i++) {
			SP = i * 10 / 100
			L1 = Vi / A
			if (ASM == 2)
				L1 = L1 + Stk * (1 - SP)
			else
				L1 = L1 + Stk * SP
			L2 = Vo / A
			if (ASM == 2)
				L2 = L2 - Stk * (1 - SP)
			else
				L2 = L2 - Stk * SP
			for (var j = 1; j <= 10; j++) {
				if (j == 1) { Pso = 0; Psa = 1 }
				else {
					if (AT == 3) {
						Pso = 14.7
						if (ASM == 1) {
							Psa = (Pso * A + hydrunMax + FSI + (K * Stk * SP) + Fst) / A;
							Pso = (Psa * A - hydrunMin - FSI - (K * Stk * SP) - Fst) / A
						} else {
							Psa = (Pso * A - hydrunMin + FSI + (K * Stk * (1 - SP)) + Fst) / A;
							Pso = (Psa * A + hydrunMax - FSI - (K * Stk * (1 - SP)) - Fst) / A
						}
					} else {
						Psa = Ps * (2 / 3);
						Pso = (Psa * A + hydrunMax - FSI - (K * Stk * (1 - SP)) - Fst) / A
					}
				}
			}
			Res = (Fst - Fdyn)
			if (AT == 3){
				//Res = Res /( ( 1.4 * A * ( ( Psa / L1 + 0 ) + K ) ) * Stk )
				Res = Res / ((1.4 * A * (Psa / L1 + 0) + K) * Stk)
			} else {
				Res = Res / ((1.4 * A * ((Psa / L1 + Pso / L2) + K)) * Stk)
			}
			if (Res > ResMax) { ResMax = Res; SPMax = SP } //;	alert("L1:"+L1);	alert("L2:"+L2) }
		}
		ResMax = roundDyn(ResMax * 100)
		SPMax = SPMax * 100

		//----------------Resolution Warning-----------------------

		// DS402 Logic: =IF('DS101'!F41=1,IF(MAXA(F114:F115)>0.011,"Max Resolution for Teflon is 1.1%","Resolution is Acceptable"),IF(MAXA(F114:F115)>0.022,"Max Resolution for Grafoil is 2.2%","Resolution is Acceptable"))
		//alert('ResMax:' +ResMax)
		// CAUTION - Actuator resolution exceeds recommended maximum.  (Max should < 1.1% for teflon and < 2.2% for graphoil.)

		var warn_resolution = ""

		//alert('packingmaterial:' +packingmaterial)
		if (packingmaterial == "Teflon") {
			if (ResMax > 1.1) {
				warn_resolution = "Actuator resolution exceeds recommended maximum (Max Resolution for Teflon is 1.1%)."
			} else {
				warn_resolution = "Resolution is Acceptable."
			}
		} else if (packingmaterial == "Graphite") {
			if (ResMax > 2.2) {
				warn_resolution = "Actuator resolution exceeds recommended maximum (Max Resolution for Grafoil is 2.2%)."
			} else {
				warn_resolution = "Resolution is Acceptable."
			}
		} else {
			warn_resolution = "Undefined Packing Material."
		}

		//-----------OPENING HUNTING %-----------------------------
		/*
		var hunting = 0
		var hunting_warn = ""
		if(failsprings == "Yes"){
			hunting =  roundDyn(ftlseathunt / springrate / plugstroke * 100)
		} else {
			hunting = 0
		}
		if(hunting > 17.0){hunting_warn = "Unacceptable hunting!"}
		*/

		//-----------ACTUATOR SUPPLIED PLI-------------------------

		// NIMA:  REVISED THE BELOW SECTION DATE: 08/17/2023
		var avail_pli = []
		var pli_warn = ""
		var pli_caution = ""
		//var pli_warn_start = "Est. PLI from Actuator is Less than " // NM: revised date: 10/22/2023
		var pli_warn_start = "Estimated PLI from Actuator is More than 5% Below ("
		var pli_warn_end = ") Required"
		var pli_caution_start = "Estimated PLI from Actuator is 5% or Less Below ("
		var pli_caution_end = ") Required"

		var MyTempVar = []
		var Thrust_Generated_Main_Seat = []

		if(apply_req == "Apply Requirements"){
			for (var i = 0; i < numconds + 1; i++) {
				if (AT == 3) {
					if (springdir == "Close") {MyTempVar[i] = 0}
					else {MyTempVar[i] = press_sup_max * actareain2}
				} else {
					MyTempVar[i] = press_sup_max * actareain2
				}
				if (failsprings == "Yes" && springdir == "Open") {
					MyTempVar[i] = MyTempVar[i] + plugweight - packfricmax - sealfrictionload - springcompload
				} else if (failsprings == "Yes" && springdir == "Close") {
					MyTempVar[i] = MyTempVar[i] + plugweight - packfricmax - sealfrictionload + springpreload
				} else {
					MyTempVar[i] = MyTempVar[i] + plugweight - packfricmax - sealfrictionload
				}
				if (plugtype == "Unbalanced"){ 
					MyTempVar[i] = MyTempVar[i] + Math.PI / 4 * ((Po[i] - 14.7) * (Math.pow(plugseatdia, 2) - Math.pow(stemdia, 2)) - (Pu[i] - 14.7) * Math.pow(plugseatdia, 2))
				} else {
					MyTempVar[i] = MyTempVar[i] + Math.min(hyd_run[i], hyd_seat[i])
				}
				Thrust_Generated_Main_Seat[i] = MyTempVar[i]
				avail_pli[i] = roundDyn(Thrust_Generated_Main_Seat[i] / (plugseatdia * Math.PI))

				/*if(avail_pli[i] < pli){ pli_warn = pli_warn_start.concat(pli,pli_warn_end)}*/  // NM: revised date: 10/22/2023
				if (avail_pli[i] < pli * (1 - 5 / 100)) { pli_warn = pli_warn_start.concat(pli, pli_warn_end) }
				if (avail_pli[i] < pli && avail_pli[i] >= pli * (1 - 5.00 / 100)) { pli_caution = pli_caution_start.concat(pli, pli_caution_end) }
			}			
		} else {	
			Thrust_Generated_Main_Seat[0] = 0
			avail_pli[0] = 0;
		}

		//-----------DETERMINE BUCKLING STRESS AND IF ACTUATOR OVERSIZED-------------------

		/* var stemMatE = 0
		var length = 0
		var MoI = 0
		var buckling = 0
		var buck_safety_factor = 1
		if(stemMat == "17-4PH" || stemMat == "17-4PH cond H1150M" || stemMat == "17-4PH cond H900"){ stemMatE = 28000 }
		else if(stemMat == "316 SS" || stemMat == "316L SS") { stemMatE = 24000 }
		else if(stemMat == "410 SS") { stemMatE = 29250 }
		else if(stemMat == "INC 718" || stemMat == "UNS N07718 (718)") { stemMatE = 29720 }
		else if(stemMat == "SUH660") { stemMatE = 30000 }
		else if(stemMat == "XM-19 (Nitronic 50)") { stemMatE = 28500 }
		else { stemMatE = 28000 }
		length = Math.max(plugstroke * 2,12)
		MoI = (Math.PI / 4) * Math.pow(stemdia/2,4)
		buckling = (Math.pow(Math.PI,2) * stemMatE * 1000 * MoI) / (Math.pow(length,2) * buck_safety_factor) 
		var buckling_warning = ""
		if(apply_req == "Apply Requirements" && availactforce_shutoff > buckling) { buckling_warning = "Actuator oversized.  May result in stem buckling!" }
		*/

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
			if (actaction == "Single" && springdir == "Close") { warn_ftcseat = " Insufficient spring to close on seat." }
			else { warn_ftcseat = " Insufficient thrust to close on seat." }
		}
		if (check_ftcrunning == 0) {
			if (actaction == "Single" && springdir == "Close") { warn_ftcrunning = " Insuffcient spring to close at full stroke." }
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
			if (actaction == "Single" && springdir == "Close") { warn_shutoff = "Insufficient spring to shutoff." }
			else { warn_shutoff = " Insufficient thrust to shutoff." }
		}
		warn_combo = warn_actsize.concat(warn_ftcseat, warn_ftcrunning, warn_ftlseat, warn_ftlrunning, warn_shutoff)

		//--------VOLUME TANK SIZING-----------

		Trip_presssetpoint = unitConvert("pressure", Trip_presssetpoint, unit_press_act, 54)			// shutoff out pressure in psiG

		var Stroke //user inputs the number of strokes customer requires
		var k
		var Min_Press_Supply //Customer Min Pressure Supply
		var System_Final_Press
		var System_Chk = ""
		var System_Chk_2 = ""
		//alert('springdir:' +springdir)

		var Final_Position = springdir // Open, Close, Fail In Place
		var Min_Press_Open = Math.max(Math.abs(ftlrunning, ftlseat)) / actareain2 + 14.7 //pressure absolute min to open
		var Min_Press_Close = Math.max(Math.abs(ftcrunning, ftcseat)) / actareain2 + 14.7 //pressure absolute min to clos
		var Trip_Pt = Math.max(30, (Trip_presssetpoint)) //Per DS-500, page 18, under Trip Valve column Description/General Requirements 
		var Init_VT_Press = 0
		var Init_Sys_Press = 0
		var warn_stkbeforetrip = ""
		var warn_stkaftertrip = ""

		var Act_Inlet_Vol_Close = actinvolin3
		var Act_Inlet_Vol_Open = actinvolin3
		var Act_Outlet_Vol_Close = actoutvolin3
		var Act_Outlet_Vol_Open = actoutvolin3
		k = 1.4

		Vol_Tank_Size = VT_size * 231 // volume in In^3
		Final_Sys_Press = press_sup_max + 14.7 // PRESSURE psi A  
		//Final_Position = 'Open'
		//alert ('springdir:'+springdir)

		//alert ('Final_Position:'+Final_Position)

		//----------Modulating - Before Trip Valve Set Point---------

		if (reqmodstk_beforetrip % 2 == 0 && Final_Position == 'Close') {
			//START STROKE OPEN, FINAL CLOSED
			for (i = 1; i < reqmodstk_beforetrip + 1; i++) {
				if (i % 2 == 0) { //Close
					//if (Min_Press_Close <= Final_Sys_Press) {
					Init_VT_Press = Final_Sys_Press
					Init_Sys_Press = Init_VT_Press / ((Vol_Tank_Size + Act_Inlet_Vol_Close) / (Vol_Tank_Size))
					Final_Sys_Press = Init_Sys_Press * Math.pow(((Vol_Tank_Size + Act_Inlet_Vol_Close) / (Vol_Tank_Size + Act_Outlet_Vol_Close)), k)
					// }
				} else { //Open
					//if (Min_Press_Open <= Final_Sys_Press) {
					Init_VT_Press = Final_Sys_Press
					Init_Sys_Press = Init_VT_Press / ((Vol_Tank_Size + actinvolin3) / (Vol_Tank_Size))
					Final_Sys_Press = Init_Sys_Press * Math.pow(((Vol_Tank_Size + actinvolin3) / (Vol_Tank_Size + actoutvolin3)), k)
					// }
				}
			}
			// COMPARE
			if (Trip_Pt + 14.7 <= Final_Sys_Press) { // 36.97
				System_Chk = ['Ok for Stroke Number ', (i - 1)].join('')
			} else {
				//Final_Sys_Press = 0
				System_Chk = ['Not Enough Final Pressure for Stroke Number ', (i - 1)].join('')
			}
		}
		else if (reqmodstk_beforetrip % 2 == 0 && Final_Position == 'Open') {
			// START STROKE CLOSED, FINAL OPEN
			for (i = 1; i < reqmodstk_beforetrip + 1; i++) {
				if (i % 2 == 0) { //OPEN
					//if (Min_Press_Open <= Final_Sys_Press) {
					Init_VT_Press = Final_Sys_Press
					Init_Sys_Press = Init_VT_Press / ((Vol_Tank_Size + actinvolin3) / (Vol_Tank_Size))
					Final_Sys_Press = Init_Sys_Press * Math.pow(((Vol_Tank_Size + actinvolin3) / (Vol_Tank_Size + actoutvolin3)), k)
					//}
				} else { // CLOSE
					// Final_Sys_Press 139
					//if (Min_Press_Close <= Final_Sys_Press) {
					Init_VT_Press = Final_Sys_Press
					Init_Sys_Press = Init_VT_Press / ((Vol_Tank_Size + Act_Inlet_Vol_Close) / (Vol_Tank_Size))
					Final_Sys_Press = Init_Sys_Press * Math.pow(((Vol_Tank_Size + Act_Inlet_Vol_Close) / (Vol_Tank_Size + Act_Outlet_Vol_Close)), k)
					//}
				}
			}
			// COMPARE
			if (Trip_Pt + 14.7 <= Final_Sys_Press) { //58.87
				System_Chk = ['Ok for Stroke Number ', (i - 1)].join('')
			} else {
				//Final_Sys_Press = 0
				System_Chk = ['Not Enough Final Pressure for Stroke Number ', (i - 1)].join('')
			}
		}
		else if (Final_Position == 'Fail In Place') {
			Init_VT_Press = 'N/A';
			Init_Sys_Press = 'N/A'; Final_Sys_Press = 'N/A';
			System_Chk = 'N/A';
			warn_stkbeforetrip = 'N/A';
			System_Chk_2 = 'N/A';
			warn_stkaftertrip = 'N/A';
		}
		else {
			//STARTING = FINAL
			if (Final_Position == 'Close') {
				// START STROKE CLOSED, FINAL CLOSED
				for (i = 1; i < reqmodstk_beforetrip + 1; i++) {
					if (i % 2 == 0) { //OPEN
						//if (Min_Press_Open <= Final_Sys_Press) {
						Init_VT_Press = Final_Sys_Press
						Init_Sys_Press = Init_VT_Press / ((Vol_Tank_Size + actinvolin3) / (Vol_Tank_Size))
						Final_Sys_Press = Init_Sys_Press * Math.pow(((Vol_Tank_Size + actinvolin3) / (Vol_Tank_Size + actoutvolin3)), k)
						//}
					} else { // CLOSE
						//if (Min_Press_Close <= Final_Sys_Press) {
						Init_VT_Press = Final_Sys_Press
						Init_Sys_Press = Init_VT_Press / ((Vol_Tank_Size + Act_Inlet_Vol_Close) / (Vol_Tank_Size))
						Final_Sys_Press = Init_Sys_Press * Math.pow(((Vol_Tank_Size + Act_Inlet_Vol_Close) / (Vol_Tank_Size + Act_Outlet_Vol_Close)), k)
						//}
					}
				}
				// COMPARE
				if (Trip_Pt + 14.7 <= Final_Sys_Press) { // 36.97
					System_Chk = ['Ok for Stroke Number ', (i - 1)].join('')
				} else {
					//Final_Sys_Press = 0
					System_Chk = ['Not Enough Final Pressure for Stroke Number ', (i - 1)].join('')
				}

			}
			if (Final_Position == 'Open') {
				//START STROKE OPEN, FINAL OPEN
				for (i = 1; i < reqmodstk_beforetrip + 1; i++) {
					if (i % 2 == 0) { //Close
						//if (Min_Press_Close <= Final_Sys_Press) {
						Init_VT_Press = Final_Sys_Press
						Init_Sys_Press = Init_VT_Press / ((Vol_Tank_Size + Act_Inlet_Vol_Close) / (Vol_Tank_Size))
						Final_Sys_Press = Init_Sys_Press * Math.pow(((Vol_Tank_Size + Act_Inlet_Vol_Close) / (Vol_Tank_Size + Act_Outlet_Vol_Close)), k)
						// }
					} else { //Open
						//if (Min_Press_Open <= Final_Sys_Press) {
						Init_VT_Press = Final_Sys_Press
						Init_Sys_Press = Init_VT_Press / ((Vol_Tank_Size + actinvolin3) / (Vol_Tank_Size))
						Final_Sys_Press = Init_Sys_Press * Math.pow(((Vol_Tank_Size + actinvolin3) / (Vol_Tank_Size + actoutvolin3)), k)
						// }
					}
				}
				// COMPARE
				if (Trip_Pt + 14.7 <= Final_Sys_Press) { //58.87    
					System_Chk = ['Ok for Stroke Number ', (i - 1)].join('')
				} else {
					//Final_Sys_Press = 0                
					System_Chk = ['Not Enough Final Pressure for Stroke Number ', (i - 1)].join('')
				}
			}
		}

		//----------Warning for "Acceptable before trip valve set point?"----------

		if (System_Chk.substring(0, 2) === "Ok" && Final_Position != 'Fail In Place') { warn_stkbeforetrip = "Yes" }
		else if (Final_Position == 'Fail In Place') { warn_stkbeforetrip = 'N/A' }
		else warn_stkbeforetrip = "Warning: Larger volume tank required"


		if (reqmodstk_beforetrip == 0 && Final_Position != 'Fail In Place') { warn_stkbeforetrip = "Check Required number of modulating Strokes before trip valve set point." }



		//----------Failed - After Trip Valve Set Point-------------

		if (reqfailstk_aftertrip != 0) {

			var Final_Sys_Press = Trip_Pt + 14.7 // PRESSURE psi A  
			if (reqfailstk_aftertrip % 2 == 0 && Final_Position == 'Close') {
				//START STROKE OPEN, FINAL CLOSED
				for (i = 1; i < reqfailstk_aftertrip + 1; i++) {
					if (i % 2 == 0) { //Close
						//if (Min_Press_Close <= Final_Sys_Press) {
						Init_VT_Press = Final_Sys_Press
						Init_Sys_Press = Init_VT_Press / ((Vol_Tank_Size + Act_Inlet_Vol_Close) / (Vol_Tank_Size))
						Final_Sys_Press = Init_Sys_Press * Math.pow(((Vol_Tank_Size + Act_Inlet_Vol_Close) / (Vol_Tank_Size + Act_Outlet_Vol_Close)), k)
						// }
					} else { //Open
						//if (Min_Press_Open <= Final_Sys_Press) {
						Init_VT_Press = Final_Sys_Press
						Init_Sys_Press = Init_VT_Press / ((Vol_Tank_Size + Act_Inlet_Vol_Open) / (Vol_Tank_Size))
						Final_Sys_Press = Init_Sys_Press * Math.pow(((Vol_Tank_Size + Act_Inlet_Vol_Open) / (Vol_Tank_Size + Act_Outlet_Vol_Open)), k)
						// }
					}
				}
				// COMPARE
				if (Min_Press_Close <= Final_Sys_Press) {
					System_Chk_2 = ['Ok for Stroke Number ', (i - 1)].join('')
				} else {
					//Final_Sys_Press = 0
					System_Chk_2 = ['Not Enough Final Pressure for Stroke Number ', (i - 1)].join('')
				}
			}
			else if (reqfailstk_aftertrip % 2 == 0 && Final_Position == 'Open') {
				// START STROKE CLOSED, FINAL OPEN
				for (i = 1; i < reqfailstk_aftertrip + 1; i++) {
					if (i % 2 == 0) { //OPEN
						//if (Min_Press_Open <= Final_Sys_Press) {
						Init_VT_Press = Final_Sys_Press
						Init_Sys_Press = Init_VT_Press / ((Vol_Tank_Size + Act_Inlet_Vol_Open) / (Vol_Tank_Size))
						Final_Sys_Press = Init_Sys_Press * Math.pow(((Vol_Tank_Size + Act_Inlet_Vol_Open) / (Vol_Tank_Size + Act_Outlet_Vol_Open)), k)
						//}
					} else { // CLOSE
						//if (Min_Press_Close <= Final_Sys_Press) {
						Init_VT_Press = Final_Sys_Press
						Init_Sys_Press = Init_VT_Press / ((Vol_Tank_Size + Act_Inlet_Vol_Close) / (Vol_Tank_Size))
						Final_Sys_Press = Init_Sys_Press * Math.pow(((Vol_Tank_Size + Act_Inlet_Vol_Close) / (Vol_Tank_Size + Act_Outlet_Vol_Close)), k)
						//}
					}
				}
				// COMPARE
				if (Min_Press_Open <= Final_Sys_Press) {
					System_Chk_2 = ['Ok for Stroke Number ', (i - 1)].join('')
				} else {
					//Final_Sys_Press = 0
					System_Chk_2 = ['Not Enough Final Pressure for Stroke Number ', (i - 1)].join('')
				}
			}

			else if (Final_Position == 'Fail In Place') {
				Init_VT_Press = 'N/A';
				Init_Sys_Press = 'N/A'; Final_Sys_Press = 'N/A';
				System_Chk = 'N/A';
				warn_stkbeforetrip = 'N/A';
				System_Chk_2 = 'N/A';
				warn_stkaftertrip = 'N/A';
			}


			else {
				//STARTING = FINAL
				if (Final_Position == 'Close') {
					// START STROKE CLOSED, FINAL CLOSED
					for (i = 1; i < reqfailstk_aftertrip + 1; i++) {
						if (i % 2 == 0) { //OPEN
							//if (Min_Press_Open <= Final_Sys_Press) {
							Init_VT_Press = Final_Sys_Press
							Init_Sys_Press = Init_VT_Press / ((Vol_Tank_Size + Act_Inlet_Vol_Open) / (Vol_Tank_Size))
							Final_Sys_Press = Init_Sys_Press * Math.pow(((Vol_Tank_Size + Act_Inlet_Vol_Open) / (Vol_Tank_Size + Act_Outlet_Vol_Open)), k)
							//}
						} else { // CLOSE
							//if (Min_Press_Close <= Final_Sys_Press) {
							Init_VT_Press = Final_Sys_Press
							Init_Sys_Press = Init_VT_Press / ((Vol_Tank_Size + Act_Inlet_Vol_Close) / (Vol_Tank_Size))
							Final_Sys_Press = Init_Sys_Press * Math.pow(((Vol_Tank_Size + Act_Inlet_Vol_Close) / (Vol_Tank_Size + Act_Outlet_Vol_Close)), k)
							//}
						}
					}
					// COMPARE
					if (Min_Press_Close <= Final_Sys_Press) {
						System_Chk_2 = ['Ok for Stroke Number ', (i - 1)].join('')
					} else {
						//Final_Sys_Press = 0
						System_Chk_2 = ['Not Enough Final Pressure for Stroke Number ', (i - 1)].join('')
					}
				}
				if (Final_Position == 'Open') {
					//START STROKE OPEN, FINAL OPEN
					for (i = 1; i < reqfailstk_aftertrip + 1; i++) {
						if (i % 2 == 0) { //Close
							//if (Min_Press_Close <= Final_Sys_Press) {
							Init_VT_Press = Final_Sys_Press
							Init_Sys_Press = Init_VT_Press / ((Vol_Tank_Size + Act_Inlet_Vol_Close) / (Vol_Tank_Size))
							Final_Sys_Press = Init_Sys_Press * Math.pow(((Vol_Tank_Size + Act_Inlet_Vol_Close) / (Vol_Tank_Size + Act_Outlet_Vol_Close)), k)
							// }
						} else { //Open
							//if (Min_Press_Open <= Final_Sys_Press) {
							Init_VT_Press = Final_Sys_Press
							Init_Sys_Press = Init_VT_Press / ((Vol_Tank_Size + Act_Inlet_Vol_Open) / (Vol_Tank_Size))
							Final_Sys_Press = Init_Sys_Press * Math.pow(((Vol_Tank_Size + Act_Inlet_Vol_Open) / (Vol_Tank_Size + Act_Outlet_Vol_Open)), k)
							// }
						}
					}
					// COMPARE
					if (Min_Press_Open <= Final_Sys_Press) { //58.87  //NIMA: DIFFERENT
						System_Chk_2 = ['Ok for Stroke Number ', (i - 1)].join('')
					} else {
						//Final_Sys_Press = 0
						System_Chk_2 = ['Not Enough Final Pressure for Stroke Number ', (i - 1)].join('')
					}
				}
			}

			//----------Warning for "Acceptable after trip valve set point?"----------

			if (System_Chk_2.substring(0, 2) === "Ok" && Final_Position != 'Fail In Place') { warn_stkaftertrip = "Yes" }
			else if (Final_Position == 'Fail In Place') { warn_stkaftertrip = 'N/A' }
			else warn_stkaftertrip = "Warning: Larger volume tank required"

		} else if (reqfailstk_aftertrip == 0 && Final_Position != 'Fail In Place') {
			warn_stkaftertrip = "Check Required number of fail Strokes after trip valve set point. "
		}
	}

	if (actType != "Pneumatic") {
		ftcseat = 0; ftcrunning = 0; ftlseat = 0; ftlrunning = 0;
		thrusttoseat = 0; springpreload = 0; springcompload = 0; springrate = 0;
		reqactarea_ftcseat = 0; reqactarea_ftcrunning = 0; reqactarea_ftlseat = 0; reqactarea_ftlrunning = 0;
		reqactarea_shutoff = 0; reqactarea = 0; availactforce_ftcseat = 1; availactforce_ftcrunning = 1;
		availactforce_ftlseat = 1; availactforce_ftlrunning = 1; availactforce_shutoff = 1; check_ftcseat = 1;
		check_ftcrunning = 1; check_ftlseat = 1; check_ftlrunning = 1; check_shutoff = 1;
		check_actsize = 1; warn_combo = ""; springP1 = 0; springP2 = 0;
		check_suppressmax = 1;reqactarea = 0; seal_friction_load = 0;
	}

	shutoffthrust = roundDyn(shutoffthrust)
	ftlrunning = roundDyn(ftlrunning)
	ftlseat = roundDyn(ftlseat)
	ftcseat = roundDyn(ftcseat)
	thrusttoseat = roundDyn(thrusttoseat)
	ftcrunning = roundDyn(ftcrunning)
	springpreload = roundDyn(springpreload)
	springrate = roundDyn(springrate)
	springcompload = roundDyn(springcompload)
	press_sup_min = roundDyn(press_sup_min)
	press_sup_max = roundDyn(press_sup_max)
	reqactarea_ftcseat = roundDyn(reqactarea_ftcseat)
	reqactarea_ftcrunning = roundDyn(reqactarea_ftcrunning)
	reqactarea_ftlseat = roundDyn(reqactarea_ftlseat)
	reqactarea_ftlrunning = roundDyn(reqactarea_ftlrunning)
	reqactarea_shutoff = roundDyn(reqactarea_shutoff)
	reqactarea = roundDyn(reqactarea)
	availactforce_ftcseat = -1 * roundDyn(availactforce_ftcseat)
	availactforce_ftcrunning = -1 * roundDyn(availactforce_ftcrunning)
	availactforce_ftlseat = roundDyn(availactforce_ftlseat)
	availactforce_ftlrunning = roundDyn(availactforce_ftlrunning)
	availactforce_shutoff = roundDyn(availactforce_shutoff)
	SPMax = roundDyn(SPMax)
	L1 = roundDyn(L1)
	L2 = roundDyn(L2)
	Fst = roundDyn(Fst)
	Fdyn = roundDyn(Fdyn)
	Ps = roundDyn(Ps)
	Psa = roundDyn(Psa)
	Pso = roundDyn(Pso)
	resmax = roundDyn(ResMax)

	var reqactsizeJSON = ""
/*
			shutoffthrust = 0;
			ftlrunning = 0;
			ftlseat = 0;
			ftcseat = 0;
			thrusttoseat = 0;
			ftcrunning = 0;
			seal_friction_load = 0;
			springpreload = 0;
			springrate = 0;
			springpreload = 0;
			springcompload = 0;
			springdir = "Open";
			press_sup_min = 0;
			press_sup_max = 0;
			unit_press_act = "psiG"
			reqactarea_ftcseat = 0;
			reqactarea_ftcrunning = 0;
			reqactarea_ftlseat = 0;
			reqactarea_ftlrunning = 0;
			reqactarea_shutoff = 0;

			actareain2 = 0;
			availactforce_ftcseat = 0;
			availactforce_ftcrunning = 0;
			availactforce_ftlseat = 0;
			availactforce_ftlrunning = 0;
			aavailactforce_shutoff = 0;
			check_ftcseat = 0;
			check_ftcrunning = 0;
			check_ftlseat = 0;
			check_ftlrunning = 0;
			check_shutoff = 0;
			check_actsize = 0;
			warn_combo = 0;
			springP1 = 0;
			springP2 = 0;
			avail_pli = 0;

			Vi = 0;
			Vo = 0;
			SPMax = 0;
			L1 = 0;
			L2 = 0;
			Fst = 0;
			Fdyn = 0;
			Ps = 0;
			Psa = 0;
			Pso = 0;
			ResMax = 0;

			Init_VT_Press = 0;
			Init_Sys_Press = 0;
			Final_Sys_Press = 0;
			warn_stkbeforetrip = 0;
			warn_stkaftertrip = 0;
			pli_warn = 0;
			warn_presssupmax = 0; 
			check_suppressmax = 0;
			pli_caution = 0;
			warn_resolution = 0;
*/
	var reqactsizeObj = {
		shutoffthrust: shutoffthrust,
		ftlrunning: ftlrunning,
		ftlseat: ftlseat,
		ftcseat: ftcseat,
		thrusttoseat: thrusttoseat,
		ftcrunning: ftcrunning,
		seal_friction_load: seal_friction_load,
		FSI: springpreload,
		springrate: springrate,
		springpreload: springpreload,
		springcompload: springcompload,
		ValveFailPosition: springdir,
		press_sup_min: press_sup_min,
		press_sup_max: press_sup_max,
		unit_press_act: unit_press_act,
		reqactarea_ftcseat: reqactarea_ftcseat,
		reqactarea_ftcrunning: reqactarea_ftcrunning,
		reqactarea_ftlseat: reqactarea_ftlseat,
		reqactarea_ftlrunning: reqactarea_ftlrunning,
		reqactarea_shutoff: reqactarea_shutoff,
		reqactarea: reqactarea,
		availactarea: actareain2,
		availactforce_ftcseat: availactforce_ftcseat, availactforce_ftcrunning: availactforce_ftcrunning,
		availactforce_ftlseat: availactforce_ftlseat, availactforce_ftlrunning: availactforce_ftlrunning,
		availactforce_shutoff: availactforce_shutoff,

		check_ftcseat: check_ftcseat, check_ftcrunning: check_ftcrunning, check_ftlseat: check_ftlseat,
		check_ftlrunning: check_ftlrunning, check_shutoff: check_shutoff, check_actsize: check_actsize,

		warn_combo: warn_combo,
		springP1: springP1,
		springP2: springP2,

		avail_pli: Math.min(...avail_pli),
		//avail_pli:avail_pli,
		//asdf:actsizeoutObj.Conds[3].hydforcerun,
		Vi: Vi,
		Vo: Vo,
		spmax: SPMax,
		L1: L1,
		L2: L2,
		Fst: Fst,
		Fdyn: Fdyn,
		Ps: Ps,
		Psa: Psa,
		Pso: Pso,
		resmax: ResMax,

		Init_VT_Press: Init_VT_Press,
		Init_Sys_Press: Init_Sys_Press,
		Final_Sys_Press: Final_Sys_Press,
		warn_stkbeforetrip: warn_stkbeforetrip,
		warn_stkaftertrip: warn_stkaftertrip,

		pli_warn: pli_warn,
		warn_presssupmax: warn_presssupmax, check_suppressmax: check_suppressmax,
		pli_caution: pli_caution,
		warn_resolution: warn_resolution
	}

	reqactsizeJSON = JSON.stringify(reqactsizeObj)
	return reqactsizeJSON

	} catch (error) {
		errorAlert(error)
	}
}