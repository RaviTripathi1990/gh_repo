/// <reference path="../global_references.js" />
// @ts-check
//--------------------------------------------------------------------------------------------------------
//---Primary Javascript for service conditions----
//---Solves for all service conditions simultaneously---
//---ALL outputs are in SI units, and will need to be converted to user units when displayed

function pri_serve_cond_calcs(inputfieldJSON,servcondsJSON){
		
	// -- Extract all data from JSON strings ---
	
	var inputfields = JSON.parse(inputfieldJSON)
	var servconds = JSON.parse(servcondsJSON)
	
	var srvcType = inputfields.srvTyp;					var dual = inputfields.dual;						var fluidgroup = inputfields.fluidgroup;
	var fluidtype_1 = inputfields.fluidtype1;			var fluid_1 = inputfields.fluid1;					var Pcrit_def_1 = inputfields.pcritd1;
	var Tcrit_def_1 = inputfields.tcritd1;				var Pcrit_user_1 = inputfields.pcritu1;				var Tcrit_user_1 = inputfields.tcritu1;
	var MW_def_1 = inputfields.mwdef1;					var sonic_vel_def_1 = inputfields.sonicd1;			var antoines_a_1 = inputfields.anta1;
	var antoines_b_1 = inputfields.antb1;				var antoines_c_1 = inputfields.antc1;				var gfb_const_1	 = inputfields.gfb1;
	var tb_const_1 = inputfields.tb1;					var ratio_SH_def_1 = inputfields.rshd1;				var option_flow_1 = inputfields.optionflow1;
	var option_den_gas_1 = inputfields.optiondengas1;	var option_den_liq_1 = inputfields.optiondenliq1;	var option_comp_1 = inputfields.optioncomp1;
	var option_visc_1 = inputfields.optionvisc1;		var fluidtype_2 = inputfields.fluidtype2;			var fluid_2 = inputfields.fluid2;
	var Pcrit_def_2 = inputfields.pcritd2;				var Tcrit_def_2 = inputfields.tcritd2;				var Pcrit_user_2 = inputfields.pcritu2;
	var Tcrit_user_2 = inputfields.tcritu2;				var MW_def_2 = inputfields.mwdef2;					var sonic_vel_def_2 = inputfields.sonicd2;
	var antoines_a_2 = inputfields.anta2;				var antoines_b_2 = inputfields.antb2;				var antoines_c_2 = inputfields.antc2;
	var gfb_const_2 = inputfields.gfb2;					var tb_const_2 = inputfields.tb2;					var ratio_SH_def_2 = inputfields.rshd2;
	var option_flow_2 = inputfields.optionflow2;		var option_den_gas_2 = inputfields.optiondengas2;	var option_den_liq_2 = inputfields.optiondenliq2;
	var option_comp_2 = inputfields.optioncomp2;		var option_visc_2 = inputfields.optionvisc2;		var unit_massflow = inputfields.unitmass;
	var unit_volflowliq = inputfields.unitvolliq;		var unit_volflowgas = inputfields.unitvolgas;		var unit_pressserv = inputfields.unitpressserv;
	var unit_temp = inputfields.unittemp;				var unit_density = inputfields.unitden;				var unit_viscosity = inputfields.unitvisc;
	var unit_enthalpy=inputfields.unitenthalpy;			var unit_pressvapor = inputfields.unitpressvapor;	var number_conditions = inputfields.numcond;
	var isolationValveAdd = inputfields.isolationValveAdd;													var isoConditionLocation = inputfields.isoConditionLocation;
	var bdySizeIn_Iso = inputfields.bdySizeIn_Iso;		var ratedCvValueIso = inputfields.ratedCvValueIso;	var pceSty_Iso = inputfields.pceSty_Iso;
	var back_pressure_calc_op = inputfields.back_pressure_calc_op; 											var max_bpress = inputfields.max_bpress;
	var sparger_type = inputfields.sparger_type;		var sparger_cap = inputfields.sparger_cap;			var sparger_op = inputfields.sparger_op;
	var unit_cap = inputfields.unitcap;
	let spargCap_max = 0;
	var array_multiphase = [];							var array_flow1 = [];								var array_flow2 = [];
	var array_quality = [];								var array_press_in = [];							var array_press_out = [];
	var array_temp = [];								var array_MW_user_1 = [];							var array_den_in_user_1 = [];
	var array_SG_in_user_1 = [];						var array_ratio_SH_user_1 = [];						var array_compress_user_1 = [];
	var array_press_vap_user_1 = [];					var array_visc_user_1 = [];							var array_den_in_user_2 = [];						
	var array_SG_in_user_2 = [];						var array_press_vap_user_2 = [];					var array_visc_user_2 = []; 							
	var array_press1_B = [];							var array_enthalpy1_B = [];							var array_temp1_B = [];
	let array_den1_B = [];								var array_press1_A = [];							var array_enthalpy1_A = [];
	var array_temp1_A = [];								let array_den1_A = [];								var array_press3 = []; 
	var array_temp_3 = []; 								var array_enthalpy_3 = []; 							var array_density_3 = [];
	var array_press2 = [];								var array_density2 = [];		                    var array_outlet_quality = [];					
	
	
	var minpipeIDin = 0
	var minpipeIDout = 0
	var compress_temp = 0
	
	// ---Assign all user inputs to array & account for all non-numerical inputs---
	// ---Also, determine if sufficient data has been input to perform calculations---
	// ---If condcheck = 1 for a given condition, calcs run for that condition, if condcheck = 0, calcs not run---
	
	var condcheck = []
	var condcheckstep = 0
	
	for(var i = 0; i < number_conditions; i++) {
		array_multiphase[i] = servconds[i].multiphase
		if(isNaN(servconds[i].flow1) == true){ array_flow1[i] = 0.0 } else { array_flow1[i] = servconds[i].flow1 }
		if(isNaN(servconds[i].flow2) == true){ array_flow2[i] = 0.0 } else { array_flow2[i] = servconds[i].flow2 }
		if(isNaN(servconds[i].quality) == true){ array_quality[i] = 0.0 } else { array_quality[i] = servconds[i].quality }
		if(isNaN(servconds[i].pressin) == true){ array_press_in[i] = 0.0 } else { array_press_in[i] = servconds[i].pressin ; if (array_press_in[i] == 0.0) {array_press_in[i] = 0.0000001}}
		if(isNaN(servconds[i].pressout) == true){ array_press_out[i] = 0.0 } else { array_press_out[i]= servconds[i].pressout }
		if(isNaN(servconds[i].temp) == true){ array_temp[i] = 0.0 } else { array_temp[i] = servconds[i].temp ; if (array_temp[i]==0.0) {array_temp[i]=0.0000001}}
		if(isNaN(servconds[i].MWuser1) == true){ array_MW_user_1[i] = 0.0 } else { array_MW_user_1[i] = servconds[i].MWuser1 }
		if(isNaN(servconds[i].deninuser1) == true){ array_den_in_user_1[i] = 0.0 } else { array_den_in_user_1[i] = servconds[i].deninuser1 }
		if(isNaN(servconds[i].SGinuser) == true){ array_SG_in_user_1[i] = 0.0 } else { array_SG_in_user_1[i] = servconds[i].SGinuser }
		if(isNaN(servconds[i].ratioSHuser1) == true){ array_ratio_SH_user_1[i] = 0.0 } else { array_ratio_SH_user_1[i] = servconds[i].ratioSHuser1 }
		if(isNaN(servconds[i].compressuser1) == true){ array_compress_user_1[i] = 0.0 } else { array_compress_user_1[i] = servconds[i].compressuser1 }
		if(isNaN(servconds[i].pressvapuser1) == true){ array_press_vap_user_1[i] = 0.0 } else { array_press_vap_user_1[i] = servconds[i].pressvapuser1 }
		if(isNaN(servconds[i].viscuser1) == true){ array_visc_user_1[i] = 0.0 } else { array_visc_user_1[i] = servconds[i].viscuser1 }
		if(isNaN(servconds[i].deninuser2) == true){ array_den_in_user_2[i] = 0.0 } else { array_den_in_user_2[i] = servconds[i].deninuser2 }
		if(isNaN(servconds[i].SGinuser2) == true){ array_SG_in_user_2[i] = 0.0 } else { array_SG_in_user_2[i] = servconds[i].SGinuser2 }
		if(isNaN(servconds[i].pressvapuser2) == true){ array_press_vap_user_2[i] = 0.0 } else { array_press_vap_user_2[i] = servconds[i].pressvapuser2 }
		if(isNaN(servconds[i].viscuser2) == true){ array_visc_user_2[i] = 0.0 } else { array_visc_user_2[i] = servconds[i].viscuser2 }
		if(isNaN(servconds[i].press3) == true){ array_press3[i] = 0.0 } else { array_press3[i] = servconds[i].press3 }
       if(isNaN(servconds[i].outlet_quality) == true){ array_outlet_quality[i] = 0.0 } else { array_outlet_quality[i] = servconds[i].outlet_quality }

		condcheck[i] = 0
		condcheckstep = 0
	
		if(array_press_in[i] == 0.0){  condcheckstep = condcheckstep + 1  }
		
		if(array_temp[i] == 0.0 && dual == "No"){  condcheckstep = condcheckstep + 1  }
		if(array_temp[i] == 0.0 && dual == "Yes" && fluidgroup == "Liquid/Gas"){  condcheckstep = condcheckstep + 1  }
		if(array_temp[i] == 0.0 && dual == "Yes" && fluidgroup == "Water/Steam" && array_multiphase[i] != 0){  condcheckstep = condcheckstep + 1  }
		// Consider first fluid
		if(dual == "No" && array_flow1[i] == 0.0){  condcheckstep = condcheckstep + 1  }
		if(dual == "Yes" && fluidgroup == "Liquid/Gas" && array_multiphase[i] != 1 && array_flow1[i] == 0.0){  condcheckstep = condcheckstep + 1  }
		if(fluidtype_1 == "Liquid(Custom)" && option_den_liq_1 == "Density" && array_den_in_user_1[i] == 0.0){  condcheckstep = condcheckstep + 1  }
		if(fluidtype_1 == "Liquid(Custom)" && option_den_liq_1 == "Specific Gravity" && array_SG_in_user_1[i] == 0.0){  condcheckstep = condcheckstep + 1  }
		if(fluidtype_1 == "Liquid(Custom)" && array_press_vap_user_1[i] == 0.0){  condcheckstep = condcheckstep + 1  }
		if(dual == "No" && fluidtype_1 == "Gas(Custom)" && option_den_gas_1 == "Density" && array_den_in_user_1[i] == 0.0){  condcheckstep = condcheckstep + 1  }
		if(dual == "No" && fluidtype_1 == "Gas(Custom)" && option_den_gas_1 == "Specific Gravity" && array_SG_in_user_1[i] == 0.0){  condcheckstep = condcheckstep + 1  }
		if(dual == "No" && fluidtype_1 == "Gas(Custom)" && option_den_gas_1 == "Molecular Weight" && array_MW_user_1[i] == 0.0){  condcheckstep = condcheckstep + 1  }
		if(dual == "No" && fluidtype_1 == "Gas(Custom)" && option_comp_1 == "User Input Value" && array_compress_user_1[i] == 0.0){  condcheckstep = condcheckstep + 1  }
		//	if(dual == "No" && (fluidtype_1 == "Gas(Custom)" || fluidtype_1 == "Gas(Defined)") && array_ratio_SH_user_1[i] == 0.0){  condcheckstep = condcheckstep + 1  }
		//	if(dual == "No" && fluidtype_1 == "Gas(Custom)" && option_comp_1 == "Calculated" && (Pcrit_user_1 == 0.0 || Tcrit_user_1 == 0.0)){  condcheckstep = condcheckstep + 1  }
		if(dual == "Yes" && fluidgroup == "Liquid/Gas" && array_multiphase[i] != 1 && fluidtype_1 == "Gas(Custom)" && option_den_gas_1 == "Density" && array_den_in_user_1[i] == 0.0){  condcheckstep = condcheckstep + 1  }
		if(dual == "Yes" && fluidgroup == "Liquid/Gas" && array_multiphase[i] != 1 && fluidtype_1 == "Gas(Custom)" && option_den_gas_1 == "Specific Gravity" && array_SG_in_user_1[i] == 0.0){  condcheckstep = condcheckstep + 1  }
		if(dual == "Yes" && fluidgroup == "Liquid/Gas" && array_multiphase[i] != 1 && fluidtype_1 == "Gas(Custom)" && option_den_gas_1 == "Molecular Weight" && array_MW_user_1[i] == 0.0){  condcheckstep = condcheckstep + 1  }
		if(dual == "Yes" && fluidgroup == "Liquid/Gas" && array_multiphase[i] != 1 && fluidtype_1 == "Gas(Custom)" && option_comp_1 == "User Input Value" && array_compress_user_1[i] == 0.0){  condcheckstep = condcheckstep + 1  }
		if(dual == "Yes" && fluidgroup == "Liquid/Gas" && array_multiphase[i] != 1 && (fluidtype_1 == "Gas(Custom)" || fluidtype_1 == "Gas(Defined)") && array_ratio_SH_user_1[i] == 0.0){  condcheckstep = condcheckstep + 1  }
		if(dual == "Yes" && fluidgroup == "Liquid/Gas" && array_multiphase[i] != 1 && fluidtype_1 == "Gas(Custom)" && option_comp_1 == "Calculated" && (Pcrit_user_1 == 0.0 || Tcrit_user_1 == 0.0)){  condcheckstep = condcheckstep + 1  }
		// Consider second fluid
		if(dual == "Yes" && fluidgroup == "Liquid/Gas" && array_multiphase[i] != 2 && array_flow2[i] == 0.0){  condcheckstep = condcheckstep + 1  }
		if(dual == "Yes" && fluidgroup == "Liquid/Gas" && array_multiphase[i] != 2 && fluidtype_2 == "Liquid(Custom)" && option_den_liq_2 == "Density" && array_den_in_user_2[i] == 0.0){  condcheckstep = condcheckstep + 1  }
		if(dual == "Yes" && fluidgroup == "Liquid/Gas" && array_multiphase[i] != 2 && fluidtype_2 == "Liquid(Custom)" && option_den_liq_2 == "Specific Gravity" && array_SG_in_user_2[i] == 0.0){  condcheckstep = condcheckstep + 1  }
		if(dual == "Yes" && fluidgroup == "Liquid/Gas" && array_multiphase[i] != 2 && fluidtype_2 == "Liquid(Custom)" && array_press_vap_user_2[i] == 0.0){  condcheckstep = condcheckstep + 1  }
		// if (sparger_op == "No" && array_press_out[i] == 0.0) { condcheckstep = condcheckstep + 1 }
		if (sparger_op == "Yes" && back_pressure_calc_op == "Direct User Input" && array_press_out[i] == 0.0) { condcheckstep = condcheckstep + 1 }
		if (sparger_op == "Yes" && array_press3[i] == 0.0) { condcheckstep = condcheckstep + 1 }
		if (sparger_op == "Yes" && back_pressure_calc_op == "Maximum Sparger Back Pressure" && max_bpress == 0.0) { condcheckstep = condcheckstep + 1 }
		if (sparger_op == "Yes" && back_pressure_calc_op == "Maximum Sparger Back Pressure" && max_bpress < array_press3[i]) { condcheckstep = condcheckstep + 1 }
	
		if(condcheckstep > 0){ condcheck[i] = 0 } else {  condcheck[i] = 1 }
	}
	
	// --- Convert all values to metric ----
	// mass flow 		= kg/s
	// vol flow gas 	= Nm3/s
	// vol flow liq		= m3/s
	// pressure			= barA
	// temperature		= degC
	// density			= kg/m3
	// viscosity		= cp
	// capacity			= Kv

	sparger_cap = unitconvert("capacity", sparger_cap, unit_cap, 5)
	max_bpress = unitconvert("pressure", max_bpress, unit_pressserv, 51)
	
	for(var i = 0; i < number_conditions; i++) {
		if(option_flow_1 == "MassFlow"){
			array_flow1[i] = unitconvert("mass flow",array_flow1[i],unit_massflow,46)
		} else {
			if(fluidtype_1 == "Steam(Vapor)" || fluidtype_1 == "Gas(Custom)" || fluidtype_1 == "Gas(Defined)"){
				array_flow1[i] = unitconvert("gas volume flow",array_flow1[i],unit_volflowgas,27)
			} else {
				array_flow1[i] = unitconvert("liquid volume flow",array_flow1[i],unit_volflowliq,44)
			}
		}
		if(option_flow_2 == "MassFlow"){
			array_flow2[i] = unitconvert("mass flow",array_flow2[i],unit_massflow,46)
		} else {
			if(fluidtype_2 == "Steam(Vapor)" || fluidtype_2 == "Gas(Custom)" || fluidtype_2 == "Gas(Defined)"){
				array_flow2[i] = unitconvert("gas volume flow",array_flow2[i],unit_volflowgas,27)
			} else {
				array_flow2[i] = unitconvert("liquid volume flow",array_flow2[i],unit_volflowliq,44)
			}
		}	
		array_press_in[i] = unitconvert("pressure",array_press_in[i],unit_pressserv,51)
		array_press_out[i]= unitconvert("pressure",array_press_out[i],unit_pressserv,51)
		array_temp[i] = unitconvert("temperature",array_temp[i],unit_temp,83)
		array_den_in_user_1[i] = unitconvert("density",array_den_in_user_1[i],unit_density,7)
		array_press_vap_user_1[i] = unitconvert("pressure",array_press_vap_user_1[i],unit_pressvapor,51)
		array_visc_user_1[i] = unitconvert("dynamic viscosity",array_visc_user_1[i],unit_viscosity,10)
		array_den_in_user_2[i] = unitconvert("density",array_den_in_user_2[i],unit_density,7)
		array_press_vap_user_2[i] = unitconvert("pressure",array_press_vap_user_2[i],unit_pressvapor,51)
		array_visc_user_2[i] = unitconvert("dynamic viscosity",array_visc_user_2[i],unit_viscosity,10)
		array_press3[i] = unitconvert("pressure", array_press3[i], unit_pressserv, 51)
	}
		Pcrit_user_1 = unitconvert("pressure",Pcrit_user_1,unit_pressserv,51)
		Pcrit_user_2 = unitconvert("pressure",Pcrit_user_2,unit_pressserv,51)
		Tcrit_user_1 = unitconvert("temperature",Tcrit_user_1,unit_temp,83)
		Tcrit_user_2 = unitconvert("temperature",Tcrit_user_2,unit_temp,83)
	
		Tcrit_def_1 = unitconvert("temperature",Tcrit_def_1,85,83)
		Tcrit_def_2 = unitconvert("temperature",Tcrit_def_2,85,83)
	
	// ---Create Output Variables and set to zero---
	
	var array_results_compress = []
	var array_results_temp_in = []
	var array_results_temp_out = []
	var array_results_density_in_1 = []
	var array_results_density_out_1 = []
	var array_results_density_in_2 = []
	var array_results_density_out_2 = []
	var array_results_enthalpy = []
	var array_results_pressvap_1 = []
	var array_results_pressvap_2 = []
	var array_results_massflow_1 = []
	var array_results_massflow_2 = []
	var array_results_massflow_total = []
	var array_results_cav_index_1 = []
	var array_results_cav_index_2 = []
	var array_results_capacity = []
	var array_results_fluidstate_1 = []
	var array_results_fluidstate_2 = []
	
	
	for(var i = 0; i < number_conditions; i++) {
		array_results_enthalpy[i] = 0
		array_results_temp_in[i] = array_temp[i]
		array_results_temp_out[i] = 0
		array_results_density_in_1[i] = 0
		array_results_density_out_1[i] = 0
		array_results_density_in_2[i] = 0
		array_results_density_out_2[i] = 0
		array_results_compress[i] = 0
		array_results_pressvap_1[i] = 0
		array_results_pressvap_2[i] = 0
		array_results_massflow_1[i] = 0
		array_results_massflow_2[i] = 0
		array_results_massflow_total[i] = 0
		array_results_cav_index_1[i] = 0	
		array_results_cav_index_2[i] = 0
		array_results_capacity[i] = 0
		array_results_fluidstate_1[i] = 0
		array_results_fluidstate_2[i] = 0
		array_press1_B[i] = 0
		array_enthalpy1_B[i] = 0
		array_temp1_B[i] = 0
		array_den1_B[i] = 0
		array_press1_A[i] = 0
		array_enthalpy1_A[i] = 0
		array_temp1_A[i] = 0
		array_den1_A[i] = 0
		array_temp_3[i] =0
		array_enthalpy_3[i] = 0
		array_density_3[i] = 0		
		array_press2[i] = array_press_out[i]
	}
	
	// ---Determine Enthalpy/Density/Mass flow values for single phase water/steam cases---
	
	if(dual == "No" && (fluidtype_1 == "Water(Liquid)" || fluidtype_1 == "Steam(Vapor)")){ 
		for(var i = 0; i < number_conditions; i++) {
            if (condcheck[i] != 1) { continue }
			{
				array_results_enthalpy[i] = wtrPTH(array_press_in[i],array_temp[i],51,83,14)
				array_results_temp_out[i] = wtrPHT(array_press_out[i],array_results_enthalpy[i],51,14,83)
 // array_results_density_in_1[i] = wtrPHD(array_press_in[i],array_results_enthalpy[i],51,14,7)
 // array_results_density_out_1[i] = wtrPHD(array_press_out[i],array_results_enthalpy[i],51,14,7)
				array_results_density_in_1[i] = wtrPTD(array_press_in[i],array_results_temp_in[i],51,83,7)
               if(array_outlet_quality[i] > 0 && fluidtype_1 == "Water(Liquid)") {
                  array_results_density_out_1[i] = wtrPHD(array_press_out[i],array_results_enthalpy[i],51,14,7)
               } else {array_results_density_out_1[i] = wtrPTD(array_press_out[i],array_results_temp_out[i],51,83,7)}
				array_results_pressvap_1[i] = wtrTP(array_temp[i],83,51)
				if (array_press_in[i] > 0 && array_press_in[i] > array_results_pressvap_1[i]) {
					array_results_cav_index_1[i] = Math.min(100,(array_press_in[i]-array_press_out[i])/(array_press_in[i]-array_results_pressvap_1[i]+0.0001))
					if (array_results_cav_index_1[i] > 1.0){ array_results_cav_index_1[i]="NA" }
				}
				if(option_flow_1 == "MassFlow"){
					array_results_massflow_1[i] = array_flow1[i] 
				} else {
					if(fluidtype_1 == "Water(Liquid)"){
						array_results_massflow_1[i] = array_flow1[i] * array_results_density_in_1[i]
					} else {
						array_results_massflow_1[i] = array_flow1[i] * array_results_density_in_1[i]
					}
				}
			}		
			
		}
	}	
	
	// ---Determine Enthalpy/Density/Mass flow values for dual phase water/steam cases---
	
	if (dual == "Yes" && fluidgroup == "Water/Steam") {
		for (var i = 0; i < number_conditions; i++) {
			if (condcheck[i] != 1) { continue }
			else {
				if (array_multiphase[i] == 0) {
					array_results_temp_in[i] = wtrPT(array_press_in[i], 51, 83)
					array_results_enthalpy[i] = wtrPQH(array_press_in[i], array_quality[i] / 100, 51, 14)
					array_results_temp_out[i] = wtrPHT(array_press_out[i], array_results_enthalpy[i], 51, 14, 83)
					// array_results_density_in_1[i] = wtrPHD(array_press_in[i],array_results_enthalpy[i],51,14,7)
					// array_results_density_out_1[i] = wtrPHD(array_press_out[i],array_results_enthalpy[i],51,14,7)
					array_results_density_in_1[i] = wtrPTD(array_press_in[i], array_results_temp_in[i], 51, 83, 7)
					array_results_density_out_1[i] = wtrPTD(array_press_out[i], array_results_temp_out[i], 51, 83, 7)
					array_results_pressvap_1[i] = wtrTP(array_results_temp_in[i], 83, 51)
					array_results_massflow_1[i] = array_flow1[i]
				} else {
					array_results_enthalpy[i] = wtrPTH(array_press_in[i], array_temp[i], 51, 83, 14)
					array_results_temp_out[i] = wtrPHT(array_press_out[i], array_results_enthalpy[i], 51, 14, 83)
					// array_results_density_in_1[i] = wtrPHD(array_press_in[i],array_results_enthalpy[i],51,14,7)
					// array_results_density_out_1[i] = wtrPHD(array_press_out[i],array_results_enthalpy[i],51,14,7)
					array_results_density_in_1[i] = wtrPTD(array_press_in[i], array_results_temp_in[i], 51, 83, 7)
					array_results_density_out_1[i] = wtrPTD(array_press_out[i], array_results_temp_out[i], 51, 83, 7)
					array_results_pressvap_1[i] = wtrTP(array_temp[i], 83, 51)
					array_results_massflow_1[i] = array_flow1[i]
					if (array_press_in[i] > 0 && array_press_in[i] > array_results_pressvap_1[i]) {
						array_results_cav_index_1[i] = Math.min(100, (array_press_in[i] - array_press_out[i]) / (array_press_in[i] - array_results_pressvap_1[i] + 0.0001))
					}
					if (array_results_cav_index_1[i] > 1.0) { array_results_cav_index_1[i] = "NA" }
				}
			}
		}
	}	
	
	// ---Determine Density/Mass flow/Cav index values for single phase liquid---
	
	if(dual == "No" && (fluidtype_1 == "Liquid(Defined)" || fluidtype_1 == "Liquid(Custom)")){
		for(var i = 0; i < number_conditions; i++) {
            if (condcheck[i] != 1) { continue }
			else{
				if(fluidtype_1 == "Liquid(Defined)"){
					if(array_temp[i]<Tcrit_def_1){
						array_results_pressvap_1[i] = Math.exp(antoines_a_1 - antoines_b_1 / ((array_temp[i]+273.17) + antoines_c_1))
					}
				} else {
						array_results_pressvap_1[i] = array_press_vap_user_1[i]
				}
				if(fluidtype_1 == "Liquid(Defined)"){
					if(array_results_pressvap_1[i] < array_press_in[i]) {
						array_results_density_in_1[i] = 1000 * gfb_const_1 * ((2 * (Tcrit_def_1+273.15) - (array_temp[i]+273.15)) / (2 * (Tcrit_def_1+273.15) - tb_const_1))
					} else {
						compress_temp = compress(array_press_in[i],array_temp[i],Pcrit_def_1,Tcrit_def_1)
						array_results_density_in_1[i] = MW_def_1 * array_press_in[i] / (0.083143 * compress_temp * (array_temp[i]+273.15) + 0.00001)
					}
					if(array_results_pressvap_1[i] < array_press_out[i]) {
						array_results_density_out_1[i] = 1000 * gfb_const_1 * ((2 * (Tcrit_def_1+273.15) - (array_temp[i]+273.15)) / (2 * (Tcrit_def_1+273.15) - tb_const_1))
					} else {
						compress_temp = compress(array_press_out[i],array_temp[i],Pcrit_def_1,Tcrit_def_1)
						array_results_density_out_1[i] = MW_def_1 * array_press_out[i] / (0.083143 * compress_temp * (array_temp[i]+273.15) + 0.00001)
					}
				} else {
					if(option_den_liq_1 == "Density"){
						array_results_density_in_1[i] = array_den_in_user_1[i]
					} else if(option_den_liq_1 == "Specific Gravity"){
						array_results_density_in_1[i] = 1000 * array_SG_in_user_1[i]
					}
					array_results_density_out_1[i] = array_results_density_in_1[i]
				}							
				if(option_flow_1 == "MassFlow"){
					array_results_massflow_1[i] = array_flow1[i]
				} else {
					array_results_massflow_1[i] = array_flow1[i] * array_results_density_in_1[i]
				}
				if (array_press_in[i] > 0 && array_press_in[i] > array_results_pressvap_1[i]) {
					array_results_cav_index_1[i] = Math.min(100,(array_press_in[i]-array_press_out[i])/(array_press_in[i]-array_results_pressvap_1[i]+0.0001))
					if (array_results_cav_index_1[i] > 1.0){ array_results_cav_index_1[i]="NA" }
				}
			}
		}
	}
	
	// ---Determine Compress/Density/Mass flow values for single phase gas---
	
	if(dual == "No" && (fluidtype_1 == "Gas(Defined)" || fluidtype_1 == "Gas(Custom)")){
		for(var i = 0; i < number_conditions; i++) {
            if (condcheck[i] != 1) { continue }
			else{
					
				if(fluidtype_1 == "Gas(Defined)"){
					array_results_compress[i] = compress(array_press_in[i],array_temp[i],Pcrit_def_1,Tcrit_def_1)
					if(array_temp[i]<Tcrit_def_1){
						array_results_pressvap_1[i] = Math.exp(antoines_a_1 - antoines_b_1 / ((array_temp[i]+273.17) + antoines_c_1))
					}
				} else {
					if(option_comp_1 == "User Input Value"){
						array_results_compress[i] = array_compress_user_1[i]
					} else if(option_comp_1 == "Calculated"){
						if(inputfields.pcritu1 == 0 || inputfields.tcritu1 == 0){
							array_results_compress[i] = 1.0
						} else {
							array_results_compress[i] = compress(array_press_in[i],array_temp[i],Pcrit_user_1,Tcrit_user_1)				
						}
					} else if(option_comp_1 == "Assume = 1"){
						array_results_compress[i] = 1.0
					}
				}
				if(fluidtype_1 == "Gas(Defined)"){
					array_results_density_in_1[i] = MW_def_1 * array_press_in[i] / (0.083143 * array_results_compress[i] * (array_temp[i]+273.15))							
				} else {
					if(option_den_gas_1 == "Density"){
						array_results_density_in_1[i] = array_den_in_user_1[i]
					} else if(option_den_gas_1 == "Specific Gravity"){
						array_results_density_in_1[i] = (array_SG_in_user_1[i] * 28.96) * array_press_in[i] / (0.083143 * array_results_compress[i] * (array_temp[i]+273.15))
					} else if(option_den_gas_1 == "Molecular Weight"){
						array_results_density_in_1[i] = array_MW_user_1[i] * array_press_in[i] / (0.083143 * array_results_compress[i] * (array_temp[i]+273.15))
					}	
				}
				array_results_density_out_1[i] = array_results_density_in_1[i] * array_press_out[i] / array_press_in[i]
				if(option_flow_1 == "MassFlow"){
					array_results_massflow_1[i] = array_flow1[i]
				} else {
					if(fluidtype_1 == "Gas(Defined)"){
						array_results_massflow_1[i] = array_flow1[i] * 1.01325 * MW_def_1 / (0.083143 * 273.15)
					} else {
						if(option_den_gas_1 == "Molecular Weight"){
							array_results_massflow_1[i] = array_flow1[i] * 1.01325 * array_MW_user_1[i] / (0.083143 * 273.15 * array_results_compress[i])
						} else {
							array_results_massflow_1[i] = array_flow1[i] * array_results_density_in_1[i] / (array_press_in[i]/1.01325) * ((array_temp[i]+273.15)/273.15)
						}
					}
				}
			}
		}
	}
	
	// ---Determine Compress/Density/Mass flow/Cav Index for dual phase liquid/gas---
	
	if(dual == "Yes" && fluidgroup == "Liquid/Gas"){
		for(var i = 0; i < number_conditions; i++) {
            if (condcheck[i] != 1) { continue }
			else{
					
				if(array_multiphase[i] == 0){
					if(fluidtype_1 == "Gas(Defined)"){
						array_results_compress[i] = compress(array_press_in[i],array_temp[i],Pcrit_def_1,Tcrit_def_1)
					} else {
						if(option_comp_1 == "User Input Value"){
							array_results_compress[i] = array_compress_user_1[i]
						} else if(option_comp_1 == "Calculated"){
							if(inputfields.pcritu1 == 0 || inputfields.tcritu1 == 0){
								array_results_compress[i] = 1.0
							} else {
								array_results_compress[i] = compress(array_press_in[i],array_temp[i],Pcrit_user_1,Tcrit_user_1)				
							}
						} else if(option_comp_1 == "Assume = 1"){
							array_results_compress[i] = 1.0
						}
					}
					if(fluidtype_1 == "Gas(Defined)"){
						array_results_density_in_1[i] = MW_def_1 * array_press_in[i] / (0.083143 * array_results_compress[i] * (array_temp[i]+273.15))							
					} else {
						if(option_den_gas_1 == "Density"){
							array_results_density_in_1[i] = array_den_in_user_1[i]
						} else if(option_den_gas_1 == "Specific Gravity"){
							array_results_density_in_1[i] = (array_SG_in_user_1[i] * 28.96) * array_press_in[i] / (0.083143 * array_results_compress[i] * (array_temp[i]+273.15))
						} else if(option_den_gas_1 == "Molecular Weight"){
							array_results_density_in_1[i] = array_MW_user_1[i] * array_press_in[i] / (0.083143 * array_results_compress[i] * (array_temp[i]+273.15))
						}	
					}
					array_results_density_out_1[i] = array_results_density_in_1[i] * array_press_out[i] / array_press_in[i]
					if(option_flow_1 == "MassFlow"){
						array_results_massflow_1[i] = array_flow1[i]
					} else {
						if(fluidtype_1 == "Gas(Defined)"){
							array_results_massflow_1[i] = array_flow1[i] * 1.01325 * MW_def_1 / (0.083143 * 273.15)
						} else {
							if(option_den_gas_1 == "Molecular Weight"){
								array_results_massflow_1[i] = array_flow1[i] * 1.01325 * array_MW_user_1[i] / (0.083143 * 273.15)
							} else {
								array_results_massflow_1[i] = array_flow1[i] * array_results_density_in_1[i] / (array_press_in[i]/1.01325)
							}
						}
					}
					if(fluidtype_2 == "Liquid(Defined)"){
						if(array_temp[i]<Tcrit_def_2){
							array_results_pressvap_2[i] = Math.exp(antoines_a_2 - antoines_b_2 / ((array_temp[i]+273.17) + antoines_c_2))
						}
					} else {
						array_results_pressvap_2[i] = array_press_vap_user_2[i]
					}
					if(fluidtype_2 == "Liquid(Defined)"){
						if(array_results_pressvap_2[i] < array_press_in[i]) {
							array_results_density_in_2[i] = 1000 * gfb_const_2 * ((2 * (Tcrit_def_2+273.15) - (array_temp[i]+273.15)) / (2 * (Tcrit_def_2+273.15) - tb_const_2))
						} else {
							compress_temp = compress(array_press_in[i],array_temp[i],Pcrit_def_2,Tcrit_def_2)
							array_results_density_in_2[i] = MW_def_2 * array_press_in[i] / (0.083143 * compress_temp * (array_temp[i]+273.15) + 0.00001)
						}
						if(array_results_pressvap_2[i] < array_press_out[i]) {
							array_results_density_out_2[i] = 1000 * gfb_const_2 * ((2 * (Tcrit_def_2+273.15) - (array_temp[i]+273.15)) / (2 * (Tcrit_def_2+273.15) - tb_const_2))
						} else {
							compress_temp = compress(array_press_out[i],array_temp[i],Pcrit_def_2,Tcrit_def_2)
							array_results_density_out_2[i] = MW_def_2 * array_press_out[i] / (0.083143 * compress_temp * (array_temp[i]+273.15) + 0.00001)
						}
					} else {
						if(option_den_liq_2 == "Density"){
							array_results_density_in_2[i] = array_den_in_user_2[i]
						} else if(option_den_liq_2 == "Specific Gravity"){
							array_results_density_in_2[i] = 1000 * array_SG_in_user_2[i]
						}
						array_results_density_out_2[i] = array_results_density_in_2[i]	
					}	
					if(option_flow_2 == "MassFlow"){
						array_results_massflow_2[i] = array_flow2[i]
					} else {
						array_results_massflow_2[i] = array_flow2[i] * array_results_density_in_2[i]
					}	
					if (array_press_in[i] > 0 && array_press_in[i] > array_results_pressvap_2[i]) {
					array_results_cav_index_2[i] = Math.min(100,(array_press_in[i]-array_press_out[i])/(array_press_in[i]-array_results_pressvap_2[i]+0.0001))
					if (array_results_cav_index_2[i] > 1.0){ array_results_cav_index_2[i]="NA" }
					}			
				} else if(array_multiphase[i] == 1){
					if(fluidtype_2 == "Liquid(Defined)"){
						if(array_temp[i]<Tcrit_def_2){
							array_results_pressvap_2[i] = Math.exp(antoines_a_2 - antoines_b_2 / ((array_temp[i]+273.17) + antoines_c_2))
						}
					} else {
						array_results_pressvap_2[i] = array_press_vap_user_2[i]
					}
					if(fluidtype_2 == "Liquid(Defined)"){
						array_results_density_in_2[i] = 1000 * gfb_const_2 * ((2 * (Tcrit_def_2+273.15) - (array_temp[i]+273.15)) / (2 * (Tcrit_def_2+273.15) - tb_const_2))
					} else {
						if(option_den_liq_2 == "Density"){
							array_results_density_in_2[i] = array_den_in_user_2[i]
						} else if(option_den_liq_2 == "Specific Gravity"){
							array_results_density_in_2[i] = 1000 * array_SG_in_user_2[i]
						}
					}
					array_results_density_out_2[i] = array_results_density_in_2[i]
					if(option_flow_2 == "MassFlow"){
						array_results_massflow_2[i] = array_flow2[i]
					} else {
						array_results_massflow_2[i] = array_flow2[i] * array_results_density_in_2[i]
					}	
					if (array_press_in[i] > 0 && array_press_in[i] > array_results_pressvap_2[i]) {
						array_results_cav_index_2[i] = Math.min(100,(array_press_in[i]-array_press_out[i])/(array_press_in[i]-array_results_pressvap_2[i]+0.0001))
						if (array_results_cav_index_2[i] > 1.0){ array_results_cav_index_2[i]="NA" }
					}					
	
	
	
				} else if(array_multiphase[i] == 2){
					if(fluidtype_1 == "Gas(Defined)"){
						array_results_compress[i] = compress(array_press_in[i],array_temp[i],Pcrit_def_1,Tcrit_def_1)
					} else {
						if(option_comp_1 == "User Input Value"){
							array_results_compress[i] = array_compress_user_1[i]
						} else if(option_comp_1 == "Calculated"){
							if(inputfields.pcritu1 == 0 || inputfields.tcritu1 == 0){
								array_results_compress[i] = 1.0
							} else {
								array_results_compress[i] = compress(array_press_in[i],array_temp[i],Pcrit_user_1,Tcrit_user_1)				
							}
						} else if(option_comp_1 == "Assume = 1"){
							array_results_compress[i] = 1.0
						}
					}
					if(fluidtype_1 == "Gas(Defined)"){
						array_results_density_in_1[i] = MW_def_1 * array_press_in[i] / (0.083143 * array_results_compress[i] * (array_temp[i]+273.15))							
					} else {
						if(option_den_gas_1 == "Density"){
							array_results_density_in_1[i] = array_den_in_user_1[i]
						} else if(option_den_gas_1 == "Specific Gravity"){
							array_results_density_in_1[i] = (array_SG_in_user_1[i] * 28.96) * array_press_in[i] / (0.083143 * array_results_compress[i] * (array_temp[i]+273.15))
						} else if(option_den_gas_1 == "Molecular Weight"){
							array_results_density_in_1[i] = array_MW_user_1[i] * array_press_in[i] / (0.083143 * array_results_compress[i] * (array_temp[i]+273.15))
						}	
					}
					array_results_density_out_1[i] = array_results_density_in_1[i] * array_press_out[i] / array_press_in[i]
					if(option_flow_1 == "MassFlow"){
						array_results_massflow_1[i] = array_flow1[i]
					} else {
						if(fluidtype_1 == "Gas(Defined)"){
							array_results_massflow_1[i] = array_flow1[i] * 1.01325 * MW_def_1 / (0.083143 * 273.15)
						} else {
							if(option_den_gas_1 == "Molecular Weight"){
								array_results_massflow_1[i] = array_flow1[i] * 1.01325 * array_MW_user_1[i] / (0.083143 * 273.15)
							} else {
								array_results_massflow_1[i] = array_flow1[i] * array_results_density_in_1[i] / (array_press_in[i]/1.01325)
							}
						}
					}
				}
			}
		}
	}	
	
	// region SpargerCalcs
	if (sparger_op == "Yes") {

		let DP = 0; let Fk = 0; let x = 0; let Y = 0; let capTemp = 0; let xT_sparg = 0.55; let spargCap_q = 0;
		let array_spargCap = [];
		array_spargCap = array_press3.map(x => 0)
		array_density2 = [...array_results_density_in_1]     // revised
		

		xT_sparg = (sparger_type == "DRAG Resistor") ? 1.0 : 0.55

		if (back_pressure_calc_op == "Direct User Input") {
			// steam p2 is user input and known
			for (let i = 0; i < number_conditions; i++) {
				if (condcheck[i] != 1) { continue }
				// if (array_multiphase[i] == 1) { continue }
				if (array_multiphase[i] == 1) {
					Ff = 0.96 - 0.28 * Math.pow(array_results_pressvap_1[i] / 220.64, 0.5)
					if ((array_press_in[i] - array_press_out[i]) < (0.9 * 0.9 * (array_press_in[i] - Ff * array_results_pressvap_1[i]))) {
						Po = array_press_out[i]
						array_spargCap[i] = 3600 * array_results_massflow_1[i] / (31.6 * Math.pow((array_press_in[i] - Po) * array_results_density_in_1[i], 0.5))
					} else {
						Po = Ff * array_results_pressvap_1[i]
						array_spargCap[i] = 3600 * array_results_massflow_1[i] / (31.6 * 0.9 * Math.pow((array_press_in[i] - Po) * array_results_density_in_1[i], 0.5))
					}
				}
				else if (array_multiphase[i] == 2 && fluidtype_1 != "Steam(Vapor)") {
					Fk = array_ratio_SH_user_1[i] / 1.4
					x = Math.min(Fk * xT_sparg, (array_press2[i] - array_press3[i]) / array_press2[i])
					Y = 1 - x / (3 * Fk * xT_sparg)
					array_spargCap[i] = array_results_massflow_1[i] * 3600 / (31.6 * Y * Math.pow(array_press2[i] * x * array_density2[i], 0.5))
				}
				else {
					Fk = wtrPHG(array_press2[i], array_results_enthalpy[i], 51, 14) / 1.4
					array_density2[i] = wtrPHD(array_press2[i], array_results_enthalpy[i], 51, 14, 7)
					x = Math.min(Fk * xT_sparg, (array_press2[i] - array_press3[i]) / array_press2[i])
					Y = 1 - x / (3 * Fk * xT_sparg)
					array_spargCap[i] = array_results_massflow_1[i] * 3600 / (31.6 * Y * Math.pow(array_press2[i] * x * array_density2[i], 0.5))
				}				
				spargCap_max = Math.max.apply(null, array_spargCap)
			}
		}
		// steam p2 is unknown and must be calculated

		else if (back_pressure_calc_op == "Maximum Sparger Back Pressure") {
			for (let i = 0; i < number_conditions; i++) {
				if (condcheck[i] != 1) { continue }
				// if (array_multiphase[i] == 1) { continue }
				if (array_multiphase[i] == 1) {
					Ff = 0.96 - 0.28 * Math.pow(array_results_pressvap_1[i] / 220.64, 0.5)					
					if ((max_bpress - array_press3[i]) < (0.9 * 0.9 * (max_bpress - Ff * array_results_pressvap_1[i]))) {
						Po = array_press3[i]
						array_spargCap[i] = 3600 * array_results_massflow_1[i] / (31.6 * Math.pow((max_bpress - Po) * array_density2[i], 0.5))
					} else {
						Po = Ff * array_results_pressvap_1[i]
						array_spargCap[i] = 3600 * array_results_massflow_1[i] / (31.6 * 0.9 * Math.pow((max_bpress - Po) * array_density2[i], 0.5))
					}
				}
				else if (array_multiphase[i] == 2 && fluidtype_1 != "Steam(Vapor)") {
					Fk = array_ratio_SH_user_1[i] / 1.4
					x = Math.min(Fk * xT_sparg, (max_bpress - array_press3[i]) / max_bpress)
					Y = 1 - x / (3 * Fk * xT_sparg)
					array_spargCap[i] = array_results_massflow_1[i] * 3600 / (31.6 * Y * Math.pow(max_bpress * x * array_density2[i], 0.5))
				}
				else {
					Fk = wtrPHG(max_bpress, array_results_enthalpy[i], 51, 14) / 1.4
					array_density2[i] = wtrPHD(max_bpress, array_results_enthalpy[i], 51, 14, 7)
					x = Math.min(Fk * xT_sparg, (max_bpress - array_press3[i]) / max_bpress)
					Y = 1 - x / (3 * Fk * xT_sparg)
					array_spargCap[i] = array_results_massflow_1[i] * 3600 / (31.6 * Y * Math.pow(max_bpress * x * array_density2[i], 0.5))
				}
				
			}
			spargCap_max = Math.max.apply(null, array_spargCap)
			for (let i = 0; i < number_conditions; i++) {
				if (condcheck[i] != 1) { continue }
				// if (array_multiphase[i] == 1) { continue }
				array_press2[i] = max_bpress;
				DP = (array_press2[i] - array_press3[i]) / 2
				spargCap_q = sparger_cap
				if (array_multiphase[i] == 1) {
					Ff = 0.96 - 0.28 * Math.pow(array_results_pressvap_1[i] / 220.64, 0.5)
					for (let j = 0; j < 20; j++) {
						if ((array_press2[i] - array_press3[i]) < (0.9 * 0.9 * (array_press2[i] - Ff * array_results_pressvap_1[i]))) {
							Po = array_press3[i]
							capTemp = 3600 * array_results_massflow_1[i] / (31.6 * Math.pow((array_press2[i] - Po) * array_results_density_in_1[i], 0.5))
						} else {
							Po = Ff * array_results_pressvap_1[i]
							capTemp = 3600 * array_results_massflow_1[i] / (31.6 * 0.9 * Math.pow((array_press2[i] - Po) * array_results_density_in_1[i], 0.5))
						}
						if (capTemp < spargCap_max) { array_press2[i] -= DP } else { array_press2[i] += DP }
						DP = DP / 2
					}
					
				}
				else{
					for (let j = 0; j < 20; j++) {
						if (array_multiphase[i] == 2 && fluidtype_1 != "Steam(Vapor)") {
							Fk = array_ratio_SH_user_1[i] / 1.4
						}
						else {
							Fk = wtrPHG(array_press2[i], array_results_enthalpy[i], 51, 14) / 1.4
							array_density2[i] = wtrPHD(array_press2[i], array_results_enthalpy[i], 51, 14, 7)
						}
						x = Math.min(Fk * xT_sparg, (array_press2[i] - array_press3[i]) / array_press2[i])
						Y = 1 - x / (3 * Fk * xT_sparg)
						capTemp = array_results_massflow_1[i] * 3600 / (31.6 * Y * Math.pow(array_press2[i] * x * array_density2[i], 0.5))
						if (capTemp < spargCap_max) { array_press2[i] = array_press2[i] - DP } else { array_press2[i] = array_press2[i] + DP }
						DP = DP / 2
					}
			}
				
			}
		} else if (back_pressure_calc_op == "Sparger Capacity") {
			for (let i = 0; i < number_conditions; i++) {
				if (condcheck[i] != 1) { continue }
				// if (array_multiphase[i] == 1) { continue }
				//---Initial assumption for back pressure (7.0 bar)--------
				array_press2[i] = 7.0 + array_press3[i]
				DP = (array_press2[i] - array_press3[i]) / 2
				spargCap_q = sparger_cap * 1.07
				if (array_multiphase[i] == 1) {
					Ff = 0.96 - 0.28 * Math.pow(array_results_pressvap_1[i] / 220.64, 0.5)
					for (let j = 0; j < 20; j++) {
						if ((array_press2[i] - array_press3[i]) < (0.9 * 0.9 * (array_press2[i] - Ff * array_results_pressvap_1[i]))) {
							Po = array_press3[i]
							capTemp = 3600 * array_results_massflow_1[i] / (31.6 * Math.pow((array_press2[i] - Po) * array_results_density_in_1[i], 0.5))
						} else {
							Po = Ff * array_results_pressvap_1[i]
							capTemp = 3600 * array_results_massflow_1[i] / (31.6 * 0.9 * Math.pow((array_press2[i] - Po) * array_results_density_in_1[i], 0.5))
						}
						if (capTemp < sparger_cap) { array_press2[i] -= DP } else { array_press2[i] += DP }
						DP = DP / 2
					}
				}
				//---Iterate to find actual back pressure based on defined sparger capacity-------
				else{
					for (let j = 0; j < 20; j++) {
						if (array_multiphase[i] == 2 && fluidtype_1 != "Steam(Vapor)") {
							Fk = array_ratio_SH_user_1[i] / 1.4
						}
						else {
							Fk = wtrPHG(array_press2[i], array_results_enthalpy[i], 51, 14) / 1.4
							array_density2[i] = wtrPHD(array_press2[i], array_results_enthalpy[i], 51, 14, 7)
						}
						x = Math.min(Fk * xT_sparg, (array_press2[i] - array_press3[i]) / array_press2[i])
						Y = 1 - x / (3 * Fk * xT_sparg)
						capTemp = array_results_massflow_1[i] * 3600 / (31.6 * Y * Math.pow(array_press2[i] * x * array_density2[i], 0.5))
						if (capTemp < sparger_cap) { array_press2[i] = array_press2[i] - DP } else { array_press2[i] = array_press2[i] + DP }
						DP = DP / 2
					}
				}
			}
		}
		for (let i = 0; i < number_conditions; i++) {
			if (condcheck[i] != 1) { continue }
			if (array_multiphase[i] == 2 && fluidtype_1 != "Steam(Vapor)") {
				array_results_density_out_1[i] = array_results_density_in_1[i] * array_press2[i] / array_press_in[i]
			}
			else {
				array_results_temp_out[i] = wtrPHT(array_press2[i], array_results_enthalpy[i], 51, 14, 83)
				array_results_density_out_1[i] = wtrPTD(array_press2[i], array_results_temp_out[i], 51, 83, 7)
			}
			array_press_out[i] = array_press2[i]
			if (array_multiphase[i] == 1) {
				array_results_cav_index_1[i] = Math.min(100,(array_press_in[i]-array_press_out[i])/(array_press_in[i]-array_results_pressvap_1[i]+0.0001))
				if (array_results_cav_index_1[i] > 1.0){ array_results_cav_index_1[i] = "NA"}
			}
		}
	}
	
//---Determine Backpressure/Outlet Pressure for Steam Isolation Valve (if present)
// ---Based on a default set of valve indices and does not account for pipe reduction to valve---

// let cap_before_iso = []
// cap_before_iso = [...array_results_capacity]; // Shallow copy.(Sri)
// region Isolation Valve Calcs
let warning_choked_iso = []          //added

if (isolationValveAdd == "Yes") {
    let IsoCap_q = 0; let xT_IsoValve = 0.75; let Dx = 0; let Dp = 0;
	

    if (pceSty_Iso == "Contour") { xT_IsoValve = 0.72 }
    if (pceSty_Iso == "Ported Cage" || pceSty_Iso == "Window") { xT_IsoValve = 0.75 }
    if (pceSty_Iso == "USP") { xT_IsoValve = 0.71 }
    if (pceSty_Iso == "BDH" || pceSty_Iso == "BSH" || pceSty_Iso == "USH") { xT_IsoValve = 0.68 }
    let Ff = 0
    let Rho_l = 0
    let Rho_g = 0
    let dP_l = 0
    let dP_g = 0
    let k = 0
    let Fk = 1
    let x = 0
	let xT = 0.75
    let Fl = inputfields.Fl_Iso
    let Fd = inputfields.Fd_Iso
    let Cd = inputfields.Cd_Iso
    let Y = 0
    let Po = 0
    let MFR = 0
    let chi = 0
    let Qf = 0
    let N = 0
    let Re = 0
    let Fr = 0

    ratedCvValueIso = ratedCvValueIso / 1.155 // Convert to Kv
    for (let i = 0; i < number_conditions; i++) {
        if (condcheck[i] == 1) {
			array_press1_B[i] = array_press_out[i]             // revised
			array_press1_A[i] = array_press_in[i]
			array_den1_A = [...array_results_density_in_1]   // revised
			array_den1_B = [...array_results_density_in_1]   // revised 
            if (dual == "No") {

                // ---CAPACITY FOR SINGLE PHASE - LIQUID WATER---

                if (fluidtype_1 == "Water(Liquid)") {
                    if (isoConditionLocation == "Upstream of Isolation Valve") {						
						array_enthalpy1_B[i] = array_results_enthalpy[i]					
						Dp = (array_press_in[i] - array_press1_B[i]) / 2      //revised
                        for (let j = 0; j < 20; ++j) {
//							array_den1_B[i] =wtrPTD(array_press1_B[i],array_results_temp_in[i],51,83,7)
                            Ff = 0.96 - 0.28 * Math.pow(array_results_pressvap_1[i] / 220.64, 0.5)							
							if ((array_press_in[i] - array_press1_B[i]) < (Fl * Fl * (array_press_in[i] - Ff * array_results_pressvap_1[i]))) {  // revised
								array_results_capacity[i] = 3600 * array_results_massflow_1[i] / (31.6 * Math.pow((array_press_in[i] - array_press1_B[i]) * array_den1_B[i], 0.5))  // revised
								warning_choked_iso[i] = "None"
                            } else {
								Po = Ff * array_results_pressvap_1[i]
								array_results_capacity[i] = 3600 * array_results_massflow_1[i] / (31.6 * Fl * Math.pow((array_press_in[i] - Po) * array_den1_B[i], 0.5))
								warning_choked_iso[i] = "Choked Flow"
                            }											
                            if (array_results_capacity[i] > ratedCvValueIso) {
                                array_press1_B[i] -= Dp   // revised
                            }
                            else { 
                                array_press1_B[i] += Dp   // revised							
                            }
                            Dp /= 2
                        }					
                        
						array_den1_B[i] = wtrPTD(array_press1_B[i], array_results_temp_in[i], 51, 83, 7)
						array_temp1_B[i] = array_results_temp_in[i]
						// if (option_flow_1 != "MassFlow") {
						// 	array_results_massflow_1[i] = array_flow1[i] * array_den1_B[i]
						// }
						// x = Math.min(Fk * xT, (array_press1_B[i] - array_press2[i]) / array_press1_B[i])
						// Y = 1 - x / (3 * Fk * xT)
						// array_results_capacity[i] = 3600 * array_results_massflow_1[i] / (31.6 * Y * Math.pow(x * array_press1_B[i] * array_den1_B[i], 0.5))
                    }
                    else {
                        array_press1_A[i] = array_press_in[i] + 7
                        array_temp1_A[i] = array_results_temp_in[i]
                        Dp = ((array_press1_A[i] - array_press_in[i]) / 2)
                        for (let j = 0; j < 20; ++j) {
                            array_den1_A[i] = wtrPTD(array_press1_A[i],array_results_temp_in[i],51,83,7)
                            Ff = 0.96 - 0.28 * Math.pow(array_results_pressvap_1[i] / 220.64, 0.5)
                            if ((array_press1_A[i] - array_press_in[i]) < (Fl * Fl * (array_press1_A[i] - Ff * array_results_pressvap_1[i]))) {
                                Po = array_press_in[i]
                                array_results_capacity[i] = 3600 * array_results_massflow_1[i] / (31.6 * Math.pow((array_press1_A[i] - Po) * array_den1_A[i], 0.5))
								warning_choked_iso[i] = "None"
                            } else {
								Po = Ff * array_results_pressvap_1[i]
                                array_results_capacity[i] = 3600 * array_results_massflow_1[i] / (31.6 * Fl * Math.pow((array_press1_A[i] - Po) * array_den1_A[i], 0.5))
								warning_choked_iso[i] = "Choked Flow"
                            }
                            if (array_results_capacity[i] < ratedCvValueIso) {
                                array_press1_A[i] -= Dp
                            }
                            else {
                                array_press1_A[i] += Dp
                            }
                            Dp /= 2
                        }
						array_den1_A[i] = wtrPTD(array_press1_A[i],array_results_temp_in[i],51,83,7)
						array_temp1_A[i] = array_results_temp_in[i]
						if (option_flow_1 != "MassFlow") {
							array_results_massflow_1[i] = array_flow1[i] * array_den1_A[i]
						}
					//	x = Math.min(Fk * xT, (array_press1_A[i] - array_press2[i]) / array_press1_A[i])
					//	Y = 1 - x / (3 * Fk * xT)
					//	array_results_capacity[i] = 3600 * array_results_massflow_1[i] / (31.6 * Y * Math.pow(x * array_press1_A[i] * array_den1_A[i], 0.5))
                    }
                    // ---CAPACITY FOR SINGLE PHASE - VAPOR STEAM---

                } else if (fluidtype_1 == "Steam(Vapor)") {
					if (isoConditionLocation == "Upstream of Isolation Valve") {
						k = wtrPHG(array_press_in[i], array_results_enthalpy[i], 51, 14)						
						Fk = k / 1.4
						x = (Fk * xT_IsoValve) / 2
						Dx = x / 2
						array_enthalpy1_B[i] = array_results_enthalpy[i]					
                        for (let j = 0; j < 20; ++j) {
						//	array_den1_B[i] = wtrPHD(array_press1_B[i], array_enthalpy1_B[i], 51, 14, 7)
                            Y = 1 - x / (3 * Fk * xT_IsoValve)
                            array_results_capacity[i] = 3600 * array_results_massflow_1[i] / (31.6 * Y * Math.pow(x * array_press_in[i] * array_results_density_in_1[i], 0.5))
                            if (array_results_capacity[i] > ratedCvValueIso) {
                                x += Dx
                            }
                            else {
                                x -= Dx
                            }
                            Dx /= 2		
                        }
						array_press1_B[i] = array_press_in[i] * (1 - x)
						array_den1_B[i] = wtrPHD(array_press1_B[i], array_enthalpy1_B[i], 51, 14, 7)
                        array_temp1_B[i] = wtrPHT(array_press1_B[i], array_enthalpy1_B[i], 51, 14, 83)
						if(x >= Fk * xT_IsoValve * 0.99999) {warning_choked_iso[i] = "Choked Flow"} else {warning_choked_iso[i] = "None"}
						// x = Math.min(Fk * xT, (array_press1_B[i] - array_press2[i]) / array_press1_B[i])
						// Y = 1 - x / (3 * Fk * xT)
						// array_results_capacity[i] = 3600 * array_results_massflow_1[i] / (31.6 * Y * Math.pow(x * array_press1_B[i] * array_den1_B[i], 0.5))					
                    }
                    else {
                        array_press1_A[i] = array_press_in[i] + 7
                        array_enthalpy1_A[i] = array_results_enthalpy[i]
                        array_temp1_A[i] = wtrPHT(array_press1_A[i], array_enthalpy1_A[i], 51, 14, 83)
						
                        Dp = ((array_press1_A[i] - array_press_in[i]) / 2)
                        for (let j = 0; j < 20; ++j) {
							Fk = wtrPHG(array_press1_A[i],array_enthalpy1_A[i],51,14)/1.4
							
                            array_den1_A[i] = wtrPHD(array_press1_A[i], array_enthalpy1_A[i], 51, 14, 7)
                            x = Math.min(Fk * xT_IsoValve, (array_press1_A[i] - array_press_in[i]) / array_press1_A[i])							
                            Y = 1 - x / (3 * Fk * xT_IsoValve)
                            array_results_capacity[i] = 3600 * array_results_massflow_1[i] / (31.6 * Y * Math.pow(x * array_press1_A[i] * array_den1_A[i], 0.5))
                            if (array_results_capacity[i] < ratedCvValueIso) {
                                array_press1_A[i] -= Dp
                            }
                            else {
                                array_press1_A[i] += Dp
                            }
                            Dp /= 2
                        }
						array_den1_A[i] = wtrPHD(array_press1_A[i], array_enthalpy1_A[i], 51, 14, 7)
                        array_temp1_A[i] = wtrPHT(array_press1_A[i], array_enthalpy1_A[i], 51, 14, 83)
						if(x >= Fk * xT_IsoValve * 0.99999) {warning_choked_iso[i] = "Choked Flow"} else {warning_choked_iso[i] = "None"}
						// x = Math.min(Fk * xT, (array_press1_A[i] - array_press2[i]) / array_press1_A[i])
						// Y = 1 - x / (3 * Fk * xT)
						// array_results_capacity[i] = 3600 * array_results_massflow_1[i] / (31.6 * Y * Math.pow(x * array_press1_A[i] * array_den1_A[i], 0.5))
                    }

                    // ---CAPACITY FOR SINGLE PHASE - LIQUID DEFINED---

                } else if (fluidtype_1 == "Liquid(Defined)") {
                    if (Pcrit_def_1 <= array_results_pressvap_1[i]) { Ff = 0.68 } else { Ff = 0.96 - 0.28 * Math.pow(array_results_pressvap_1[i] / Pcrit_def_1, 0.5) }
                    if (isoConditionLocation == "Upstream of Isolation Valve") {
						array_den1_B[i] = wtrPTD(array_press1_B[i], array_results_temp_in[i], 51, 83, 7)
						Dp = (array_press_in[i] - array_press1_B[i]) / 2
                        for (let j = 0; j < 20; ++j) {
                            Qf = 3600 * array_results_massflow_1[i] / array_den1_B[i]
                            if (Cd > 0.016) { N = 0.00214 / Math.pow(Cd, 2) } else { N = 1 + 127 * Math.pow(Cd, 2 / 3) }
                            if (array_visc_user_1[i] == 0) {
                                Re = 10001
                            } else {
                                Re = 70.7 * Fd * Qf / ((array_visc_user_1[i] / array_den1_B[i]) * Math.pow(Qf * Math.pow(array_den1_B[i] / (1000 * (array_press1_B[i] - array_press2[i])), 0.5) * Fl, 0.5)) * Math.pow(Fl * Fl * Cd * Cd / 0.00214 + 1, 0.25)
                            }
                            if (Re < 10) {
                                Fr = 0.026 / Fl * Math.pow((N * Re), 0.5)
                            } else {
                                Fr = Math.min(1 + (0.33 * Math.pow(Fl, 0.5) / Math.pow(N, 0.25)) * (Math.log(Re / 10000) / Math.LN10), 0.026 / Fl * Math.pow(N * Re, 0.5))
                            }
                            Fr = Math.min(1, Fr)
                            if ((array_press_in[i] - array_press1_B[i]) < Math.pow((Fl / 1), 2) * (array_press_in[i] - Ff * array_results_pressvap_1[i])) {
                                array_results_capacity[i] = Qf / (1 * 1 * Fr + 0.00001) * Math.pow((array_den1_B[i] / (1000 * (array_press_in[i] - array_press1_B[i]) + 0.000001)), 0.5);
								warning_choked_iso[i] = "None";
                            } else {
                                array_results_capacity[i] = Qf / (1 * Fl * Fr + 0.00001) * Math.pow((array_den1_B[i] / (1000 * (array_press_in[i] - Ff * array_results_pressvap_1[i]) + 0.00001)), 0.5);
								warning_choked_iso[i] = "Choked Flow";
                            }
                            if (array_results_capacity[i] > ratedCvValueIso) {
                                array_press1_B[i] -= Dp
                            }
                            else {
                                array_press1_B[i] += Dp
                            }
                            Dp /= 2
                        }
                        
                        array_temp1_B[i] = array_results_temp_in[i]
                        array_den1_B[i] = wtrPTD(array_press1_B[i], array_results_temp_in[i], 51, 83, 7)
						if(array_results_pressvap_1[i] < array_press1_B[i]) {
							array_den1_B[i] = 1000 * gfb_const_1 * ((2 * (Tcrit_def_1+273.15) - (array_temp1_B[i]+273.15)) / (2 * (Tcrit_def_1+273.15) - tb_const_1))
						} else {
							compress_temp = compress(array_press1_B[i],array_temp1_B[i],Pcrit_def_1,Tcrit_def_1)
							array_den1_B[i] = MW_def_1 * array_press1_B[i] / (0.083143 * compress_temp * (array_temp1_B[i]+273.15) + 0.00001)
						}
						if(array_results_pressvap_1[i] < array_press2[i]) {
							array_results_density_out_1[i] = 1000 * gfb_const_1 * ((2 * (Tcrit_def_1+273.15) - (array_temp1_B[i]+273.15)) / (2 * (Tcrit_def_1+273.15) - tb_const_1))
						} else {
							compress_temp = compress(array_press2[i],array_temp1_B[i],Pcrit_def_1,Tcrit_def_1)
							array_results_density_out_1[i] = MW_def_1 * array_press2[i] / (0.083143 * compress_temp * (array_temp1_B[i]+273.15) + 0.00001)
						}
						if(option_flow_1 != "MassFlow"){
							array_results_massflow_1[i] = array_flow1[i] * array_den1_B[i]
						}
						// x = Math.min(Fk * xT, (array_press1_B[i] - array_press2[i]) / array_press1_B[i])
						// Y = 1 - x / (3 * Fk * xT)
						// array_results_capacity[i] = 3600 * array_results_massflow_1[i] / (31.6 * Y * Math.pow(x * array_press1_B[i] * array_den1_B[i], 0.5))
                    }
                    else {
                        array_press1_A[i] = array_press_in[i] + 7
                        array_temp1_A[i] = array_results_temp_in[i]
                        Dp = ((array_press1_A[i] - array_press_in[i]) / 2)
                        for (let j = 0; j < 20; ++j) {
							array_den1_A[i] = wtrPTD(array_press1_A[i], array_results_temp_in[i], 51, 83, 7)
                            Qf = 3600 * array_results_massflow_1[i] / array_den1_A[i]
                            if (Cd > 0.016) { N = 0.00214 / Math.pow(Cd, 2) } else { N = 1 + 127 * Math.pow(Cd, 2 / 3) }
                            if (array_visc_user_1[i] == 0) {
                                Re = 10001
                            } else {
                                Re = 70.7 * Fd * Qf / ((array_visc_user_1[i] / array_den1_A[i]) * Math.pow(Qf * Math.pow(array_den1_A[i] / (1000 * (array_press1_A[i] - array_press_in[i])), 0.5) * Fl, 0.5)) * Math.pow(Fl * Fl * Cd * Cd / 0.00214 + 1, 0.25)
                            }
                            if (Re < 10) {
                                Fr = 0.026 / Fl * Math.pow((N * Re), 0.5)
                            } else {
                                Fr = Math.min(1 + (0.33 * Math.pow(Fl, 0.5) / Math.pow(N, 0.25)) * (Math.log(Re / 10000) / Math.LN10), 0.026 / Fl * Math.pow(N * Re, 0.5))
                            }
                            Fr = Math.min(1, Fr)
                            if ((array_press1_A[i] - array_press_in[i]) < Math.pow((Fl / 1), 2) * (array_press1_A[i] - Ff * array_results_pressvap_1[i])) {
                                array_results_capacity[i] = Qf / (1 * 1 * Fr + 0.00001) * Math.pow((array_den1_A[i] / (1000 * (array_press1_A[i] - array_press_in[i]) + 0.000001)), 0.5)
								warning_choked_iso[i] = "None";
                            } else {
                                array_results_capacity[i] = Qf / (1 * Fl * Fr + 0.00001) * Math.pow((array_den1_A[i] / (1000 * (array_press1_A[i] - Ff * array_results_pressvap_1[i]) + 0.00001)), 0.5)
								warning_choked_iso[i] = "Choked Flow";
                            }
                            if (array_results_capacity[i] < ratedCvValueIso) {
                                array_press1_A[i] -= Dp
                            }
                            else {
                                array_press1_A[i] += Dp
                            }
                            Dp /= 2
                        }
						array_temp1_A[i] = array_results_temp_in[i]
                        array_den1_A[i] = wtrPTD(array_press1_A[i], array_temp1_A[i], 51, 83, 7)
						if(array_results_pressvap_1[i] < array_press1_A[i]) {
							array_den1_A[i] = 1000 * gfb_const_1 * ((2 * (Tcrit_def_1+273.15) - (array_temp1_A[i]+273.15)) / (2 * (Tcrit_def_1+273.15) - tb_const_1))
						} else {
							compress_temp = compress(array_press1_A[i],array_temp1_A[i],Pcrit_def_1,Tcrit_def_1)
							array_den1_A[i] = MW_def_1 * array_press1_A[i] / (0.083143 * compress_temp * (array_temp1_A[i]+273.15) + 0.00001)
						}
						if(array_results_pressvap_1[i] < array_press2[i]) {
							array_results_density_out_1[i] = 1000 * gfb_const_1 * ((2 * (Tcrit_def_1+273.15) - (array_temp1_A[i]+273.15)) / (2 * (Tcrit_def_1+273.15) - tb_const_1))
						} else {
							compress_temp = compress(array_press2[i],array_temp1_A[i],Pcrit_def_1,Tcrit_def_1)
							array_results_density_out_1[i] = MW_def_1 * array_press2[i] / (0.083143 * compress_temp * (array_temp1_A[i]+273.15) + 0.00001)
						}
						if(option_flow_1 != "MassFlow"){
							array_results_massflow_1[i] = array_flow1[i] * array_den1_A[i]
						}
						// x = Math.min(Fk * xT, (array_press1_A[i] - array_press2[i]) / array_press1_A[i])
						// Y = 1 - x / (3 * Fk * xT)
						// array_results_capacity[i] = 3600 * array_results_massflow_1[i] / (31.6 * Y * Math.pow(x * array_press1_A[i] * array_den1_A[i], 0.5))
						
                    }


                    // ---CAPACITY FOR SINGLE PHASE - LIQUID CUSTOM---

                } else if (fluidtype_1 == "Liquid(Custom)") {
                    if (Pcrit_user_1 == 0) { Pcrit_user_1 = 220 }
                    Ff = 0.96 - 0.28 * Math.pow(array_results_pressvap_1[i] / Pcrit_user_1, 0.5)					
                    if (isoConditionLocation == "Upstream of Isolation Valve") {
                    //  Dp = ((array_press1_B[i] - array_press2[i]) / 2)
						Dp = (array_press_in[i] - array_press1_B[i]) / 2
						if(option_den_liq_1 == "Density"){
							array_den1_B[i] = array_den_in_user_1[i]
							} else if(option_den_liq_1 == "Specific Gravity"){
							array_den1_B[i] = 1000 * array_SG_in_user_1[i]
							}
                        for (let j = 0; j < 20; ++j) {
                            Qf = 3600 * array_results_massflow_1[i] / array_den1_B[i]
                            if (Cd > 0.016) { N = 0.00214 / Math.pow(Cd, 2) } else { N = 1 + 127 * Math.pow(Cd, 2 / 3) }
                            if (array_visc_user_1[i] == 0) {
                                Re = 10001
                            } else {
                                Re = 70.7 * Fd * Qf / ((array_visc_user_1[i] / array_den1_B[i]) * Math.pow(Qf * Math.pow(array_den1_B[i] / (1000 * (array_press1_B[i] - array_press2[i])), 0.5) * Fl, 0.5)) * Math.pow(Fl * Fl * Cd * Cd / 0.00214 + 1, 0.25)
                            }
                            if (Re < 10) {
                                Fr = 0.026 / Fl * Math.pow((N * Re), 0.5)
                            } else {
                                Fr = Math.min(1 + (0.33 * Math.pow(Fl, 0.5) / Math.pow(N, 0.25)) * (Math.log(Re / 10000) / Math.LN10), 0.026 / Fl * Math.pow(N * Re, 0.5))
                            }
                            Fr = Math.min(1, Fr)
                            if ((array_press_in[i] - array_press1_B[i]) < Math.pow((Fl / 1), 2) * (array_press_in[i] - Ff * array_results_pressvap_1[i])) {
                                array_results_capacity[i] = Qf / (1 * 1 * Fr + 0.00001) * Math.pow((array_den1_B[i] / (1000 * (array_press_in[i] - array_press1_B[i]) + 0.000001)), 0.5)
								warning_choked_iso[i] = "None";
                            } else {
                                array_results_capacity[i] = Qf / (1 * Fl * Fr + 0.00001) * Math.pow((array_den1_B[i] / (1000 * (array_press_in[i] - Ff * array_results_pressvap_1[i]) + 0.00001)), 0.5)
								warning_choked_iso[i] = "Choked Flow";
                            }
                            if (array_results_capacity[i] > ratedCvValueIso) {
                                array_press1_B[i] -= Dp
                            }
                            else {
                                array_press1_B[i] += Dp
                            }
                            Dp /= 2
                        }
                        
                        array_temp1_B[i] = array_results_temp_in[i]
						if(option_flow_1 != "MassFlow"){
							array_results_massflow_1[i] = array_flow1[i] * array_den1_B[i]
							}
							// x = Math.min(Fk * xT, (array_press1_B[i] - array_press2[i]) / array_press1_B[i])
							// Y = 1 - x / (3 * Fk * xT)
							// array_results_capacity[i] = 3600 * array_results_massflow_1[i] / (31.6 * Y * Math.pow(x * array_press1_B[i] * array_den1_B[i], 0.5))
                    }
                    else {
                        array_press1_A[i] = array_press_in[i] + 7
                        array_temp1_A[i] = array_results_temp_in[i]
						if(option_den_liq_1 == "Density"){
							array_den1_A[i] = array_den_in_user_1[i]
							} else if(option_den_liq_1 == "Specific Gravity"){
							array_den1_A[i] = 1000 * array_SG_in_user_1[i]
							}
                        Dp = ((array_press1_A[i] - array_press_in[i]) / 2)
                        for (let j = 0; j < 20; ++j) {
                            Qf = 3600 * array_results_massflow_1[i] / array_den1_A[i]
                            if (Cd > 0.016) { N = 0.00214 / Math.pow(Cd, 2) } else { N = 1 + 127 * Math.pow(Cd, 2 / 3) }
                            if (array_visc_user_1[i] == 0) {
                                Re = 10001
                            } else {
                                Re = 70.7 * Fd * Qf / ((array_visc_user_1[i] / array_den1_A[i]) * Math.pow(Qf * Math.pow(array_den1_A[i] / (1000 * (array_press1_A[i] - array_press_in[i])), 0.5) * Fl, 0.5)) * Math.pow(Fl * Fl * Cd * Cd / 0.00214 + 1, 0.25)
                            }
                            if (Re < 10) {
                                Fr = 0.026 / Fl * Math.pow((N * Re), 0.5)
                            } else {
                                Fr = Math.min(1 + (0.33 * Math.pow(Fl, 0.5) / Math.pow(N, 0.25)) * (Math.log(Re / 10000) / Math.LN10), 0.026 / Fl * Math.pow(N * Re, 0.5))
                            }
                            Fr = Math.min(1, Fr)
                            if ((array_press1_A[i] - array_press_in[i]) < Math.pow((Fl / 1), 2) * (array_press1_A[i] - Ff * array_results_pressvap_1[i])) {
                                array_results_capacity[i] = Qf / (1 * 1 * Fr + 0.00001) * Math.pow((array_den1_A[i] / (1000 * (array_press1_A[i] - array_press_in[i]) + 0.000001)), 0.5)
								warning_choked_iso[i] = "None";
                            } else {
                                array_results_capacity[i] = Qf / (1 * Fl * Fr + 0.00001) * Math.pow((array_den1_A[i] / (1000 * (array_press1_A[i] - Ff * array_results_pressvap_1[i]) + 0.00001)), 0.5)
								warning_choked_iso[i] = "Choked Flow";
                            }
                            if (array_results_capacity[i] < ratedCvValueIso) {
                                array_press1_A[i] -= Dp
                            }
                            else {
                                array_press1_A[i] += Dp
                            }
                            Dp /= 2
                        }
						
							if(option_flow_1 != "MassFlow"){
							array_results_massflow_1[i] = array_flow1[i] * array_den1_A[i]
							}
							// x = Math.min(Fk * xT, (array_press1_A[i] - array_press2[i]) / array_press1_A[i])
							// Y = 1 - x / (3 * Fk * xT)
							// array_results_capacity[i] = 3600 * array_results_massflow_1[i] / (31.6 * Y * Math.pow(x * array_press1_A[i] * array_den1_A[i], 0.5))
                    }

                    // ---CAPACITY FOR SINGLE PHASE - GAS---

				} else if (fluidtype_1 == "Gas(Defined)" || fluidtype_1 == "Gas(Custom)") {
					Fk = array_ratio_SH_user_1[i] / 1.4
					if (isoConditionLocation == "Upstream of Isolation Valve") {
						x = (Fk * xT_IsoValve) / 2
						Dx = x / 2
						for (let j = 0; j < 20; ++j) {
							Y = 1 - x / (3 * Fk * xT_IsoValve)
							array_results_capacity[i] = 3600 * array_results_massflow_1[i] / (31.6 * Y * Math.pow(x * array_press_in[i] * array_results_density_in_1[i], 0.5))
							if (array_results_capacity[i] > ratedCvValueIso) {
								x += Dx
							}
							else {
								x -= Dx
							}
							Dx /= 2
						}
						if(x >= Fk * xT_IsoValve * 0.99999) {warning_choked_iso[i] = "Choked Flow"} else {warning_choked_iso[i] = "None"}
						array_press1_B[i] = array_press_in[i] * (1 - x)
						array_temp1_B[i] = array_results_temp_in[i]
						if (fluidtype_1 == "Gas(Defined)") {
							array_results_compress[i] = compress(array_press1_B[i], array_temp1_B[i], Pcrit_def_1, Tcrit_def_1)
						} else {
							if (option_comp_1 == "User Input Value") {
								array_results_compress[i] = array_compress_user_1[i]
							} else if (option_comp_1 == "Calculated") {
								if (inputfields.pcritu1 == 0 || inputfields.tcritu1 == 0) {
									array_results_compress[i] = 1.0
								} else {
									array_results_compress[i] = compress(array_press1_B[i], array_temp1_B[i], Pcrit_user_1, Tcrit_user_1)
								}
							} else if (option_comp_1 == "Assume = 1") {
								array_results_compress[i] = 1.0
							}
						}
						if (fluidtype_1 == "Gas(Defined)") {
							array_den1_B[i] = MW_def_1 * array_press1_B[i] / (0.083143 * array_results_compress[i] * (array_temp1_B[i] + 273.15))
						} else {
							if (option_den_gas_1 == "Density") {
								array_den1_B[i] = array_den_in_user_1[i]
							} else if (option_den_gas_1 == "Specific Gravity") {
								array_den1_B[i] = (array_SG_in_user_1[i] * 28.96) * array_press1_B[i] / (0.083143 * array_results_compress[i] * (array_temp1_B[i] + 273.15))
							} else if (option_den_gas_1 == "Molecular Weight") {
								array_den1_B[i] = array_MW_user_1[i] * array_press1_B[i] / (0.083143 * array_results_compress[i] * (array_temp1_B[i] + 273.15))
							}
						}
						array_results_density_out_1[i] = array_den1_B[i] * array_press2[i] / array_press1_B[i]
						if (option_flow_1 != "MassFlow" && fluidtype_1 != "Gas(Defined)" && option_den_gas_1 != "Molecular Weight") {
							array_results_massflow_1[i] = array_flow1[i] * array_den1_B[i] / (array_press1_B[i] / 1.01325) * ((array_temp1_B[i] + 273.15) / 273.15)
						}
						// x = Math.min(Fk * xT, (array_press1_B[i] - array_press2[i]) / array_press1_B[i])
						// Y = 1 - x / (3 * Fk * xT)						
						// array_results_capacity[i] = 3600 * array_results_massflow_1[i] / (31.6 * Y * Math.pow(x * array_press1_B[i] * array_den1_B[i], 0.5))
					}
					else {
						array_press1_A[i] = array_press_in[i] + 7
						Dp = ((array_press1_A[i] - array_press_in[i]) / 2)
						for (let j = 0; j < 20; ++j) {
							array_den1_A[i] = wtrPTD(array_press1_A[i], array_results_temp_in[i], 51, 83, 7)
							x = Math.min(Fk * xT_IsoValve, (array_press1_A[i] - array_press_in[i]) / array_press1_A[i])
							Y = 1 - x / (3 * Fk * xT_IsoValve)
							array_results_capacity[i] = 3600 * array_results_massflow_1[i] / (31.6 * Y * Math.pow(x * array_press1_A[i] * array_den1_A[i], 0.5))
							if (array_results_capacity[i] < ratedCvValueIso) {
								array_press1_A[i] -= Dp
							}
							else {
								array_press1_A[i] += Dp
							}
							Dp /= 2
						}
						if(x >= Fk * xT_IsoValve * 0.99999) {warning_choked_iso[i] = "Choked Flow"} else {warning_choked_iso[i] = "None"}
						array_temp1_A[i] = array_results_temp_in[i]

						if (fluidtype_1 == "Gas(Defined)") {
							array_results_compress[i] = compress(array_press1_A[i], array_temp1_A[i], Pcrit_def_1, Tcrit_def_1)
						} else {
							if (option_comp_1 == "User Input Value") {
								array_results_compress[i] = array_compress_user_1[i]
							} else if (option_comp_1 == "Calculated") {
								if (inputfields.pcritu1 == 0 || inputfields.tcritu1 == 0) {
									array_results_compress[i] = 1.0
								} else {
									array_results_compress[i] = compress(array_press1_A[i], array_temp1_A[i], Pcrit_user_1, Tcrit_user_1)
								}
							} else if (option_comp_1 == "Assume = 1") {
								array_results_compress[i] = 1.0
							}
						}
						if (fluidtype_1 == "Gas(Defined)") {
							array_den1_A[i] = MW_def_1 * array_press1_A[i] / (0.083143 * array_results_compress[i] * (array_temp1_A[i] + 273.15))
						} else {
							if (option_den_gas_1 == "Density") {
								array_den1_A[i] = array_den_in_user_1[i]
							} else if (option_den_gas_1 == "Specific Gravity") {
								array_den1_A[i] = (array_SG_in_user_1[i] * 28.96) * array_press1_A[i] / (0.083143 * array_results_compress[i] * (array_temp1_A[i] + 273.15))
							} else if (option_den_gas_1 == "Molecular Weight") {
								array_den1_A[i] = array_MW_user_1[i] * array_press1_A[i] / (0.083143 * array_results_compress[i] * (array_temp1_A[i] + 273.15))
							}
						}
						array_results_density_out_1[i] = array_den1_A[i] * array_press2[i] / array_press1_A[i]
						if (option_flow_1 != "MassFlow" && fluidtype_1 != "Gas(Defined)" && option_den_gas_1 != "Molecular Weight") {
							array_results_massflow_1[i] = array_flow1[i] * array_den1_A[i] / (array_press1_A[i] / 1.01325) * ((array_temp1_A[i] + 273.15) / 273.15)
						}
						// x = Math.min(Fk * xT, (array_press1_A[i] - array_press2[i]) / array_press1_A[i])
						// 	Y = 1 - x / (3 * Fk * xT)
						// 	array_results_capacity[i] = 3600 * array_results_massflow_1[i] / (31.6 * Y * Math.pow(x * array_press1_A[i] * array_den1_A[i], 0.5))
					}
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
                        if (isoConditionLocation == "Upstream of Isolation Valve") {
                            Dp = (array_press_in[i] - array_press1_B[i]) / 2
                            for (let j = 0; j < 20; ++j) {
                                Ff = 0.96 - 0.28 * Math.pow(array_press_in[i] / 220.64, 0.5)
                                Rho_l = wtrPQD(array_press_in[i], 0, 51, 7)
                                Rho_l = Rho_l / ((100 - array_quality[i]) / 100)
                                if ((array_press_in[i] - array_press1_B[i]) < (Fl * (array_press_in[i] - Ff * array_press_in[i]))) {
                                    dP_l = array_press_in[i] - array_press1_B[i]
                                } else {
                                    dP_l = Fl * Fl * (array_press_in[i] - array_press1_B[i])
                                }
                                k = wtrPQG(array_press1_B[i], 1, 51)
                                Fk = k / 1.4
                                x = Math.min(Fk * xT_IsoValve, (array_press_in[i] - array_press1_B[i]) / array_press_in[i])
                                Y = 1 - x / (3 * Fk * xT_IsoValve)
                                Rho_g = wtrPQD(array_press_in[i], 1, 51, 7)
                                if (array_quality[i] == 0) {
                                    Rho_g = 0
                                } else {
                                    Rho_g = Rho_g * Y * Y / (array_quality[i] / 100)
                                }
                                if ((array_press_in[i] - array_press1_B[i]) < (array_press_in[i] * Fk * xT_IsoValve)) {
                                    dP_g = array_press_in[i] - array_press1_B[i]
									warning_choked_iso[i] = "None";
                                } else {
                                    dP_g = array_press_in[i] * Fk * xT_IsoValve
									warning_choked_iso[i] = "Choked Flow";
                                }
                                array_results_capacity[i] = 3600 * array_results_massflow_1[i] * Math.pow((1 / (Rho_l * dP_l) + 1 / (Rho_g * dP_g)), 0.5) / 31.6
                                if (array_results_capacity[i] > ratedCvValueIso) {
                                    array_press1_B[i] -= Dp
                                }
                                else {
                                    array_press1_B[i] += Dp
                                }
                                Dp /= 2
                            }
							array_den1_B[i] = wtrPTD(array_press1_B[i], array_results_temp_in[i], 51, 83, 7)
                            array_temp1_B[i] = array_results_temp_in[i]
						// 	x = Math.min(Fk * xT, (array_press1_B[i] - array_press2[i]) / array_press1_B[i])
						// Y = 1 - x / (3 * Fk * xT)
						// array_results_capacity[i] = 3600 * array_results_massflow_1[i] / (31.6 * Y * Math.pow(x * array_press1_B[i] * array_den1_B[i], 0.5))

                        }
                        else {
                            for (let j = 0; j < 20; ++j) {
                                array_press1_A[i] = array_press_in[i] + 7
                                array_enthalpy1_A[i] = array_results_enthalpy[i]
                                Dp = ((array_press1_A[i] - array_press_in[i]) / 2)
                                Ff = 0.96 - 0.28 * Math.pow(array_press1_A[i] / 220.64, 0.5)
                                Rho_l = wtrPQD(array_press1_A[i], 0, 51, 7)
                                Rho_l = Rho_l / ((100 - array_quality[i]) / 100)
                                if ((array_press1_A[i] - array_press_in[i]) < (Fl * (array_press1_A[i] - Ff * array_press1_A[i]))) {
                                    dP_l = array_press1_A[i] - array_press_in[i]
                                } else {
                                    dP_l = Fl * Fl * (array_press1_A[i] - Ff * array_press1_A[i])
                                }
                                k = wtrPQG(array_press1_A[i], 1, 51)
                                Fk = k / 1.4
                                x = Math.min(Fk * xT_IsoValve, (array_press1_A[i] - array_press_in[i]) / array_press1_A[i])
                                Y = 1 - x / (3 * Fk * xT_IsoValve)
                                Rho_g = wtrPQD(array_press1_A[i], 1, 51, 7)
                                if (array_quality[i] == 0) {
                                    Rho_g = 0
                                } else {
                                    Rho_g = Rho_g * Y * Y / (array_quality[i] / 100)
                                }
                                if ((array_press1_A[i] - array_press_in[i]) < (array_press1_A[i] * Fk * xT_IsoValve)) {
                                    dP_g = array_press1_A[i] - array_press_in[i]
									warning_choked_iso[i] = "None";
                                } else {
                                    dP_g = array_press1_A[i] * Fk * xT_IsoValve
									warning_choked_iso[i] = "Choked Flow";
                                }
                                array_results_capacity[i] = 3600 * array_results_massflow_1[i] * Math.pow((1 / (Rho_l * dP_l) + 1 / (Rho_g * dP_g)), 0.5) / 31.6
                                if (array_results_capacity[i] < ratedCvValueIso) {
                                    array_press1_A[i] -= Dp
                                }
                                else {
                                    array_press1_A[i] += Dp
                                }
                                Dp /= 2
                            }
							array_den1_A[i] = wtrPTD(array_press1_A[i], array_results_temp_in[i], 51, 83, 7)
							array_temp1_A[i] = array_results_temp_in[i]
							// x = Math.min(Fk * xT, (array_press1_A[i] - array_press2[i]) / array_press1_A[i])
							// Y = 1 - x / (3 * Fk * xT)
							// array_results_capacity[i] = 3600 * array_results_massflow_1[i] / (31.6 * Y * Math.pow(x * array_press1_A[i] * array_den1_A[i], 0.5))
                        }

                        //---- ---CAPACITY FOR DUAL PHASE - WATER/STEAM - WATER ONLY---

                    } else if (array_multiphase[i] == 1) {
                        if (isoConditionLocation == "Upstream of Isolation Valve") {
							array_enthalpy1_B[i] = array_results_enthalpy[i]
                            Dp = ((array_press_in[i] - array_press1_B[i]) / 2)
                            for (let j = 0; j < 20; ++j) {
								array_den1_B[i] = wtrPHD(array_press_in[i], array_enthalpy1_B[i], 51, 14, 7)
                                Ff = 0.96 - 0.28 * Math.pow(array_results_pressvap_1[i] / 220.64, 0.5)
                                if ((array_press_in[i] - array_press1_B[i]) < (Fl * Fl * (array_press_in[i] - Ff * array_results_pressvap_1[i]))) {
                                    Po = array_press1_B[i]
                                    array_results_capacity[i] = 3600 * array_results_massflow_1[i] / (31.6 * Math.pow((array_press_in[i] - Po) * array_den1_B[i], 0.5))
									warning_choked_iso[i] = "None";
                                } else {
                                    Po = Ff * array_results_pressvap_1[i]
                                    array_results_capacity[i] = 3600 * array_results_massflow_1[i] / (31.6 * Fl * Math.pow((array_press_in[i] - Po) * array_den1_B[i], 0.5))
									warning_choked_iso[i] = "Choked Flow";
                                }

                                if (array_results_capacity[i] > ratedCvValueIso) {
                                    array_press1_B[i] -= Dp
                                }
                                else {
                                    array_press1_B[i] += Dp
                                }
                                Dp /= 2
                            }
                            array_den1_B[i] = wtrPTD(array_press1_B[i], array_results_temp_in[i], 51, 83, 7)
                            array_temp1_B[i] = array_results_temp_in[i]
						// 	x = Math.min(Fk * xT, (array_press1_B[i] - array_press2[i]) / array_press1_B[i])
						// Y = 1 - x / (3 * Fk * xT)
						// array_results_capacity[i] = 3600 * array_results_massflow_1[i] / (31.6 * Y * Math.pow(x * array_press1_B[i] * array_den1_B[i], 0.5))
                        }
                        else {
                            array_press1_A[i] = array_press_in[i] + 7
                            array_enthalpy1_A[i] = array_results_enthalpy[i]
                            Dp = ((array_press1_A[i] - array_press_in[i]) / 2)
                            for (let j = 0; j < 20; ++j) {
                                array_den1_A[i] = wtrPHD(array_press1_A[i], array_enthalpy1_A[i], 51, 14, 7)
                                Ff = 0.96 - 0.28 * Math.pow(array_results_pressvap_1[i] / 220.64, 0.5)
                                if ((array_press1_A[i] - array_press_in[i]) < (Fl * Fl * (array_press1_A[i] - Ff * array_results_pressvap_1[i]))) {
                                    Po = array_press_in[i]
                                    array_results_capacity[i] = 3600 * array_results_massflow_1[i] / (31.6 * Math.pow((array_press1_A[i] - Po) * array_den1_A[i], 0.5))
									warning_choked_iso[i] = "None";
                                } else {
                                    Po = Ff * array_results_pressvap_1[i]
                                    array_results_capacity[i] = 3600 * array_results_massflow_1[i] / (31.6 * Fl * Math.pow((array_press1_A[i] - Po) * array_den1_A[i], 0.5))
									warning_choked_iso[i] = "Choked Flow";
                                }
                                if (array_results_capacity[i] < ratedCvValueIso) {
                                    array_press1_A[i] -= Dp
                                }
                                else {
                                    array_press1_A[i] += Dp
                                }
                                Dp /= 2
                            }
							array_den1_A[i] = wtrPTD(array_press1_A[i], array_results_temp_in[i], 51, 83, 7)
							array_temp1_A[i] = array_results_temp_in[i]
							// x = Math.min(Fk * xT, (array_press1_A[i] - array_press2[i]) / array_press1_A[i])
							// Y = 1 - x / (3 * Fk * xT)
							// array_results_capacity[i] = 3600 * array_results_massflow_1[i] / (31.6 * Y * Math.pow(x * array_press1_A[i] * array_den1_A[i], 0.5))
                        }

                        //---- ---CAPACITY FOR DUAL PHASE - WATER/STEAM - STEAM ONLY---

                    } else if (array_multiphase[i] == 2) {
                        Fk = array_ratio_SH_user_1[i] / 1.4
                        if (isoConditionLocation == "Upstream of Isolation Valve") {
							k = wtrPHG(array_press_in[i], array_results_enthalpy[i], 51, 14)						
						Fk = k / 1.4
						x = (Fk * xT_IsoValve) / 2
						Dx = x / 2
						array_enthalpy1_B[i] = array_results_enthalpy[i]
                            for (let j = 0; j < 20; ++j) {
                                Y = 1 - x / (3 * Fk * xT_IsoValve)
								array_den1_B[i] = wtrPHD(array_press1_B[i], array_enthalpy1_B[i], 51, 14, 7)
                                array_results_capacity[i] = 3600 * array_results_massflow_1[i] / (31.6 * Y * Math.pow(x * array_press_in[i] * array_results_density_in_1[i], 0.5))

                                if (array_results_capacity[i] > ratedCvValueIso) {
                                    x += Dx
                                }
                                else {
                                    x -= Dx
                                }
                                Dx /= 2
								array_press1_B[i] = array_press1_B[i] * (1 - x)  
                            }
                        if(x >= Fk * xT_IsoValve * 0.99999) {warning_choked_iso[i] = "Choked Flow"} else {warning_choked_iso[i] = "None"}   
                        array_press1_B[i] = array_press_in[i] * (1 - x)
						array_den1_B[i] = wtrPHD(array_press1_B[i], array_enthalpy1_B[i], 51, 14, 7)
                        array_temp1_B[i] = wtrPHT(array_press1_B[i], array_enthalpy1_B[i], 51, 14, 83)
						// x = Math.min(Fk * xT, (array_press1_B[i] - array_press2[i]) / array_press1_B[i])
						// Y = 1 - x / (3 * Fk * xT)
						// array_results_capacity[i] = 3600 * array_results_massflow_1[i] / (31.6 * Y * Math.pow(x * array_press1_B[i] * array_den1_B[i], 0.5))
                        }
                        else {
                            array_press1_A[i] = array_press_in[i] + 7
                        array_enthalpy1_A[i] = array_results_enthalpy[i]
                        array_temp1_A[i] = wtrPHT(array_press1_A[i], array_enthalpy1_A[i], 51, 14, 83)
						
                        Dp = ((array_press1_A[i] - array_press_in[i]) / 2)
                        for (let j = 0; j < 20; ++j) {
							Fk = wtrPHG(array_press1_A[i],array_enthalpy1_A[i],51,14)/1.4
							
                            array_den1_A[i] = wtrPHD(array_press1_A[i], array_enthalpy1_A[i], 51, 14, 7)
                            x = Math.min(Fk * xT_IsoValve, (array_press1_A[i] - array_press_in[i]) / array_press1_A[i])							
                            Y = 1 - x / (3 * Fk * xT_IsoValve)
                            array_results_capacity[i] = 3600 * array_results_massflow_1[i] / (31.6 * Y * Math.pow(x * array_press1_A[i] * array_den1_A[i], 0.5))
                            if (array_results_capacity[i] < ratedCvValueIso) {
                                array_press1_A[i] -= Dp
                            }
                            else {
                                array_press1_A[i] += Dp
                            }
                            Dp /= 2
                        }
						if(x >= Fk * xT_IsoValve * 0.99999) {warning_choked_iso[i] = "Choked Flow"} else {warning_choked_iso[i] = "None"}
						array_den1_A[i] = wtrPHD(array_press1_A[i], array_enthalpy1_B[i], 51, 14, 7)
                        array_temp1_B[i] = wtrPHT(array_press1_A[i], array_enthalpy1_B[i], 51, 14, 83)
						// x = Math.min(Fk * xT, (array_press1_A[i] - array_press2[i]) / array_press1_A[i])
						// Y = 1 - x / (3 * Fk * xT)
						// array_results_capacity[i] = 3600 * array_results_massflow_1[i] / (31.6 * Y * Math.pow(x * array_press1_A[i] * array_den1_A[i], 0.5))
                        }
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
                        if (isoConditionLocation == "Upstream of Isolation Valve") {
                            Dp = ((array_press_in[i] - array_press1_B[i]) / 2)
                            for (let j = 0; j < 20; j++) {
                                dP_l = Math.min(array_press_in[i] - array_press1_B[i], Fl * Fl * (array_press_in[i] - Ff * array_results_pressvap_2[i]))
                                Fk = array_ratio_SH_user_1[i] / 1.4
                                dP_g = Math.min(array_press_in[i] - array_press1_B[i], Fl * Fl * Math.pow(Fk, 0.5) * xT_IsoValve * array_press_in[i])
                                Y = 1 - dP_g / array_press_in[i] / (3 * Fk * xT_IsoValve)
                                MFR = 3600 * (array_results_massflow_1[i] + array_results_massflow_2[i])
                                chi = (3600 * array_results_massflow_1[i]) / MFR
                                array_results_capacity[i] = MFR / 31.585 * Math.pow((chi / (Y * Y * dP_g * array_results_density_in_1[i])) + ((1 - chi) / (dP_l * array_results_density_in_2[i])), 0.5)
                                if (array_results_capacity[i] > ratedCvValueIso) {
                                    array_press1_B[i] -= Dp
                                }
                                else {
                                    array_press1_B[i] += Dp
                                }
                                Dp /= 2
                            }
                            array_enthalpy1_B[i] = array_results_enthalpy[i]
                            array_temp1_B[i] = array_results_temp_in[i]
							array_den1_B[i] = wtrPTD(array_press1_B[i], array_results_temp_in[i], 51, 83, 7)
							warning_choked_iso[i] = "Not Applicable"
                        }
                        else {
                            array_press1_A[i] = array_press_in[i] + 7
                            array_enthalpy1_A[i] = array_results_enthalpy[i]
                            
                            Dp = ((array_press1_A[i] - array_press_in[i]) / 2)
                            for (let j = 0; j < 20; j++) {
                                dP_l = Math.min(array_press1_A[i] - array_press_in[i], Fl * Fl * (array_press1_A[i] - Ff * array_results_pressvap_2[i]))
                                Fk = array_ratio_SH_user_1[i] / 1.4
                                dP_g = Math.min(array_press1_A[i] - array_press_in[i], Fl * Fl * Math.pow(Fk, 0.5) * xT_IsoValve * array_press1_A[i])
                                Y = 1 - dP_g / array_press1_A[i] / (3 * Fk * xT_IsoValve)
                                MFR = 3600 * (array_results_massflow_1[i] + array_results_massflow_2[i])
                                chi = (3600 * array_results_massflow_1[i]) / MFR
                                array_results_capacity[i] = MFR / 31.585 * Math.pow((chi / (Y * Y * dP_g * array_results_density_in_1[i])) + ((1 - chi) / (dP_l * array_results_density_in_2[i])), 0.5)
                                if (array_results_capacity[i] < ratedCvValueIso) {
                                    array_press1_A[i] -= Dp
                                }
                                else {
                                    array_press1_A[i] += Dp
                                }
                                Dp /= 2
                            }
							array_den1_A[i] = wtrPTD(array_press1_A[i], array_results_temp_in[i], 51, 83, 7)
							array_temp1_A[i] = array_results_temp_in[i]
							warning_choked_iso[i] = "Not Applicable"
                        }


                        // ---CAPACITY FOR DUAL PHASE - LIQUID/GAS - LIQUID ONLY---

                    } else if (array_multiphase[i] == 1) {
                        if (fluidtype_2 == "Liquid(Defined)") {
                            if (Pcrit_def_2 <= array_results_pressvap_2[i]) { Ff = 0.68 } else { Ff = 0.96 - 0.28 * Math.pow(array_results_pressvap_2[i] / Pcrit_def_2, 0.5) }
                        } else {
                            if (Pcrit_user_2 == 0) { Pcrit_user_2 = 220 }
                            Ff = 0.96 - 0.28 * Math.pow(array_results_pressvap_2[i] / Pcrit_user_2, 0.5)
                        }
                        if (isoConditionLocation == "Upstream of Isolation Valve") {
                            Dp = ((array_press_in[i] - array_press1_B[i]) / 2)
                            for (let j = 0; j < 20; j++) {
                                Qf = 3600 * array_results_massflow_2[i] / array_results_density_in_2[i]
                                if (Cd > 0.016) { N = 0.00214 / Math.pow(Cd, 2) } else { N = 1 + 127 * Math.pow(Cd, 2 / 3) }
                                if (array_visc_user_2[i] == 0) {
                                    Re = 10001
                                } else {
                                    Re = 70.7 * Fd * Qf / ((array_visc_user_2[i] / array_results_density_in_2[i]) * Math.pow(Qf * Math.pow(array_results_density_in_2[i] / (1000 * (array_press1_B[i] - array_press2[i])), 0.5) * Fl, 0.5)) * Math.pow(Fl * Fl * Cd * Cd / 0.00214 + 1, 0.25)
                                }
                                if (Re < 10) {
                                    Fr = 0.026 / Fl * Math.pow((N * Re), 0.5)
                                } else {
                                    Fr = Math.min(1 + (0.33 * Math.pow(Fl, 0.5) / Math.pow(N, 0.25)) * (Math.log(Re / 10000) / Math.LN10), 0.026 / Fl * Math.pow(N * Re, 0.5))
                                }
                                Fr = Math.min(1, Fr)
                                if ((array_press_in[i] - array_press1_B[i]) < Math.pow((Fl / 1), 2) * (array_press_in[i] - Ff * array_results_pressvap_2[i])) {
                                    array_results_capacity[i] = Qf / (1 * 1 * Fr + 0.00001) * Math.pow((array_results_density_in_2[i] / (1000 * (array_press_in[i] - array_press1_B[i]) + 0.000001)), 0.5)
									warning_choked_iso[i] = "None"
                                } else {
                                    array_results_capacity[i] = Qf / (1 * Fl * Fr + 0.00001) * Math.pow((array_results_density_in_2[i] / (1000 * (array_press_in[i] - Ff * array_results_pressvap_2[i]) + 0.00001)), 0.5)
									warning_choked_iso[i] = "Choked Flow"
                                }
                                if (array_results_capacity[i] > ratedCvValueIso) {
                                    array_press1_B[i] -= Dp
                                }
                                else {
                                    array_press1_B[i] += Dp
                                }
                                Dp /= 2
                            }
                            array_enthalpy1_B[i] = array_results_enthalpy[i]
                            array_temp1_B[i] = array_results_temp_in[i]							
							array_den1_B[i] = wtrPTD(array_press1_B[i], array_results_temp_in[i], 51, 83, 7)
                        }
                        else {
                            array_press1_A[i] = array_press_in[i] + 7
                            array_enthalpy1_A[i] = array_results_enthalpy[i]
                            Dp = ((array_press1_A[i] - array_press_in[i]) / 2)
                            for (let j = 0; j < 20; j++) {
                                Qf = 3600 * array_results_massflow_2[i] / array_results_density_in_2[i]
                                if (Cd > 0.016) { N = 0.00214 / Math.pow(Cd, 2) } else { N = 1 + 127 * Math.pow(Cd, 2 / 3) }
                                if (array_visc_user_2[i] == 0) {
                                    Re = 10001
                                } else {
                                    Re = 70.7 * Fd * Qf / ((array_visc_user_2[i] / array_results_density_in_2[i]) * Math.pow(Qf * Math.pow(array_results_density_in_2[i] / (1000 * (array_press1_A[i] - array_press_in[i])), 0.5) * Fl, 0.5)) * Math.pow(Fl * Fl * Cd * Cd / 0.00214 + 1, 0.25)
                                }
                                if (Re < 10) {
                                    Fr = 0.026 / Fl * Math.pow((N * Re), 0.5)
                                } else {
                                    Fr = Math.min(1 + (0.33 * Math.pow(Fl, 0.5) / Math.pow(N, 0.25)) * (Math.log(Re / 10000) / Math.LN10), 0.026 / Fl * Math.pow(N * Re, 0.5))
                                }
                                Fr = Math.min(1, Fr)
                                if ((array_press1_A[i] - array_press_in[i]) < Math.pow((Fl / 1), 2) * (array_press1_A[i] - Ff * array_results_pressvap_2[i])) {
                                    array_results_capacity[i] = Qf / (1 * 1 * Fr + 0.00001) * Math.pow((array_results_density_in_2[i] / (1000 * (array_press1_A[i] - array_press_in[i]) + 0.000001)), 0.5)
									warning_choked_iso[i] = "None"
                                } else {
                                    array_results_capacity[i] = Qf / (1 * Fl * Fr + 0.00001) * Math.pow((array_results_density_in_2[i] / (1000 * (array_press1_A[i] - Ff * array_results_pressvap_2[i]) + 0.00001)), 0.5)
									warning_choked_iso[i] = "Choked Flow"
                                }
                                if (array_results_capacity[i] < ratedCvValueIso) {
                                    array_press1_A[i] -= Dp
                                }
                                else {
                                    array_press1_A[i] += Dp
                                }
                                Dp /= 2
                            }
							
							array_den1_A[i] = wtrPTD(array_press1_A[i], array_results_temp_in[i], 51, 83, 7)
                            array_temp1_A[i] = array_results_temp_in[i]
                        }


                        // ---CAPACITY FOR DUAL PHASE - LIQUID/GAS - GAS ONLY---

                    } else if (array_multiphase[i] == 2) {
                        Fk = array_ratio_SH_user_1[i] / 1.4
                        if (isoConditionLocation == "Upstream of Isolation Valve") {
                            x = (Fk * xT_IsoValve) / 2
                            Dx = x / 2
							array_den1_B[i] = wtrPTD(array_press_in[i], array_results_temp_in[i], 51, 83, 7)
                            for (let j = 0; j < 20; ++j) {								
                                Y = 1 - x / (3 * Fk * xT_IsoValve)
                                array_results_capacity[i] = 3600 * array_results_massflow_1[i] / (31.6 * Y * Math.pow(x * array_press_in[i] * array_den1_B[i], 0.5))
                                if (array_results_capacity[i] > ratedCvValueIso) {
                                    x += Dx
                                }
                                else {
                                    x -= Dx
                                }
                                Dx /= 2
                            }
							if(x >= Fk * xT_IsoValve * 0.99999) {warning_choked_iso[i] = "Choked Flow"} else {warning_choked_iso[i] = "None"}
							array_press1_B[i] = array_press1_B[i] * (1 - x)
                            array_enthalpy1_B[i] = array_results_enthalpy[i]
                            array_temp1_B[i] = array_results_temp_in[i]
							array_den1_B[i] = wtrPTD(array_press1_B[i], array_results_temp_in[i], 51, 83, 7)
							array_results_capacity[i] = 3600 * array_results_massflow_1[i] / (31.6 * Y * Math.pow(x * array_press1_B[i] * array_den1_B[i], 0.5))
                        }
                        else {
                            array_press1_A[i] = array_press_in[i] + 7
                            Dp = ((array_press1_A[i] - array_press_in[i]) / 2)
                            for (let j = 0; j < 20; ++j) {
								array_den1_A[i] = wtrPTD(array_press1_A[i], array_results_temp_in[i], 51, 83, 7)
                                x = Math.min(Fk * xT_IsoValve, (array_press1_A[i] - array_press_in[i]) / array_press1_A[i])
                                Y = 1 - x / (3 * Fk * xT_IsoValve)
                                array_results_capacity[i] = 3600 * array_results_massflow_1[i] / (31.6 * Y * Math.pow(x * array_press1_A[i] * array_den1_A[i], 0.5))
                                if (array_results_capacity[i] < ratedCvValueIso) {
                                    array_press1_A[i] -= Dp
                                }
                                else {
                                    array_press1_A[i] += Dp
                                }
                                Dp /= 2
                            }
							if(x >= Fk * xT_IsoValve * 0.99999) {warning_choked_iso[i] = "Choked Flow"} else {warning_choked_iso[i] = "None"}
							array_press1_A[i] = array_press1_A[i] * (1 - x)
                            array_temp1_A[i] = array_results_temp_in[i]
							array_den1_A[i] = wtrPTD(array_press1_A[i], array_results_temp_in[i], 51, 83, 7)
							array_results_capacity[i] = 3600 * array_results_massflow_1[i] / (31.6 * Y * Math.pow(x * array_press1_A[i] * array_den1_A[i], 0.5))
                        }
                    }
                }
            }
        }
		array_press1_B[i] = Math.max(array_press1_B[i], array_press_out[i])  // If the calculated pressure is less than P2, P2 would be the minimum applicable pressure to the pressure out for isolation valve
    }
}

// array_results_capacity = cap_before_iso

	if (isolationValveAdd == "Yes") {
		if (isoConditionLocation == "Upstream of Isolation Valve") {
			array_press1_A = [...array_press_in]
			array_temp1_A = [...array_results_temp_in]
			array_enthalpy1_A = [...array_results_enthalpy]
			array_den1_A = [...array_results_density_in_1]

			array_press_in = [...array_press1_B]
			array_results_temp_in = [...array_temp1_B]
			array_results_enthalpy = [...array_enthalpy1_B]
			array_results_density_in_1 = [...array_den1_B]
		}
		
	};


	// ---Determine Fluid State at Inlet & Outlet for Single Phase Flow---
	// ---Cavitation Potential is based on assumption of single stage cage, Kc = 0.8
	// ---Defines fluidstate index
	// --- Index 0 = ""
	// --- Index 1 = "Liquid"
	// --- Index 2 = "Gas"
	// --- Index 3 = "Cavitating"
	// --- Index 4 = "Flashing"
	// --- Index 5 = "Superheated Steam"
	// --- Index 6 = "Saturated Steam"
	
	if(dual == "No"){
		for(let i = 0; i < number_conditions; i++) {
            if (condcheck[i] != 1) { continue }
			else{
				
				if(fluidtype_1 == "Water(Liquid)" || fluidtype_1 == "Liquid(Defined)" || fluidtype_1 == "Liquid(Custom)"){	
					if(array_press_out[i] > array_results_pressvap_1[i] && array_results_cav_index_1[i] < 0.8){
						array_results_fluidstate_1[i] = 1
					} else if(array_press_out[i] > array_results_pressvap_1[i] && array_results_cav_index_1[i] >= 0.8){
						array_results_fluidstate_1[i] = 3
					} else if(array_press_out[i] <= array_results_pressvap_1[i]){
						array_results_fluidstate_1[i] = 4
					} else if(array_press_in[i] > array_results_pressvap_1[i]){
						array_results_fluidstate_1[i] = 5
					}
				} else if(fluidtype_1 == "Steam(Vapor)"){
					if(array_press_in[i] < array_results_pressvap_1[i] || array_temp[i] > Tcrit_def_1){
						array_results_fluidstate_1[i] = 5
					} else if(array_press_in[i] > array_results_pressvap_1[i]){				
						array_results_fluidstate_1[i] = 1
					} else if(array_press_in[i] = array_results_pressvap_1[i]){					
						array_results_fluidstate_1[i] = 6
					}
				} else if(fluidtype_1 == "Gas(Defined)"){
					if(array_temp[i] < Tcrit_def_1 && array_press_in[i] > array_results_pressvap_1[i]){
						array_results_fluidstate_1[i] = 1
					} else {
						array_results_fluidstate_1[i] = 2
					}
				} else if(fluidtype_1 == "Gas(Custom)"){
					array_results_fluidstate_1[i] = 2
				}
			}
		}
	} else {
		for(var i = 0; i < number_conditions; i++) {
            if (condcheck[i] != 1) { continue }
			else{
				if(fluidgroup == "Water/Steam"){
					if(array_multiphase[i] == 0){			
						array_results_fluidstate_1[i] = 6
					} else if(array_multiphase[i] == 1){
						if(array_press_out[i] > array_results_pressvap_1[i] && array_results_cav_index_1[i] < 0.8){
							array_results_fluidstate_1[i] = 1
						} else if(array_press_out[i] > array_results_pressvap_1[i] && array_results_cav_index_1[i] >= 0.8){
							array_results_fluidstate_1[i] = 3
						} else if(array_press_out[i] <= array_results_pressvap_1[i]){
							array_results_fluidstate_1[i] = 4
						} else if(array_press_in[i] > array_results_pressvap_1[i]){
							array_results_fluidstate_1[i] = 5
						}		
					} else if(array_multiphase[i] == 2){
						if(array_press_in[i] < array_results_pressvap_1[i] || array_temp[i] > Tcrit_def_1){
							array_results_fluidstate_1[i] = 5
						} else if(array_press_in[i] > array_results_pressvap_1[i]){				
							array_results_fluidstate_1[i] = 1
						} else if(array_press_in[i] = array_results_pressvap_1[i]){					
							array_results_fluidstate_1[i] = 6						
						}
					}
				} else {
					if(array_multiphase[i] == 0){			
						if(fluidtype_1 == "Gas(Defined)"){
							if(array_temp[i] < Tcrit_def_1 && array_press_in[i] > array_results_pressvap_1[i]){
								array_results_fluidstate_1[i] = 1
							} else {
								array_results_fluidstate_1[i] = 2
							}
						} else if(fluidtype_1 == "Gas(Custom)"){
							array_results_fluidstate_1[i] = 2
						}
						if(array_press_out[i] > array_results_pressvap_2[i] && array_results_cav_index_2[i] < 0.8){
							array_results_fluidstate_2[i] = 1
						} else if(array_press_out[i] > array_results_pressvap_2[i] && array_results_cav_index_2[i] >= 0.8){
							array_results_fluidstate_2[i] = 3
						} else if(array_press_out[i] <= array_results_pressvap_2[i]){
							array_results_fluidstate_2[i] = 4
						} else if(array_press_in[i] > array_results_pressvap_2[i]){
							array_results_fluidstate_2[i] = 5
						}
					} else if(array_multiphase[i] == 2){
						if(fluidtype_1 == "Gas(Defined)"){
							if(array_temp[i] < Tcrit_def_1 && array_press_in[i] > array_results_pressvap_1[i]){
								array_results_fluidstate_1[i] = 1
							} else {
								array_results_fluidstate_1[i] = 2
							}
						} else if(fluidtype_1 == "Gas(Custom)"){
							array_results_fluidstate_1[i] = 2
						}
					} else if(array_multiphase[i] == 1){
						if(array_press_out[i] > array_results_pressvap_2[i] && array_results_cav_index_2[i] < 0.8){
							array_results_fluidstate_2[i] = 1
						} else if(array_press_out[i] > array_results_pressvap_2[i] && array_results_cav_index_2[i] >= 0.8){
							array_results_fluidstate_2[i] = 3
						} else if(array_press_out[i] <= array_results_pressvap_2[i]){
							array_results_fluidstate_2[i] = 4
						} else if(array_press_in[i] > array_results_pressvap_2[i]){
							array_results_fluidstate_2[i] = 5
						}
					}
				}
			}
		}
	}
	
	// ---Determine Preliminary Capacity Estimate------
	// ---Based on a default set of valve indices and does not account for pipe reduction to valve---
	// ---xT = 0.75, Fl = 0.9
	
	var Ff = 0
	var Rho_l = 0
	var Rho_g = 0
	var dP_l = 0
	var dP_g = 0
	var k = 0
	var Fk = 1
	var x = 0
	var xT = 0.75
	var Fl = 0.9
	var Fd = 0.09
	var Cd = 0.0155
	var Y = 0
	var Po = 0
	var MFR = 0
	var chi = 0
	var Qf = 0
	var N = 0
	var Re = 0
	var Fr = 0
	
	for(var i = 0; i < number_conditions; i++) {
        if (condcheck[i] != 1) { continue }
		else{			
			if(dual == "No"){		
	
				// ---CAPACITY FOR SINGLE PHASE - LIQUID WATER---
				
							if(fluidtype_1 == "Water(Liquid)"){
								Ff = 0.96 - 0.28 * Math.pow(array_results_pressvap_1[i]/220.64,0.5)	
								if((array_press_in[i] - array_press_out[i]) < (Fl * Fl * (array_press_in[i] - Ff * array_results_pressvap_1[i]))) {					
									Po = array_press_out[i]
									array_results_capacity[i] = 3600 * array_results_massflow_1[i] / (31.6 * Math.pow((array_press_in[i] - Po) * array_results_density_in_1[i],0.5))
								} else {
									Po = Ff * array_results_pressvap_1[i]
									array_results_capacity[i] = 3600 * array_results_massflow_1[i] / (31.6 * Fl * Math.pow((array_press_in[i] - Po) * array_results_density_in_1[i],0.5))
								}
								
				// ---CAPACITY FOR SINGLE PHASE - VAPOR STEAM---
								
							} else if(fluidtype_1 == "Steam(Vapor)"){
								k = Math.min(1.4,wtrPTG(array_press_in[i],array_results_temp_in[i],51,83))
								Fk = k / 1.4
								x = Math.min(Fk * xT, (array_press_in[i] - array_press_out[i])/array_press_in[i])
								Y = 1 - x / (3 * Fk * xT)
								array_results_capacity[i] = 3600 * array_results_massflow_1[i] / (31.6 * Y * Math.pow(array_press_in[i] * x * array_results_density_in_1[i],0.5))          
				// ---CAPACITY FOR SINGLE PHASE - LIQUID DEFINED---
				
							} else if(fluidtype_1 == "Liquid(Defined)"){
								if(Pcrit_def_1 <= array_results_pressvap_1[i]){ Ff = 0.68 } else { Ff = 0.96-0.28*Math.pow(array_results_pressvap_1[i]/Pcrit_def_1,0.5) }	
								Qf = 3600 * array_results_massflow_1[i] / array_results_density_in_1[i]
								if(Cd > 0.016){ N = 0.00214 / Math.pow(Cd,2) } else { N = 1 + 127 * Math.pow(Cd,2/3) }
								if(array_visc_user_1[i] == 0){ 
									Re = 10001 
								} else { 
									Re = 70.7 * Fd  * Qf / ((array_visc_user_1[i] / array_results_density_in_1[i]) * Math.pow(Qf * Math.pow(array_results_density_in_1[i] / (1000 * (array_press_in[i] - array_press_out[i])),0.5)*Fl,0.5)) * Math.pow(Fl * Fl * Cd * Cd / 0.00214 + 1,0.25) 
								}
								if (Re < 10) {
									Fr = 0.026 / Fl * Math.pow((N * Re),0.5)
								} else {
									   Fr = Math.min(1 + (0.33 * Math.pow(Fl,0.5) / Math.pow(N,0.25)) * (Math.log(Re / 10000)/Math.LN10), 0.026 / Fl * Math.pow(N * Re,0.5))
								}  
								Fr = Math.min(1, Fr)
								if ((array_press_in[i] - array_press_out[i]) < Math.pow((Fl/1),2) * (array_press_in[i] - Ff * array_results_pressvap_1[i])) {
									 array_results_capacity[i] = Qf / (1 * 1 * Fr + 0.00001) * Math.pow((array_results_density_in_1[i] / (1000 * (array_press_in[i] - array_press_out[i]) + 0.000001)),0.5)
								} else {
									 array_results_capacity[i] = Qf / (1 * Fl * Fr + 0.00001) * Math.pow((array_results_density_in_1[i] / (1000 * (array_press_in[i] - Ff * array_results_pressvap_1[i])+0.00001)),0.5)
								}
								
				// ---CAPACITY FOR SINGLE PHASE - LIQUID CUSTOM---
				
							} else if(fluidtype_1 == "Liquid(Custom)"){
								if(Pcrit_user_1 == 0){ Pcrit_user_1 = 220 }
								Ff = 0.96-0.28*Math.pow(array_results_pressvap_1[i]/Pcrit_user_1,0.5)	
								Qf = 3600 * array_results_massflow_1[i] / array_results_density_in_1[i]
								if(Cd > 0.016){ N = 0.00214 / Math.pow(Cd,2) } else { N = 1 + 127 * Math.pow(Cd,2/3) }
								if(array_visc_user_1[i] == 0){ 
									Re = 10001 
								} else { 
									Re = 70.7 * Fd  * Qf / ((array_visc_user_1[i] / array_results_density_in_1[i]) * Math.pow(Qf * Math.pow(array_results_density_in_1[i] / (1000 * (array_press_in[i] - array_press_out[i])),0.5)*Fl,0.5)) * Math.pow(Fl * Fl * Cd * Cd / 0.00214 + 1,0.25) 
								}
								if (Re < 10) {
									Fr = 0.026 / Fl * Math.pow((N * Re),0.5)
								} else {
									   Fr = Math.min(1 + (0.33 * Math.pow(Fl,0.5) / Math.pow(N,0.25)) * (Math.log(Re / 10000)/Math.LN10), 0.026 / Fl * Math.pow(N * Re,0.5))
								}  
								Fr = Math.min(1, Fr)
								if ((array_press_in[i] - array_press_out[i]) < Math.pow((Fl/1),2) * (array_press_in[i] - Ff * array_results_pressvap_1[i])) {
									 array_results_capacity[i] = Qf / (1 * 1 * Fr + 0.00001) * Math.pow((array_results_density_in_1[i] / (1000 * (array_press_in[i] - array_press_out[i]) + 0.000001)),0.5)
								} else {
									 array_results_capacity[i] = Qf / (1 * Fl * Fr + 0.00001) * Math.pow((array_results_density_in_1[i] / (1000 * (array_press_in[i] - Ff * array_results_pressvap_1[i])+0.00001)),0.5)
								}
				
				// ---CAPACITY FOR SINGLE PHASE - GAS---
								
							} else if(fluidtype_1 == "Gas(Defined)" || fluidtype_1 == "Gas(Custom)"){
								Fk = array_ratio_SH_user_1[i] / 1.4
								x = Math.min(Fk * xT, (array_press_in[i] - array_press_out[i])/array_press_in[i])
								Y = 1 - x / (3 * Fk * xT)
								array_results_capacity[i] = 3600 * array_results_massflow_1[i] / (31.6 * Y * Math.pow(x * array_press_in[i] * array_results_density_in_1[i],0.5))
							}
						} else {
				
				// ---CAPACITY FOR DUAL PHASE - WATER/STEAM - MIXTURE---
				
							if(fluidgroup == "Water/Steam"){
								if(array_multiphase[i] == 0){
									if(array_quality[i]>99.9){
										array_quality[i] = 99.9
									} else if(array_quality[i]<0.1){
										array_quality[i] = 0.1
									}
									Ff = 0.96 - 0.28 * Math.pow(array_press_in[i]/220.64,0.5)		
									Rho_l = wtrPQD(array_press_in[i],0,51,7)
									Rho_l = Rho_l / ((100 - array_quality[i])/100)
									if((array_press_in[i] - array_press_out[i]) < (Fl * (array_press_in[i] - Ff * array_press_in[i]))) {
										dP_l = array_press_in[i] - array_press_out[i]
									} else {
										dP_l = Fl * Fl * (array_press_in[i] - Ff * array_press_in[i])
									}
									k = wtrPQG(array_press_in[i],1,51)
									Fk = k / 1.4
									x = Math.min(Fk * xT, (array_press_in[i] - array_press_out[i])/array_press_in[i])
									Y = 1 - x / (3 * Fk * xT)
									Rho_g = wtrPQD(array_press_in[i],1,51,7)
									if(array_quality[i] == 0){
										Rho_g = 0
									} else {
										Rho_g = Rho_g * Y * Y / (array_quality[i]/100)
									}
									if((array_press_in[i] - array_press_out[i]) < (array_press_in[i] * Fk * xT)){
										dP_g = array_press_in[i] - array_press_out[i]								
									} else {
										dP_g = array_press_in[i] * Fk * xT
									}
									array_results_capacity[i] = 3600 * array_results_massflow_1[i] * Math.pow((1 / (Rho_l * dP_l) + 1 / (Rho_g * dP_g)),0.5) / 31.6
				
				//---- ---CAPACITY FOR DUAL PHASE - WATER/STEAM - WATER ONLY---
				
								} else if(array_multiphase[i] == 1){
									Ff = 0.96 - 0.28 * Math.pow(array_results_pressvap_1[i]/220.64,0.5)	
									if((array_press_in[i] - array_press_out[i]) < (Fl * Fl * (array_press_in[i] - Ff * array_results_pressvap_1[i]))) {
										Po = array_press_out[i]
										array_results_capacity[i] = 3600 * array_results_massflow_1[i] / (31.6 * Math.pow((array_press_in[i] - Po) * array_results_density_in_1[i],0.5))
									} else {
										Po = Ff * array_results_pressvap_1[i]
										array_results_capacity[i] = 3600 * array_results_massflow_1[i] / (31.6 * Fl * Math.pow((array_press_in[i] - Po) * array_results_density_in_1[i],0.5))
									}
				
				//---- ---CAPACITY FOR DUAL PHASE - WATER/STEAM - STEAM ONLY---
				
								} else if(array_multiphase[i] == 2){
									k = wtrPTG(array_press_in[i],array_results_temp_in[i],51,83)
									Fk = k / 1.4
									x = Math.min(Fk * xT, (array_press_in[i] - array_press_out[i])/array_press_in[i])
									Y = 1 - x / (3 * Fk * xT)
									array_results_capacity[i] = 3600 * array_results_massflow_1[i] / (31.6 * Y * Math.pow(array_press_in[i] * x * array_results_density_in_1[i],0.5))
								}
				
				// ---CAPACITY FOR DUAL PHASE - LIQUID/GAS - MIXTURE---
				
							} else if(fluidgroup == "Liquid/Gas"){
								if(array_multiphase[i] == 0){
									if(fluidtype_2 == "Liquid(Defined)"){
										Ff = 0.96-0.28*Math.pow(array_results_pressvap_2[i]/Pcrit_def_2,0.5)	
									} else {
										if(Pcrit_user_2 == 0){ Pcrit_user_2 = 220 }
										Ff = 0.96-0.28*Math.pow(array_results_pressvap_2[i]/Pcrit_user_2,0.5)	
									}
									dP_l = Math.min(array_press_in[i] - array_press_out[i],Fl * Fl * (array_press_in[i] - Ff * 	array_results_pressvap_2[i]))
									Fk = array_ratio_SH_user_1[i] / 1.4
									dP_g = Math.min(array_press_in[i] - array_press_out[i],Fl * Fl * Math.pow(Fk,0.5) * xT * array_press_in[i])
									Y = 1 - dP_g / array_press_in[i] / (3 * Fk * xT)
									MFR = 3600 * (array_results_massflow_1[i] + array_results_massflow_2[i])
									chi = (3600 * array_results_massflow_1[i]) / MFR
									array_results_capacity[i] = MFR / 31.585 * Math.pow((chi/(Y*Y*dP_g*array_results_density_in_1[i]))+((1-chi)/(dP_l*array_results_density_in_2[i])),0.5)
				
				// ---CAPACITY FOR DUAL PHASE - LIQUID/GAS - LIQUID ONLY---
				
								} else if(array_multiphase[i] == 1){
									if(fluidtype_2 == "Liquid(Defined)"){
										if(Pcrit_def_2 <= array_results_pressvap_2[i]){ Ff = 0.68 } else { Ff = 0.96-0.28*Math.pow(array_results_pressvap_2[i]/Pcrit_def_2,0.5) }	
									} else {
										if(Pcrit_user_2 == 0){ Pcrit_user_2 = 220 }
										Ff = 0.96-0.28*Math.pow(array_results_pressvap_2[i]/Pcrit_user_2,0.5)	
									}
									Qf = 3600 * array_results_massflow_2[i] / array_results_density_in_2[i]
									if(Cd > 0.016){ N = 0.00214 / Math.pow(Cd,2) } else { N = 1 + 127 * Math.pow(Cd,2/3) }
									if(array_visc_user_2[i] == 0){ 
										Re = 10001 
									} else { 
										Re = 70.7 * Fd  * Qf / ((array_visc_user_2[i] / array_results_density_in_2[i]) * Math.pow(Qf * Math.pow(array_results_density_in_2[i] / (1000 * (array_press_in[i] - array_press_out[i])),0.5)*Fl,0.5)) * Math.pow(Fl * Fl * Cd * Cd / 0.00214 + 1,0.25) 
									}
									if (Re < 10) {
										Fr = 0.026 / Fl * Math.pow((N * Re),0.5)
									} else {
										   Fr = Math.min(1 + (0.33 * Math.pow(Fl,0.5) / Math.pow(N,0.25)) * (Math.log(Re / 10000)/Math.LN10), 0.026 / Fl * Math.pow(N * Re,0.5))
									}  
									Fr = Math.min(1, Fr)
									if ((array_press_in[i] - array_press_out[i]) < Math.pow((Fl/1),2) * (array_press_in[i] - Ff * array_results_pressvap_2[i])) {
										 array_results_capacity[i] = Qf / (1 * 1 * Fr + 0.00001) * Math.pow((array_results_density_in_2[i] / (1000 * (array_press_in[i] - array_press_out[i]) + 0.000001)),0.5)
									} else {
										 array_results_capacity[i] = Qf / (1 * Fl * Fr + 0.00001) * Math.pow((array_results_density_in_2[i] / (1000 * (array_press_in[i] - Ff * array_results_pressvap_2[i])+0.00001)),0.5)
									}
				
				// ---CAPACITY FOR DUAL PHASE - LIQUID/GAS - GAS ONLY---
				
								} else if(array_multiphase[i] == 2){
									Fk = array_ratio_SH_user_1[i] / 1.4
									x = Math.min(Fk * xT, (array_press_in[i] - array_press_out[i])/array_press_in[i])
									Y = 1 - x / (3 * Fk * xT)
									array_results_capacity[i] = 3600 * array_results_massflow_1[i] / (31.6 * Y * Math.pow(x * array_press_in[i] * array_results_density_in_1[i],0.5))
								}
							}
						}
		}
	}
	
	








	/*
	//---RECOMMENDED NUMBER OF STAGES-------
	// ---Liquid based on 75ft/s
	// ---Gas based on 70psi continuous / 150psi intermittent
	var rec_stages = []
	var P1 = 0;			var P2 = 0;		var Pv = 0;			var rho = 0;			var Pc = 0;			var ff = 0;			var Po = 0;
	var Ko_ = 0; 		var Ao = 0;		var V = 0; 			var sonic = 0;			var effden = 0; 	var kineng = 0;		var KElim = 0;
	var rs_choice = 0;					var fs = 0;			var cavi = 0;	
	
	if(srvcType == "Continuous") { KElim = 4.83 } else { KElim = 10.34 }
	
	for(var i = 0; i < number_conditions; i++) {
		if(condcheck[i] == 1){
	
			if(((dual=="No" && (fluidtype_1 == "Water(Liquid)" || fluidtype_1 == "Liquid(Custom)" || fluidtype_1 == "Liquid(Defined)")) || (dual=="Yes" && fluidgroup == "Liquid/Gas")) && (valveType == "Conventional")){   
				rec_stages[i] = 0
				P1 = array_press_in[i]
				P2 = array_press_out[i]
				if(dual=="Yes" && fluidgroup == "Liquid/Gas") {	cavi = array_results_cav_index_2[i] } else { cavi = array_results_cav_index_1[i] } 					
				if((P1-P2 > 150) || (P1-P2 > 70 && cavi > 0.99)) { rec_stages[i] = 4 }
				else if((P1-P2 <= 150 && P1-P2 > 100 && cavi <= 0.99) || (P1-P2 <= 100 && P1-P2 > 70 && cavi > 0.97 && cavi <= 0.99) || (P1-P2 <= 70 && P1-P2 > 50 && cavi > 0.97)) { rec_stages[i] = 3 }
				else if((P1-P2 <= 100 && P1-P2 > 70 && cavi <= 0.97) || (P1-P2 <= 70 && P1-P2 > 40 && cavi > 0.9 && cavi <= 0.97) || ( P1-P2 <= 40 && P1-P2 > 10 && cavi > 0.9)) { rec_stages[i] = 2 }
				else if((P1-P2 <= 70 && P1-P2 > 30 && cavi <= 0.9) || (P1-P2 <= 30 && P1-P2 > 10 && cavi > 0.8 && cavi <= 0.9) || (P1-P2 <= 10 && P1-P2 > 5.5 && cavi > 0.8)) { rec_stages[i] = 1 }
				else if((P1-P2 <= 30 && P1-P2 > 5.5 && cavi <= 0.8) || (P1-P2 <= 5.5)) { rec_stages[i] = 0 }
	
			} else {
				rec_stages[i] = 1	
				P1 = unitconvert("pressure",array_press_in[i],51,53)
				P2 = unitconvert("pressure",array_press_out[i],51,53)
				if(dual=="Yes" && fluidgroup == "Liquid/Gas") {	
					Pv = unitconvert("pressure",array_results_pressvap_2[i],51,53)
					rho = unitconvert("density",array_results_density_in_2[i],7,8)
					if(fluidtype_2 == "Liquid(Custom)"){ Pc = unitconvert("pressure",Pcrit_user_2,51,53) } else { Pc = unitconvert("pressure",Pcrit_def_2,51,53) }
					fs = array_results_fluidstate_2[i]		
				} else { 
					Pv = unitconvert("pressure",array_results_pressvap_1[i],51,53)
					rho = unitconvert("density",array_results_density_in_1[i],7,8)
					if(fluidtype_1 == "Liquid(Custom)"){ Pc = unitconvert("pressure",Pcrit_user_1,51,53) } else { Pc = unitconvert("pressure",Pcrit_def_1,51,53) }
					fs = array_results_fluidstate_1[i]	
				}	
	
				if(dual=="No" && (fluidtype_1 == "Water(Liquid)" || fluidtype_1 == "Liquid(Custom)" || fluidtype_1 == "Liquid(Defined)")){
					rs_choice = 1
				} else if(dual=="No" && (fluidtype_1 == "Steam(Vapor)" || fluidtype_1 == "Gas(Custom)" || fluidtype_1 == "Gas(Defined)")){
					rs_choice = 2	
				} else if(dual=="Yes" && fluidgroup == "Water/Steam"){
					if(array_multiphase[i] == 0) {
						if(array_quality[i] < 50) { rs_choice = 1 }
						else if(array_quality[i] >= 50) { rs_choice = 2 }	
					} else if(array_multiphase[i] == 1) { rs_choice = 1
					} else if(array_multiphase[i] == 2) { rs_choice = 2 }
				} else if(dual=="Yes" && fluidgroup == "Liquid/Gas") {
					if(array_multiphase[i] == 0) { rs_choice = 2 }
					else if(array_multiphase[i] == 1) { rs_choice = 1 }
					else if(array_multiphase[i] == 2) { rs_choice = 2 }
				}
	//			if(rs_choice == 1){
	//				if(fs != 4){
	//					if(Ec == 1){
	//						rec_stages[i] = Math.ceil(9273.6 * (P1 - P2) / (rho * Math.pow(75,2) * 1.32) - 1.5 / 1.32)
	//					} else { 
	//						rec_stages[i] = Math.ceil(1/Math.log(Math.pow(Ec,2)) * Math.log((9273.6 * (P1 - P2) * (Math.pow(Ec,2) - 1) / (rho * Math.pow(75,2) * (1.82 * Math.pow(Ec,2) - 0.5))) + (0.32 * Math.pow(Ec,2) + 1) / (1.82 * Math.pow(Ec,2) - 0.5)))
	//					}
	//				} else {
	//					ff = 0.96 - 0.28 * Math.pow(Pv/Pc,0.5)
	//					if(P2 < ff * Pv){ Po = ff * Pv } else { Po = P2 }
	//					if(Ec == 1){
	//						rec_stages[i] = Math.ceil(9273.6 * (P1 - Po) / (rho * Math.pow(75,2) * 1.32) - 1.5 / 1.32)
	//					} else { 
	//						rec_stages[i] = Math.ceil(1/Math.log(Math.pow(Ec,2)) * Math.log((9273.6 * (P1 - Po) * (Math.pow(Ec,2) - 1) / (rho * Math.pow(75,2) * (1.82 * Math.pow(Ec,2) - 0.5))) + (0.32 * Math.pow(Ec,2) + 1) / (1.82 * Math.pow(Ec,2) - 0.5)))
	//					}
	//				}		
	//			} else {
	//				for(var stg = 1; stg < 21; stg++) {
	//					if(Ec == 1) { Ko_ = 1.5 + 1.32 * stg } else { Ko_ = 0.5 * Math.pow(Ec,2*stg) + 1.32 * ((Math.pow(Ec,2*stg) - 1)/(1 - Math.pow(Ec,-2))) }
	//					Ao = 16.98 * reqtrimcap[i] * Math.pow(Ko_,0.5)
	//					V = 1000000 * array_results_massflow_1[i] / (array_results_density_out_1[i] * Ao)
	//					if(fluidtype_1 == "Steam(Vapor)"){ 
	//						sonic = wtrPHW(array_press_out[i],array_results_enthalpy[i],51,14,91)	
	//					} else if(fluidtype_1 == "Gas(Defined)" || fluidtype_1 == "Gas(Custom)"){
	//						sonic = Math.pow((Math.pow(10,5) * array_press_out[i] * array_ratio_SH_user_1[i])/(array_results_density_out_1[i] + 0.000001),0.5)
	//					}
	//					if(V > sonic){ effden = array_results_density_out_1[i] * V / sonic } else { effden = array_results_density_out_1[i] }
	//					kineng = effden * Math.pow(Math.min(V,sonic),2) / (2 * 100000)
	//					if(kineng > KElim) { rec_stages[i] = stg + 1 } 
	//				}	
	//			}
			}
		}
	}
	*/
	


	for (var i = 0; i < number_conditions; i++) {
		if (condcheck[i] == 1) {
			array_press1_B[i] = unitconvert("pressure", array_press1_B[i], 51, unit_pressserv)
			array_temp1_B[i] = unitconvert("temperature", array_temp1_B[i], 83, unit_temp)
			array_enthalpy1_B[i] = unitconvert("enthalpy", array_enthalpy1_B[i], 14, unit_enthalpy)
			array_den1_B[i] = unitconvert("density", array_den1_B[i], 7, unit_density)
			array_press1_A[i] = unitconvert("pressure", array_press1_A[i], 51, unit_pressserv)
			array_temp1_A[i] = unitconvert("temperature", array_temp1_A[i], 83, unit_temp)
			array_enthalpy1_A[i] = unitconvert("enthalpy", array_enthalpy1_A[i], 14, unit_enthalpy)
			array_den1_A[i] = unitconvert("density", array_den1_A[i], 7, unit_density)
			array_density2[i] = unitconvert("density", array_density2[i], 7, unit_density)
			array_press3[i] = unitconvert("pressure", array_press3[i], 51, unit_pressserv)
		}
	}
	spargCap_max = (sparger_op == "Yes") ? roundDyn(unitconvert("capacity", spargCap_max, 5, unit_cap)) : spargCap_max


	// ---Create JSON output string of results---
	
	let results_data = [];
	let JSONresultsstring = ""

	for (let i = 0; i < number_conditions; i++) {
		array_results_massflow_total[i] = array_results_massflow_1[i] + array_results_massflow_2[i]
		let step = {
			condcheck: condcheck[i],
			compress: array_results_compress[i],
			temp_in: array_results_temp_in[i],
			temp_out: array_results_temp_out[i],
			density_in_1: array_results_density_in_1[i],
			density_out_1: array_results_density_out_1[i],
			density_in_2: array_results_density_in_2[i],
			density_out_2: array_results_density_out_2[i],
			enthalpy: array_results_enthalpy[i],
			pressvap_1: array_results_pressvap_1[i],
			pressvap_2: array_results_pressvap_2[i],
			massflow_1: array_results_massflow_1[i],
			massflow_2: array_results_massflow_2[i],
			massflow_total: array_results_massflow_total[i],
			cav_index_1: array_results_cav_index_1[i],
			cav_index_2: array_results_cav_index_2[i],
			fluidstate_1: array_results_fluidstate_1[i],
			fluidstate_2: array_results_fluidstate_2[i],
			fluidtype_1,fluidtype_2,
			ratioSH_1: array_ratio_SH_user_1[i],
			capacity: array_results_capacity[i],
			pressin: array_press_in[i],
			pressout: array_press2[i],
			press_1b: array_press1_B[i],
			temp1_B: array_temp1_B[i],
			enthalpy1_B: array_enthalpy1_B[i],
			den1_B: array_den1_B[i],
			press1_A: array_press1_A[i],
			temp1_A: array_temp1_A[i],
			enthalpy1_A: array_enthalpy1_A[i],
			density_2: array_density2[i],
			press3: array_press3[i],
			spargCap_max,
			dual,
			warning_choked_iso: warning_choked_iso[i],
			//			recstages: rec_stages[i]
		}
		results_data.push(step);
	}
	
	JSONresultsstring = JSON.stringify(results_data)
	
	return JSONresultsstring
}